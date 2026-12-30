"""Browser tests for the quiz and the resume builder (headless Chromium, no network)."""
from pathlib import Path

import pytest
from playwright.sync_api import sync_playwright

HTML = Path(__file__).resolve().parents[1] / "HTML"
QUIZ = HTML / "quiz" / "QUIZ-main" / "Project.html"
RESUME = HTML / "resume builder 0.1" / "Resume-Builder-main" / "resume builder.html"


@pytest.fixture(scope="module")
def browser():
    with sync_playwright() as p:
        b = p.chromium.launch()
        yield b
        b.close()


@pytest.fixture()
def page(browser):
    context = browser.new_context()
    pg = context.new_page()
    # Block CDNs (fonts, icons, Chart.js): the pages must still work offline.
    pg.route("**/*", lambda route: route.continue_() if route.request.url.startswith("file:") else route.abort())
    pg.errors = []
    pg.on("pageerror", lambda e: pg.errors.append(str(e)))
    yield pg
    context.close()


def test_quiz_counts_answered_and_unanswered_questions(page):
    page.goto(QUIZ.as_uri())
    page.click('.subject-card[data-subject="maths"]', force=True)
    page.wait_for_selector("#question-text", state="visible")
    page.wait_for_function("document.querySelector('#question-text').innerText === questionsDB.maths[0].question")
    for _ in range(3):                                  # answer 3 of the 10 questions
        page.click("#options-container .option >> nth=0", force=True)
        page.click("#next-btn", force=True)
    page.click("#submit-btn", force=True)

    correct = int(page.inner_text("#correct-answers"))
    incorrect = int(page.inner_text("#incorrect-answers"))
    assert correct + incorrect == 3
    assert page.inner_text("#unanswered") == "7"
    assert page.inner_text("#score-display") == f"{correct}/10"
    assert page.errors == []                            # no crash even without Chart.js


def test_question_bank_is_complete_and_well_formed(page):
    page.goto(QUIZ.as_uri())
    bank = page.evaluate("questionsDB")
    subjects = page.eval_on_selector_all(".subject-card[data-subject]", "els => els.map(e => e.dataset.subject)")
    assert set(bank) == set(subjects)
    for subject, questions in bank.items():
        assert len(questions) == 10, subject
        assert len({q["question"] for q in questions}) == 10, subject
        for q in questions:
            assert len(q["options"]) == len(set(q["options"])) == 4, q
            assert q["answer"] in (1, 2, 3, 4), q
            assert not set("<>&") & set(q["question"] + "".join(q["options"])), q   # the review inserts it as HTML
    assert page.errors == []


def test_choosing_every_correct_answer_scores_full_marks(page):
    page.goto(QUIZ.as_uri())
    page.click('.subject-card[data-subject="maths"]', force=True)
    page.wait_for_selector("#question-text", state="visible")
    page.wait_for_function("document.querySelector('#question-text').innerText === questionsDB.maths[0].question")
    for answer in page.evaluate("questionsDB.maths.map(q => q.answer)"):
        page.click(f'#options-container .option[data-option="{answer}"]', force=True)
        if page.is_enabled("#next-btn"):
            page.click("#next-btn", force=True)
    page.click("#submit-btn", force=True)
    assert page.inner_text("#score-display") == "10/10"
    assert page.errors == []


def test_resume_preview_and_autosave(page):
    page.goto(RESUME.as_uri())
    fields = {"#fullName": "Asha Rao", "#jobTitle": "Data Analyst", "#email": "asha@example.test",
              "#phone": "9999999999", ".company": "Acme", ".position": "Intern", ".start-date": "2025-06",
              ".institution": "Amrita", ".degree": "B.Tech", ".skill-name": "SQL"}
    for selector, value in fields.items():
        page.fill(selector, value)
    for selector in page.eval_on_selector_all("#resumeForm [required]", "els => els.filter(e => !e.value).map(e => '.' + e.classList[e.classList.length - 1])"):
        page.fill(selector, "Test")
    page.evaluate("document.getElementById('resumeForm').requestSubmit()")

    preview = page.inner_text("#resumePreview")
    for text in ("Asha Rao", "Data Analyst", "Acme", "SQL"):
        assert text in preview
    page.reload()
    assert page.input_value("#fullName") == "Asha Rao"     # restored from local storage
    assert page.errors == []
