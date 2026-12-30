# HTML Projects

Two small front-end projects from when I started web development, written in plain HTML, CSS and JavaScript with
no frameworks.

| Project | Description |
| --- | --- |
| [Resume Builder](HTML/resume%20builder%200.1/Resume-Builder-main) | Build a resume section by section — personal details, summary, experience, education, skills, projects and certifications — with a live preview as you type. |
| [EduQuiz Pro](HTML/quiz/QUIZ-main) | A browser quiz platform for school, college and faculty subjects, with a timer, answer review, score breakdown and leaderboard. It has 10 questions for each of its 21 subjects, kept in [questions.js](HTML/quiz/QUIZ-main/questions.js). |

## Running them

No installation is needed. Clone the repository and open the HTML file in a browser:

```bash
git clone https://github.com/Pranava-M/HTML-basic-.git
```

Then open `HTML/resume builder 0.1/Resume-Builder-main/resume builder.html` or `HTML/quiz/QUIZ-main/Project.html`.

## Tests

```bash
pip install -r requirements-dev.txt
python -m playwright install chromium
python -m pytest -q
```

The tests open both pages in a headless browser with the network blocked. They take a quiz with some questions
left blank and check the score breakdown, and fill in a resume to check the live preview and that it is saved
between visits. CI runs them on every pull request.

---

### Author

**Pranav Machireddy** — B.Tech Computer Science and Engineering, Amrita Vishwa Vidyapeetham  
[Portfolio](https://pranav-machireddy.netlify.app) · [LinkedIn](https://www.linkedin.com/in/pranav-machireddy-554163311) · [GitHub](https://github.com/Pranava-M)
