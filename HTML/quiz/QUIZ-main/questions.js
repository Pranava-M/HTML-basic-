// Question bank for EduQuiz Pro, keyed by the data-subject of each subject card.
// "answer" is the position of the correct option, counted from 1.
// Avoid the characters <, > and & in the text: the answer review inserts it as HTML.
const questionsDB = {
    // Social Studies
    "social": [
        {
            question: "Which part of the Indian Constitution lists the Fundamental Rights?",
            options: ["Part IV", "Part I", "Part IX", "Part III"],
            answer: 4
        },
        {
            question: "What is the minimum voting age in Indian general elections?",
            options: ["18 years", "21 years", "16 years", "25 years"],
            answer: 1
        },
        {
            question: "Who chaired the Drafting Committee of the Indian Constitution?",
            options: ["Rajendra Prasad", "Sardar Patel", "Jawaharlal Nehru", "B. R. Ambedkar"],
            answer: 4
        },
        {
            question: "Which house of the Indian Parliament is directly elected by the people?",
            options: ["Lok Sabha", "Rajya Sabha", "Vidhan Parishad", "NITI Aayog"],
            answer: 1
        },
        {
            question: "What is the village-level body of the Panchayati Raj system called?",
            options: ["Zila Parishad", "Municipal Corporation", "Nagar Panchayat", "Gram Panchayat"],
            answer: 4
        },
        {
            question: "Which branch of government interprets the law?",
            options: ["Legislature", "Executive", "Judiciary", "Civil service"],
            answer: 3
        },
        {
            question: "Where is the headquarters of the United Nations?",
            options: ["New York", "Paris", "London", "Geneva"],
            answer: 1
        },
        {
            question: "What is it called when people choose representatives to govern on their behalf?",
            options: ["Absolute monarchy", "Oligarchy", "Representative democracy", "Direct democracy"],
            answer: 3
        },
        {
            question: "Which institution issues banknotes of 2 rupees and above in India?",
            options: ["State Bank of India", "Reserve Bank of India", "Securities and Exchange Board of India", "Ministry of Commerce"],
            answer: 2
        },
        {
            question: "Which sector of the economy does farming belong to?",
            options: ["Quaternary sector", "Primary sector", "Secondary sector", "Tertiary sector"],
            answer: 2
        }
    ],
    // Biology
    "biology": [
        {
            question: "Which organelle is the main site of ATP production in animal cells?",
            options: ["Mitochondrion", "Ribosome", "Lysosome", "Golgi apparatus"],
            answer: 1
        },
        {
            question: "Which pigment gives plants their green colour?",
            options: ["Carotene", "Chlorophyll", "Haemoglobin", "Melanin"],
            answer: 2
        },
        {
            question: "How many chromosomes are in a normal human body cell?",
            options: ["46", "23", "44", "48"],
            answer: 1
        },
        {
            question: "Which blood cells carry oxygen around the body?",
            options: ["White blood cells", "Lymphocytes", "Red blood cells", "Platelets"],
            answer: 3
        },
        {
            question: "Which gas do plants take in for photosynthesis?",
            options: ["Hydrogen", "Carbon dioxide", "Nitrogen", "Oxygen"],
            answer: 2
        },
        {
            question: "What is the basic structural and functional unit of life?",
            options: ["Tissue", "Cell", "Organ", "Atom"],
            answer: 2
        },
        {
            question: "Which chamber of the human heart pumps blood to the whole body?",
            options: ["Left atrium", "Right ventricle", "Right atrium", "Left ventricle"],
            answer: 4
        },
        {
            question: "Which organ produces insulin?",
            options: ["Liver", "Spleen", "Pancreas", "Kidney"],
            answer: 3
        },
        {
            question: "Which base pairs with adenine in DNA?",
            options: ["Thymine", "Uracil", "Cytosine", "Guanine"],
            answer: 1
        },
        {
            question: "Which type of cell division produces gametes in humans?",
            options: ["Mitosis", "Binary fission", "Budding", "Meiosis"],
            answer: 4
        }
    ],
    // Mathematics
    "maths": [
        {
            question: "What is the value of 7 × 8 − 6?",
            options: ["50", "14", "56", "62"],
            answer: 1
        },
        {
            question: "Solve for x: 3x + 5 = 20",
            options: ["5", "3", "25", "15"],
            answer: 1
        },
        {
            question: "What is the sum of the interior angles of a triangle?",
            options: ["90°", "360°", "180°", "270°"],
            answer: 3
        },
        {
            question: "What is 15% of 200?",
            options: ["45", "15", "30", "20"],
            answer: 3
        },
        {
            question: "What is the area of a rectangle 9 cm long and 4 cm wide?",
            options: ["13 cm²", "36 cm²", "72 cm²", "26 cm²"],
            answer: 2
        },
        {
            question: "Which of these numbers is prime?",
            options: ["27", "29", "21", "33"],
            answer: 2
        },
        {
            question: "A right triangle has legs of 6 cm and 8 cm. How long is its hypotenuse?",
            options: ["48 cm", "12 cm", "14 cm", "10 cm"],
            answer: 4
        },
        {
            question: "What is 3/4 + 1/8?",
            options: ["1/2", "5/8", "4/12", "7/8"],
            answer: 4
        },
        {
            question: "What is the highest common factor of 24 and 36?",
            options: ["8", "72", "6", "12"],
            answer: 4
        },
        {
            question: "What is the mean of 4, 8, 10 and 18?",
            options: ["40", "10", "8", "9"],
            answer: 2
        }
    ],
    // Chemistry
    "chemistry": [
        {
            question: "What is the chemical symbol for sodium?",
            options: ["N", "Na", "So", "S"],
            answer: 2
        },
        {
            question: "What is the pH of a neutral solution at 25 °C?",
            options: ["7", "14", "0", "1"],
            answer: 1
        },
        {
            question: "Which particle in an atom has a negative charge?",
            options: ["Neutron", "Nucleus", "Electron", "Proton"],
            answer: 3
        },
        {
            question: "What is the atomic number of carbon?",
            options: ["12", "14", "4", "6"],
            answer: 4
        },
        {
            question: "What type of bond forms when atoms share electrons?",
            options: ["Covalent bond", "Metallic bond", "Hydrogen bond", "Ionic bond"],
            answer: 1
        },
        {
            question: "Which gas makes up most of the Earth's atmosphere?",
            options: ["Argon", "Nitrogen", "Carbon dioxide", "Oxygen"],
            answer: 2
        },
        {
            question: "What are the products when an acid neutralises a metal hydroxide?",
            options: ["Salt and hydrogen", "Carbon dioxide and water", "Salt and water", "Water and oxygen"],
            answer: 3
        },
        {
            question: "What is the chemical formula of common table salt?",
            options: ["NaOH", "CaCO₃", "KCl", "NaCl"],
            answer: 4
        },
        {
            question: "What is the change of a solid directly into a gas called?",
            options: ["Sublimation", "Evaporation", "Condensation", "Deposition"],
            answer: 1
        },
        {
            question: "Which group of the periodic table contains the noble gases?",
            options: ["Group 2", "Group 1", "Group 18", "Group 17"],
            answer: 3
        }
    ],
    // Physics
    "physics": [
        {
            question: "What is the SI unit of force?",
            options: ["Pascal", "Joule", "Watt", "Newton"],
            answer: 4
        },
        {
            question: "Which formula expresses Newton's second law for a constant mass?",
            options: ["F = ma", "E = mc²", "p = mv", "V = IR"],
            answer: 1
        },
        {
            question: "What is the approximate speed of light in a vacuum?",
            options: ["3 × 10⁶ m/s", "3 × 10⁸ m/s", "3 × 10⁵ m/s", "340 m/s"],
            answer: 2
        },
        {
            question: "What is the resistance of a component that carries 2 A at 10 V?",
            options: ["0.2 Ω", "5 Ω", "20 Ω", "12 Ω"],
            answer: 2
        },
        {
            question: "Which of these is a vector quantity?",
            options: ["Mass", "Speed", "Temperature", "Velocity"],
            answer: 4
        },
        {
            question: "What is the kinetic energy of a 2 kg object moving at 3 m/s?",
            options: ["18 J", "3 J", "9 J", "6 J"],
            answer: 3
        },
        {
            question: "Which type of lens converges parallel rays of light to a focus in air?",
            options: ["Plano-concave lens", "Plane glass", "Convex lens", "Concave lens"],
            answer: 3
        },
        {
            question: "Through which of these can sound not travel?",
            options: ["Steel", "Air", "Vacuum", "Water"],
            answer: 3
        },
        {
            question: "What is the bending of light as it passes from one medium to another called?",
            options: ["Dispersion", "Reflection", "Diffraction", "Refraction"],
            answer: 4
        },
        {
            question: "What does an ammeter measure?",
            options: ["Electric current", "Voltage", "Resistance", "Power"],
            answer: 1
        }
    ],
    // English
    "english": [
        {
            question: "Which word is a synonym of \"rapid\"?",
            options: ["Weak", "Fast", "Calm", "Late"],
            answer: 2
        },
        {
            question: "Which word is the antonym of \"ancient\"?",
            options: ["Modern", "Historic", "Old", "Antique"],
            answer: 1
        },
        {
            question: "What is the past tense of \"write\"?",
            options: ["Writes", "Written", "Writed", "Wrote"],
            answer: 4
        },
        {
            question: "Which word in \"The cat slept quietly\" is an adverb?",
            options: ["Slept", "The", "Cat", "Quietly"],
            answer: 4
        },
        {
            question: "Which sentence is punctuated correctly?",
            options: ["It's raining outside.", "Its' raining outside.", "It,s raining outside.", "Its raining outside."],
            answer: 1
        },
        {
            question: "What is the plural of \"child\"?",
            options: ["Childrens", "Childs", "Children", "Childes"],
            answer: 3
        },
        {
            question: "Which figure of speech is \"Her smile was like sunshine\"?",
            options: ["Hyperbole", "Metaphor", "Onomatopoeia", "Simile"],
            answer: 4
        },
        {
            question: "Choose the correct article: \"She waited for ___ hour.\"",
            options: ["the two", "no article", "an", "a"],
            answer: 3
        },
        {
            question: "Which sentence is in the passive voice?",
            options: ["Ravi ate the cake.", "Ravi is eating the cake.", "The cake was eaten by Ravi.", "Ravi will eat the cake."],
            answer: 3
        },
        {
            question: "Complete the sentence: \"Neither of the answers ___ correct.\"",
            options: ["have been", "is", "were", "are"],
            answer: 2
        }
    ],
    // History
    "history": [
        {
            question: "In which year did India become independent?",
            options: ["1942", "1947", "1857", "1950"],
            answer: 2
        },
        {
            question: "Who founded the Maurya Empire?",
            options: ["Bindusara", "Harsha", "Ashoka", "Chandragupta Maurya"],
            answer: 4
        },
        {
            question: "Which Mughal emperor commissioned the Taj Mahal?",
            options: ["Babur", "Akbar", "Shah Jahan", "Aurangzeb"],
            answer: 3
        },
        {
            question: "In which year did the Second World War end?",
            options: ["1945", "1939", "1950", "1918"],
            answer: 1
        },
        {
            question: "Which event is commonly taken as the start of the French Revolution?",
            options: ["Congress of Vienna", "Coronation of Napoleon", "Storming of the Bastille", "Battle of Waterloo"],
            answer: 3
        },
        {
            question: "Who led the Salt March to Dandi in 1930?",
            options: ["Bal Gangadhar Tilak", "Bhagat Singh", "Mahatma Gandhi", "Subhas Chandra Bose"],
            answer: 3
        },
        {
            question: "Which ancient civilisation built the city of Mohenjo-daro?",
            options: ["Indus Valley Civilisation", "Egyptian civilisation", "Minoan civilisation", "Mesopotamian civilisation"],
            answer: 1
        },
        {
            question: "In which country did the Industrial Revolution begin?",
            options: ["Great Britain", "France", "United States", "Germany"],
            answer: 1
        },
        {
            question: "Who was the first President of the United States?",
            options: ["Thomas Jefferson", "George Washington", "John Adams", "Abraham Lincoln"],
            answer: 2
        },
        {
            question: "In which year did the Berlin Wall fall?",
            options: ["1961", "1979", "1991", "1989"],
            answer: 4
        }
    ],
    // Geology
    "geology": [
        {
            question: "Which type of rock forms when magma or lava cools?",
            options: ["Organic rock", "Metamorphic rock", "Igneous rock", "Sedimentary rock"],
            answer: 3
        },
        {
            question: "Which is the hardest mineral on the Mohs scale?",
            options: ["Corundum", "Quartz", "Diamond", "Talc"],
            answer: 3
        },
        {
            question: "Which metamorphic rock forms from limestone?",
            options: ["Quartzite", "Marble", "Slate", "Gneiss"],
            answer: 2
        },
        {
            question: "What is the outermost solid layer of the Earth called?",
            options: ["Mantle", "Crust", "Outer core", "Inner core"],
            answer: 2
        },
        {
            question: "Which instrument records earthquake waves?",
            options: ["Barometer", "Anemometer", "Hygrometer", "Seismograph"],
            answer: 4
        },
        {
            question: "What is the point on the surface directly above an earthquake's focus?",
            options: ["Epicentre", "Crater", "Hypocentre", "Fault plane"],
            answer: 1
        },
        {
            question: "Which layer of the Earth is liquid?",
            options: ["Outer core", "Inner core", "Crust", "Lithosphere"],
            answer: 1
        },
        {
            question: "At which plate boundary do two plates move apart?",
            options: ["Transform boundary", "Divergent boundary", "Subduction zone", "Convergent boundary"],
            answer: 2
        },
        {
            question: "What are the preserved remains or traces of ancient organisms called?",
            options: ["Crystals", "Minerals", "Fossils", "Sediments"],
            answer: 3
        },
        {
            question: "What is the breakdown of rocks in place, without transport, called?",
            options: ["Deposition", "Erosion", "Lithification", "Weathering"],
            answer: 4
        }
    ],
    // Computer Science
    "computer": [
        {
            question: "What does CPU stand for?",
            options: ["Control Processing Unit", "Central Program Utility", "Central Processing Unit", "Computer Primary Unit"],
            answer: 3
        },
        {
            question: "What is the binary number 1010 in decimal?",
            options: ["10", "20", "8", "12"],
            answer: 1
        },
        {
            question: "How many bits are in one byte?",
            options: ["32", "16", "4", "8"],
            answer: 4
        },
        {
            question: "Which type of memory loses its contents when the power is turned off?",
            options: ["RAM", "Flash memory", "Hard disk", "ROM"],
            answer: 1
        },
        {
            question: "Which of these is an operating system?",
            options: ["Python", "Linux", "Oracle Database", "Google Chrome"],
            answer: 2
        },
        {
            question: "Which language gives a web page its structure?",
            options: ["HTML", "CSS", "C", "SQL"],
            answer: 1
        },
        {
            question: "Which logic gate outputs 1 only when both of its inputs are 1?",
            options: ["NOR", "AND", "XOR", "OR"],
            answer: 2
        },
        {
            question: "Which protocol encrypts traffic between a browser and a website?",
            options: ["Telnet", "HTTP", "FTP", "HTTPS"],
            answer: 4
        },
        {
            question: "What is a step-by-step procedure for solving a problem called?",
            options: ["Database", "Compiler", "Variable", "Algorithm"],
            answer: 4
        },
        {
            question: "Which device forwards packets between different networks?",
            options: ["Repeater", "Keyboard", "Router", "Monitor"],
            answer: 3
        }
    ],
    // Geography
    "geography": [
        {
            question: "Which is the largest ocean on Earth?",
            options: ["Atlantic Ocean", "Pacific Ocean", "Arctic Ocean", "Indian Ocean"],
            answer: 2
        },
        {
            question: "What is the line of 0° latitude called?",
            options: ["Arctic Circle", "Prime Meridian", "Tropic of Cancer", "Equator"],
            answer: 4
        },
        {
            question: "Which is the largest continent by area?",
            options: ["Africa", "Europe", "Asia", "North America"],
            answer: 3
        },
        {
            question: "Which is the highest mountain above sea level?",
            options: ["K2", "Kilimanjaro", "Kangchenjunga", "Mount Everest"],
            answer: 4
        },
        {
            question: "Which country has the largest land area?",
            options: ["Canada", "China", "Russia", "United States"],
            answer: 3
        },
        {
            question: "What is the capital of Australia?",
            options: ["Canberra", "Sydney", "Perth", "Melbourne"],
            answer: 1
        },
        {
            question: "Which is the largest hot desert in the world?",
            options: ["Sahara", "Kalahari", "Gobi", "Thar"],
            answer: 1
        },
        {
            question: "Which winds bring most of India's summer rainfall?",
            options: ["Polar easterlies", "South-west monsoon", "Westerlies", "North-east monsoon"],
            answer: 2
        },
        {
            question: "What is a triangular deposit of sediment at a river's mouth called?",
            options: ["Meander", "Canyon", "Moraine", "Delta"],
            answer: 4
        },
        {
            question: "Which Indian state has the longest mainland coastline?",
            options: ["Kerala", "Goa", "Gujarat", "Odisha"],
            answer: 3
        }
    ],
    // Advanced Maths
    "advanced-maths": [
        {
            question: "What is the derivative of x³ with respect to x?",
            options: ["3x", "x⁴/4", "3x²", "x²"],
            answer: 3
        },
        {
            question: "What is the indefinite integral of 1/x for x ≠ 0?",
            options: ["ln|x| + C", "eˣ + C", "x + C", "−1/x² + C"],
            answer: 1
        },
        {
            question: "What is the determinant of the matrix [[2, 3], [1, 4]]?",
            options: ["−5", "8", "11", "5"],
            answer: 4
        },
        {
            question: "What is the limit of sin(x)/x as x approaches 0?",
            options: ["0", "1", "∞", "It does not exist"],
            answer: 2
        },
        {
            question: "What is the value of i² where i is the imaginary unit?",
            options: ["−1", "0", "1", "i"],
            answer: 1
        },
        {
            question: "What are the eigenvalues of the diagonal matrix diag(2, 5)?",
            options: ["0 and 7", "1 and 10", "−2 and −5", "2 and 5"],
            answer: 4
        },
        {
            question: "Which condition makes a square matrix invertible?",
            options: ["It is symmetric", "All its entries are positive", "Its determinant is non-zero", "Its trace is zero"],
            answer: 3
        },
        {
            question: "What is the general solution of dy/dx = y?",
            options: ["y = Ceˣ", "y = x + C", "y = x²/2 + C", "y = C ln x"],
            answer: 1
        },
        {
            question: "What is the dot product of (1, 2, 3) and (4, −5, 6)?",
            options: ["−12", "12", "0", "32"],
            answer: 2
        },
        {
            question: "What is the sum of the infinite series 1 + 1/2 + 1/4 + 1/8 + …?",
            options: ["3/2", "1", "2", "It diverges"],
            answer: 3
        }
    ],
    // English Literature
    "english-lit": [
        {
            question: "Who wrote \"Pride and Prejudice\"?",
            options: ["Jane Austen", "George Eliot", "Charlotte Brontë", "Mary Shelley"],
            answer: 1
        },
        {
            question: "Which Shakespeare play contains the line \"To be, or not to be\"?",
            options: ["Macbeth", "Hamlet", "Othello", "King Lear"],
            answer: 2
        },
        {
            question: "How many lines does a traditional sonnet have?",
            options: ["12", "10", "14", "16"],
            answer: 3
        },
        {
            question: "Who wrote the dystopian novel \"Nineteen Eighty-Four\"?",
            options: ["H. G. Wells", "George Orwell", "Aldous Huxley", "Ray Bradbury"],
            answer: 2
        },
        {
            question: "Which poet wrote \"The Waste Land\"?",
            options: ["T. S. Eliot", "W. B. Yeats", "W. H. Auden", "Robert Frost"],
            answer: 1
        },
        {
            question: "Who wrote \"The Canterbury Tales\"?",
            options: ["Geoffrey Chaucer", "John Milton", "Christopher Marlowe", "Edmund Spenser"],
            answer: 1
        },
        {
            question: "What is the metre of most of Shakespeare's blank verse?",
            options: ["Trochaic tetrameter", "Dactylic hexameter", "Iambic pentameter", "Anapaestic trimeter"],
            answer: 3
        },
        {
            question: "Which narrative technique presents a character's continuous flow of thoughts?",
            options: ["Dramatic irony", "Epistolary form", "Frame narrative", "Stream of consciousness"],
            answer: 4
        },
        {
            question: "Who created the character Heathcliff?",
            options: ["Thomas Hardy", "Anne Brontë", "Charles Dickens", "Emily Brontë"],
            answer: 4
        },
        {
            question: "Which Indian author won the 1913 Nobel Prize in Literature?",
            options: ["Mulk Raj Anand", "R. K. Narayan", "Rabindranath Tagore", "Sarojini Naidu"],
            answer: 3
        }
    ],
    // Python Programming
    "python": [
        {
            question: "Which keyword defines a function in Python?",
            options: ["def", "func", "function", "lambda def"],
            answer: 1
        },
        {
            question: "What does len([1, 2, 3]) return?",
            options: ["4", "2", "3", "6"],
            answer: 3
        },
        {
            question: "Which of these types is immutable?",
            options: ["dict", "tuple", "set", "list"],
            answer: 2
        },
        {
            question: "What is the result of 7 // 2 in Python 3?",
            options: ["3", "1", "3.5", "4"],
            answer: 1
        },
        {
            question: "What is the output of print(\"ab\" * 3)?",
            options: ["ab3", "ababab", "aaabbb", "TypeError"],
            answer: 2
        },
        {
            question: "Which method adds one item to the end of a list?",
            options: ["push()", "append()", "insert_end()", "add()"],
            answer: 2
        },
        {
            question: "What does [x * x for x in range(4)] produce?",
            options: ["[0, 2, 4, 6]", "[1, 4, 9, 16]", "[0, 1, 4, 9, 16]", "[0, 1, 4, 9]"],
            answer: 4
        },
        {
            question: "Which block runs whether or not an exception was raised?",
            options: ["catch", "except", "finally", "else"],
            answer: 3
        },
        {
            question: "What does the expression \"python\"[1:4] return?",
            options: ["\"tho\"", "\"pyt\"", "\"ytho\"", "\"yth\""],
            answer: 4
        },
        {
            question: "Which exception is raised when a dictionary key is missing in d[key]?",
            options: ["AttributeError", "ValueError", "KeyError", "IndexError"],
            answer: 3
        }
    ],
    // Java Programming
    "java": [
        {
            question: "Which method is the usual entry point of a Java application?",
            options: ["run", "start", "init", "main"],
            answer: 4
        },
        {
            question: "Which keyword is used to inherit from a class?",
            options: ["implements", "inherits", "extends", "super"],
            answer: 3
        },
        {
            question: "What is the size of an int in Java?",
            options: ["32 bits", "16 bits", "64 bits", "It depends on the platform"],
            answer: 1
        },
        {
            question: "Which keyword prevents a variable from being reassigned?",
            options: ["static", "final", "private", "const"],
            answer: 2
        },
        {
            question: "Which method should be used to compare the contents of two strings?",
            options: ["equals()", "==", "compare()", "matchesAll()"],
            answer: 1
        },
        {
            question: "Which collection does not allow duplicate elements?",
            options: ["LinkedList", "HashSet", "Vector", "ArrayList"],
            answer: 2
        },
        {
            question: "What does the JVM execute?",
            options: ["Java source code", "Bytecode", "Assembly source", "Object files from C"],
            answer: 2
        },
        {
            question: "What is the default value of an uninitialised boolean instance field?",
            options: ["0", "null", "true", "false"],
            answer: 4
        },
        {
            question: "What happens when code reads arr[5] from an array of length 5?",
            options: ["The code fails to compile", "null is returned", "ArrayIndexOutOfBoundsException is thrown", "0 is returned"],
            answer: 3
        },
        {
            question: "What is defining several methods with the same name but different parameters called?",
            options: ["Encapsulation", "Abstraction", "Overriding", "Overloading"],
            answer: 4
        }
    ],
    // Data Structures
    "dsa": [
        {
            question: "Which data structure works on a last-in, first-out basis?",
            options: ["Heap", "Stack", "Linked list", "Queue"],
            answer: 2
        },
        {
            question: "What is the worst-case time complexity of binary search on a sorted array?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
            answer: 2
        },
        {
            question: "Which data structure does breadth-first search normally use?",
            options: ["Trie", "Heap", "Queue", "Stack"],
            answer: 3
        },
        {
            question: "What is the average time complexity of a hash table lookup?",
            options: ["O(n²)", "O(log n)", "O(n)", "O(1)"],
            answer: 4
        },
        {
            question: "Which traversal of a binary search tree visits keys in sorted order?",
            options: ["Pre-order", "Level-order", "Post-order", "In-order"],
            answer: 4
        },
        {
            question: "What is the worst-case time complexity of merge sort?",
            options: ["O(log n)", "O(n log n)", "O(n²)", "O(n)"],
            answer: 2
        },
        {
            question: "In a max-heap, where is the largest element?",
            options: ["At the root", "At the leftmost leaf", "At the middle index", "At the rightmost leaf"],
            answer: 1
        },
        {
            question: "How long does inserting a node at the head of a singly linked list take?",
            options: ["O(log n)", "O(n²)", "O(1)", "O(n)"],
            answer: 3
        },
        {
            question: "What is the worst-case time complexity of quicksort with a poor choice of pivot?",
            options: ["O(n²)", "O(n)", "O(n log n)", "O(log n)"],
            answer: 1
        },
        {
            question: "How many edges does a tree with n nodes have?",
            options: ["n + 1", "n", "2n", "n − 1"],
            answer: 4
        }
    ],
    // Education Theory
    "education-theory": [
        {
            question: "Who proposed the zone of proximal development?",
            options: ["John Dewey", "Lev Vygotsky", "Jean Piaget", "B. F. Skinner"],
            answer: 2
        },
        {
            question: "In Piaget's theory, which stage comes first?",
            options: ["Preoperational", "Concrete operational", "Formal operational", "Sensorimotor"],
            answer: 4
        },
        {
            question: "Which theory says learners actively build knowledge from experience?",
            options: ["Nativism", "Constructivism", "Essentialism", "Behaviourism"],
            answer: 2
        },
        {
            question: "Who is known for the theory of multiple intelligences?",
            options: ["Albert Bandura", "Jerome Bruner", "Benjamin Bloom", "Howard Gardner"],
            answer: 4
        },
        {
            question: "Which psychologist is most closely linked with operant conditioning?",
            options: ["B. F. Skinner", "Erik Erikson", "Ivan Pavlov", "Carl Rogers"],
            answer: 1
        },
        {
            question: "Whose Bobo doll experiments supported learning by observation?",
            options: ["Albert Bandura", "Edward Thorndike", "Lawrence Kohlberg", "Abraham Maslow"],
            answer: 1
        },
        {
            question: "What sits at the base of Maslow's hierarchy of needs?",
            options: ["Self-actualisation", "Esteem needs", "Physiological needs", "Safety needs"],
            answer: 3
        },
        {
            question: "Which philosopher wrote \"Democracy and Education\" (1916)?",
            options: ["Paulo Freire", "Jean-Jacques Rousseau", "John Dewey", "Maria Montessori"],
            answer: 3
        },
        {
            question: "Which term did Paulo Freire use for teaching that treats students as empty containers?",
            options: ["Mastery model", "Banking model", "Discovery model", "Spiral model"],
            answer: 2
        },
        {
            question: "Which concept did Jerome Bruner propose for revisiting topics at increasing depth?",
            options: ["Hidden curriculum", "Core curriculum", "Null curriculum", "Spiral curriculum"],
            answer: 4
        }
    ],
    // Pedagogy
    "pedagogy": [
        {
            question: "What is temporary support that is removed as a learner gains skill called?",
            options: ["Streaming", "Summative testing", "Scaffolding", "Rote learning"],
            answer: 3
        },
        {
            question: "What does a flipped classroom move out of class time?",
            options: ["First exposure to new content", "Guided practice", "Teacher feedback", "Group discussion"],
            answer: 1
        },
        {
            question: "What is adapting teaching to learners' different needs called?",
            options: ["Standardised instruction", "Programmed instruction", "Direct instruction", "Differentiated instruction"],
            answer: 4
        },
        {
            question: "Which approach starts from students' questions and investigation?",
            options: ["Choral repetition", "Inquiry-based learning", "Drill and practice", "Lecture method"],
            answer: 2
        },
        {
            question: "What are the three steps of think-pair-share, in order?",
            options: ["Think alone, discuss with a partner, share with the class", "Discuss with a partner, think alone, share with the class", "Share with the class, think alone, discuss with a partner", "Think alone, share with the class, discuss with a partner"],
            answer: 1
        },
        {
            question: "What does \"wait time\" mean in classroom questioning?",
            options: ["The gap between two lessons", "The pause after a teacher asks a question", "The time allowed for a test", "The time taken to mark homework"],
            answer: 2
        },
        {
            question: "In the jigsaw method, what does each group member do?",
            options: ["Completes the whole task alone", "Repeats the teacher's explanation word for word", "Becomes an expert on one part and teaches it to the others", "Marks the work of another group"],
            answer: 3
        },
        {
            question: "What is metacognition?",
            options: ["Thinking about one's own thinking", "Memorising facts by repetition", "Learning only by imitation", "Measuring general intelligence"],
            answer: 1
        },
        {
            question: "What is the term for the teaching of adults, popularised by Malcolm Knowles?",
            options: ["Pedagogy", "Heutagogy", "Didactics", "Andragogy"],
            answer: 4
        },
        {
            question: "Which practice spreads study of a topic over several sessions?",
            options: ["Cramming", "Massed practice", "Blocked testing", "Spaced practice"],
            answer: 4
        }
    ],
    // Curriculum Development
    "curriculum-dev": [
        {
            question: "In backward design, what is decided first?",
            options: ["The textbook", "The desired learning results", "The classroom layout", "The daily activities"],
            answer: 2
        },
        {
            question: "Who wrote \"Basic Principles of Curriculum and Instruction\" (1949)?",
            options: ["Jerome Bruner", "Ralph Tyler", "John Dewey", "Hilda Taba"],
            answer: 2
        },
        {
            question: "What is the hidden curriculum?",
            options: ["Unstated values and norms learned at school", "Confidential examination papers", "Lessons taught only online", "Topics removed from the syllabus"],
            answer: 1
        },
        {
            question: "Which level is the highest in the revised Bloom's taxonomy?",
            options: ["Create", "Apply", "Analyse", "Evaluate"],
            answer: 1
        },
        {
            question: "What does curriculum alignment connect?",
            options: ["Admissions, marketing and alumni", "Timetables, rooms and buses", "Fees, salaries and budgets", "Objectives, teaching and assessment"],
            answer: 4
        },
        {
            question: "What does \"scope\" describe in a curriculum?",
            options: ["The number of teachers needed", "The breadth and depth of content", "The length of the school day", "The order in which content is taught"],
            answer: 2
        },
        {
            question: "What does \"sequence\" describe in a curriculum?",
            options: ["The size of each class", "The marks given to each topic", "The order in which content is taught", "The breadth of content covered"],
            answer: 3
        },
        {
            question: "Which verb makes a learning objective most measurable?",
            options: ["Understand", "Appreciate", "List", "Know"],
            answer: 3
        },
        {
            question: "What is a needs analysis used for in curriculum planning?",
            options: ["Setting the salaries of teachers", "Ranking schools by their results", "Choosing the school uniform", "Finding the gap between current and desired learning"],
            answer: 4
        },
        {
            question: "Whose model is known as the grassroots or inductive approach to curriculum design?",
            options: ["Ralph Tyler", "Benjamin Bloom", "Hilda Taba", "Franklin Bobbitt"],
            answer: 3
        }
    ],
    // Assessment Strategies
    "assessment": [
        {
            question: "What is the main purpose of formative assessment?",
            options: ["To improve learning while it is happening", "To select students for admission", "To rank schools", "To award final grades"],
            answer: 1
        },
        {
            question: "Which of these is a typical summative assessment?",
            options: ["Quick show of hands", "End-of-term examination", "Draft feedback", "Exit ticket"],
            answer: 2
        },
        {
            question: "What does it mean for a test to be reliable?",
            options: ["It gives consistent results", "It measures what it claims to measure", "It is easy to mark", "It is short"],
            answer: 1
        },
        {
            question: "What does it mean for a test to be valid?",
            options: ["It has many questions", "It gives the same score every time", "It is taken on a computer", "It measures what it is meant to measure"],
            answer: 4
        },
        {
            question: "What is a rubric?",
            options: ["A list of the students in a class", "A timetable of examinations", "A type of multiple-choice test", "A scoring guide with criteria and performance levels"],
            answer: 4
        },
        {
            question: "Which assessment identifies prior knowledge before teaching begins?",
            options: ["Norm-referenced assessment", "Summative assessment", "Diagnostic assessment", "External assessment"],
            answer: 3
        },
        {
            question: "What does a norm-referenced test compare a student's score with?",
            options: ["The student's earlier scores", "The scores of other students", "The teacher's expectations", "A fixed standard"],
            answer: 2
        },
        {
            question: "What does a criterion-referenced test compare performance with?",
            options: ["The national rank list", "The top scorer", "The class average", "A fixed standard"],
            answer: 4
        },
        {
            question: "In a multiple-choice question, what are the incorrect options called?",
            options: ["Stems", "Rubrics", "Distractors", "Keys"],
            answer: 3
        },
        {
            question: "What is a collection of a student's work gathered over time called?",
            options: ["Checklist", "Portfolio", "Syllabus", "Transcript"],
            answer: 2
        }
    ],
    // Educational Technology
    "ed-tech": [
        {
            question: "What does LMS stand for in education?",
            options: ["Learning Management System", "Learning Media Service", "Lesson Marking Software", "Linked Module System"],
            answer: 1
        },
        {
            question: "What does the \"S\" in the SAMR model stand for?",
            options: ["Simulation", "Substitution", "Synthesis", "Support"],
            answer: 2
        },
        {
            question: "What does the \"T\" in the TPACK framework stand for?",
            options: ["Theoretical", "Teaching", "Technological", "Testing"],
            answer: 3
        },
        {
            question: "What does MOOC stand for?",
            options: ["Massive Open Online Course", "Modular Open Offline Course", "Multiple Option Online Class", "Managed Online Office Course"],
            answer: 1
        },
        {
            question: "What is blended learning?",
            options: ["Teaching two subjects in one lesson", "A mix of face-to-face and online learning", "Putting two classes in one room", "Learning only from printed books"],
            answer: 2
        },
        {
            question: "Which of these is an example of asynchronous learning?",
            options: ["Joining a live chat session", "Taking part in a classroom debate", "Attending a live video class", "Watching a recorded lecture"],
            answer: 4
        },
        {
            question: "What is SCORM used for?",
            options: ["Packaging e-learning content to work across systems", "Designing classroom furniture", "Compressing video files", "Encrypting student emails"],
            answer: 1
        },
        {
            question: "What is using points, badges and leaderboards in learning called?",
            options: ["Automation", "Simulation", "Digitisation", "Gamification"],
            answer: 4
        },
        {
            question: "What do screen readers mainly help users with?",
            options: ["Colour printing", "Slow internet connections", "Visual impairments", "Hearing impairments"],
            answer: 3
        },
        {
            question: "What are openly licensed teaching materials that anyone may reuse called?",
            options: ["Proprietary courseware", "Open educational resources", "Subscription journals", "Closed archives"],
            answer: 2
        }
    ],
    // Academic Leadership
    "leadership": [
        {
            question: "Which leadership style focuses on inspiring people around a shared vision?",
            options: ["Transformational leadership", "Transactional leadership", "Autocratic leadership", "Laissez-faire leadership"],
            answer: 1
        },
        {
            question: "What is the main focus of instructional leadership?",
            options: ["Improving teaching and learning", "Organising school transport", "Raising funds", "Managing the school building"],
            answer: 1
        },
        {
            question: "What does distributed leadership mean?",
            options: ["Leaders change every month", "Leadership is left to outside consultants", "Leadership is shared among many people", "One person makes every decision"],
            answer: 3
        },
        {
            question: "What does the \"M\" in SMART goals stand for?",
            options: ["Motivational", "Manageable", "Meaningful", "Measurable"],
            answer: 4
        },
        {
            question: "What does SWOT stand for?",
            options: ["Staff, Workload, Outcomes, Time", "Systems, Work, Objectives, Targets", "Strengths, Weaknesses, Opportunities, Threats", "Strategy, Wins, Options, Tactics"],
            answer: 3
        },
        {
            question: "What is a professional learning community?",
            options: ["Educators who regularly work together to improve practice", "An online shop for textbooks", "A club for former students", "A trade union for teachers"],
            answer: 1
        },
        {
            question: "Who is most closely associated with the idea of servant leadership?",
            options: ["Max Weber", "Robert Greenleaf", "Henri Fayol", "Frederick Taylor"],
            answer: 2
        },
        {
            question: "What is the first step in John Kotter's eight-step change model?",
            options: ["Build a guiding coalition", "Generate short-term wins", "Anchor the change in the culture", "Create a sense of urgency"],
            answer: 4
        },
        {
            question: "What is the main purpose of mentoring new teachers?",
            options: ["Deciding their salary", "Supporting their professional growth", "Reducing the number of lessons", "Replacing their formal training"],
            answer: 2
        },
        {
            question: "What does stakeholder engagement in a school involve?",
            options: ["Limiting decisions to the principal", "Involving parents, staff, students and the community", "Selling shares in the school", "Publishing only examination results"],
            answer: 2
        }
    ]
};
