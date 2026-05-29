# ☕ VibeLang Web IDE & Online Compiler
**A Humorous, Hostel-Slang Inspired Web-Based Programming Language IDE and Interpreter**

---

## 👥 Student Contributions & Lab Project Breakdown
This project was collaboratively developed by a team of **3 students** for the 6th-semester Compiler Design & Web Engineering lab evaluation. Below is our formal contribution breakdown, realistic technical write-ups, and our custom **Viva Preparation Guide** written by each teammate in their own words.

---

## 🎨 STUDENT 1 ROLE: Rohan Gupta (Frontend Developer & UI Designer)
**Main Focus**: Frontend IDE Layout, Responsive Design, CSS Glows, and REST API Integrations.

### 📝 Rohan's Explanation: How the Frontend Works
> *"Okay, so my job was to build a UI that actually looks like a premium online compiler (like Replit or LeetCode) but with a cool dark-mode hostel/gaming theme. I built it using pure HTML5, CSS3 HSL-tailored styles, and vanilla JS. I didn't want to mess around with heavy NPM frontend frameworks because that gets bloated and hard to explain to the external examiner.*
> 
> *Here’s how the data moves: when the user type code in the editor and clicks the glowing **'Run Vibe'** button, a JavaScript event listener grabs the string from the editor textarea and any text in the **'Custom Inputs'** textarea. It wraps them into a JSON payload `{ code: "...", inputs: "..." }` and hits our backend route `POST /api/run` using the browser's standard `fetch()` API.*
> 
> *The UI is fully responsive. I used CSS Grid for the side-by-side layout (editor on the left, console column on the right) which collapses into a single column on mobile. The glowing background blobs are made using CSS radial-gradients with heavy `blur(120px)` and absolute positioning, animated slightly with keyframes to make the IDE feel alive. I also hooked up `localStorage` so that when you refresh, your code doesn't vanish—this saved us during testing when our hostel wifi crashed!"*

### 🧗 Rohan's Toughest Challenges
1. **The Scroll-Synced Line Numbers**: *"This was an absolute nightmare. In standard textareas, if you scroll, the line numbers column stays frozen. I had to write a scroll listener in `app.js` that constantly syncs the `scrollTop` of the line numbers sidebar with the `scrollTop` of the textarea. I also had to make sure the font-size, padding, line-height, and font-family were exactly matching down to the pixel, otherwise by line 50, the line numbers would get misaligned!"*
2. **Tab Key Override**: *"Textareas by default change focus to the next input when you press Tab. I had to intercept `keydown` events, check if `e.key === 'Tab'`, prevent the default browser focus shift, and manually inject two spaces at the cursor position, then recalculate the selection ranges. Took me three cups of chai to fix this."*

---

### 🎓 Rohan's Viva Q&A Prep (Frontend Focus)

**Q1: Why did you use standard fetch instead of Axios, and how does the frontend handle sequential inputs?**
* **Answer**: *"Sir, standard `fetch()` is natively supported by modern browsers, meaning we don't need to load external script libraries, making the page load faster. As for inputs, since HTTP is stateless, we can't pause backend execution to ask for input interactively. So, I built a 'Custom Input Panel' in the UI. The user types all their inputs sequentially (one per line) before running. The frontend packages this whole input block and sends it to the API. The backend splits them and feeds them into the interpreter line-by-line."*

**Q2: How did you implement the dark mode/neon theme toggle?**
* **Answer**: *"I defined HSL color variables inside the `:root` pseudo-class in `style.css`. When the user clicks the theme button, a small JS listener toggles a `data-theme="neon-active"` attribute on the `<body>` tag. CSS immediately overrides the custom variables (like changing the purple accents to hot pink) using standard variable bindings, resulting in an instantaneous color scheme shift without reloading the DOM."*

---

## 🔠 STUDENT 2 ROLE: Aryan Sharma (Language Syntax & Lexer/Parser Developer)
**Main Focus**: Keyword Design, Lexical Scanning, Syntax Specification, and AST Generation.

### 📝 Aryan's Explanation: How the Compiler Frontend Works
> *"So I handled the actual 'compiler theory' stuff. To make the project incredibly easy to present during our viva, **I centralized our entire language syntax, reserved tokens, slang keywords, and even custom error messages into a single dedicated file: `lexer/syntax.js`.** This is a huge help because instead of explaining three different files to our teacher, I can open just this one file and show the complete BNF grammar rules, reserved token lists, and slang mappings in one place.*
> 
> *Here is the compiler pipeline:*
> 1. * **Lexical Analysis (The Lexer)**: *The lexer takes the raw string of code from the editor and reads it character-by-character. It ignores comments starting with `//` or `#`. It groups characters into meaningful chunks called **Tokens** (like a `NUMBER` token for `100`, a `STRING` token for `"maggi"`, or a keyword token `FLEX` for the slang `flex`).*
> 2. * **Syntax Analysis (The Parser)**: *The parser receives the flat array of tokens. It uses **Recursive Descent Parsing** to validate the code. It makes sure the user put semicolons at the end of statements, matched opening braces with closing braces, and didn't write invalid syntax. If everything is correct, it builds the **Abstract Syntax Tree (AST)**—which is a tree of Javascript objects representing the program structure. If there's a bug, it halts immediately and throws one of our custom sarcastic error messages, capturing the exact line number!"*

### 🧗 Aryan's Toughest Challenges
1. **Operator Precedence Climbing**: *"Parsing math expressions like `flex x = 5 + 3 * 2;` is tricky because multiplication has higher precedence than addition. If you aren't careful, the parser will group it as `(5+3)*2 = 16` instead of `5+(3*2) = 11`. I had to implement a classic precedence climber in `parser.js` dividing expressions into hierarchical methods—`logicalOr`, `logicalAnd`, `equality`, `comparison`, `term` (plus/minus), and `factor` (mul/div)—each calling the next up. It took a lot of drawing on our hostel room whiteboard to get it right!"*
2. **Semicolon insertion in REPL**: *"For file execution, semicolons are mandatory to keep it strictly structured. But in the browser editor or REPL, students hate typing semicolons. I had to coordinate with Rohan to write a small helper that auto-appends semicolons during quick REST evaluations if they are omitted, preventing parser panic."*

---

### 🎓 Aryan's Viva Q&A Prep (Lexer/Parser Focus)

**Q1: What is the difference between a Lexer and a Parser?**
* **Answer**: *"Sir, the Lexer is responsible for lexical analysis—it reads characters and groups them into Tokens (like words in a language) based on spelling rules, ignoring spaces and comments. The Parser is responsible for syntax analysis—it takes those tokens and checks if they form grammatically correct sentences based on our language rules, producing a hierarchical Abstract Syntax Tree (AST)."*

**Q2: Why did you centralize the language specification into a single file (`syntax.js`)?**
* **Answer**: *"We did this to implement the Single Source of Truth design pattern. If we want to change a keyword—for example, if we want to change loop from `grind_mode` to `study_mode`—we only have to change it in `syntax.js`. The lexer, parser, and interpreter automatically adapt because they import all their tokens and keywords from this centralized config file. It also makes our code highly modular and extremely clean to demonstrate during code reviews."*

---

## ⚙️ STUDENT 3 ROLE: Divyansh Saxena (Backend & Interpreter Developer)
**Main Focus**: Node.js & Express Setup, AST Interpreter Engine, Lexical Scoping, and Output Capture.

### 📝 Divyansh's Explanation: How the Backend & Interpreter Work
> *"I worked on the backend engine. Once Aryan's parser generates the AST tree, my job is to actually run it! I built a tree-walking **Interpreter** inside JavaScript. It walks through each node of the AST and evaluates it recursively. 
> 
> *To handle variables and scopes, I wrote an **Environment** class. It stores variable bindings inside a local key-value map. If you are inside a loop or a function block, it spawns a nested Environment with a pointer to its `parent` environment. When looking up a variable, it recursively walks up the parent pointers to find where the variable was defined. This prevents global variables from clashing with local ones (lexical scoping).*
> 
> *For the API, I set up a **Node.js + Express** server. It exposes a single POST API endpoint `/api/run`. It takes the code, feeds it to Aryan's lexer and parser, and executes it on my interpreter. I also wrapped the evaluation inside high-resolution timers (`performance.now()`) to return the exact execution speed in milliseconds. Any prints evaluated during run are pushed to a `stdout` array which is sent back to Rohan's UI!"*

### 🧗 Divyansh's Toughest Challenges
1. **Capturing standard output (stdout)**: *"In terminal compilers, you just use `console.log()`. But since this runs on a web server, if I used `console.log`, the output would print on the server's command prompt, and the frontend user would see absolutely nothing! I had to redirect all outputs by making the interpreter accumulate prints inside a local `this.stdout = []` array. When the AST traversal finishes, this array is serialized and returned as a JSON response."*
2. **Break, Continue, and Return Control Flows**: *"When evaluating an AST recursively inside Javascript, breaking out of loops (`rage_quit`) or returning values early from functions (`drop_it`) is incredibly difficult because you are deep inside call stacks. I solved this by throwing custom JavaScript exceptions—`BreakException`, `ContinueException`, and `ReturnException`—which are caught at the loop or function evaluation nodes to route execution immediately. It’s a clean and highly reliable tree-walking compiler design pattern!"*

---

### 🎓 Divyansh's Viva Q&A Prep (Backend/Interpreter Focus)

**Q1: How does your interpreter handle user input in a stateless environment?**
* **Answer**: *"Sir, HTTP is stateless, meaning we cannot pause the Node.js server thread in the middle of executing code to wait for user terminal keystrokes. To solve this, the frontend pre-buffers all user inputs and sends them in the request body as an inputs string. When the interpreter runs, it splits this string by newlines into a sequential queue array. Whenever a `gimme_deets()` (input node) is evaluated, the interpreter shifts the first item out of the queue, parses it as a number if possible, and continues execution instantly."*

**Q2: What is the difference between an Interpreter and a Compiler?**
* **Answer**: *"A compiler translates the entire source code into native machine code or bytecode ahead of time, generating an executable file. An interpreter, like ours, reads the source code or Abstract Syntax Tree directly and executes the commands on the fly, walking the tree node-by-node. This makes interpreters easier to write and debug, though slightly slower than compiled binaries."*

---

## 🏛️ 3. Project Architecture & Flow

VibeLang's full stack architecture is designed to be clean, modular, and beginner-friendly:

```text
  [ USER BROWSER ]                    [ NODE.JS + EXPRESS BACKEND ]
  +----------------+  POST /api/run   +----------------------------+
  |  Editor Code   | ---------------> |  server.js (REST Listener) |
  |  Custom Inputs | <--------------- |  (Calculates Exec Time)    |
  +----------------+   JSON Response  +----------------------------+
                                                    | (Passes Code)
                                                    v
                                      +----------------------------+
                                      |  lexer/lexer.js (Scanner)  |
                                      |  (Uses: lexer/syntax.js)   |
                                      +----------------------------+
                                                    | (Token Stream)
                                                    v
                                      +----------------------------+
                                      |  parser/parser.js (AST)    |
                                      +----------------------------+
                                                    | (AST Nodes)
                                                    v
                                      +----------------------------+
                                      | interpreter/interpreter.js |
                                      |  (Local/Global Scopes)     |
                                      +----------------------------+
```

1. **Frontend Flow**: The user selects a sample from the dropdown (e.g. SGPA calculator) or types their own custom code. They fill in sequential inputs in the input panel and click **'Run Vibe'**.
2. **REST API Communication**: The frontend sends a POST fetch request to `/api/run` containing the code and inputs.
3. **Lexical Analysis (Lexer)**: The Express backend captures the code and passes it to the `Lexer`. The Lexer consults `lexer/syntax.js` to match identifiers, numbers, and strings, yielding a sequential token list.
4. **Syntactic Parsing (Parser)**: The token list is processed by the `Parser`. It validates syntax step-by-step and constructs the hierarchical AST.
5. **Execution (Interpreter)**: The interpreter takes the AST, splits the custom inputs into a list, and walks through the tree nodes. Any `vibe_check` expression updates our local stdout array.
6. **Response**: The server calculates the total runtime, packages `stdout` (or formatted error messages), and returns the JSON payload back to the browser, updating consoles instantly.

---

## 🚀 Installation & Running

### Prerequisites
- Node.js installed (v16.0 or higher).

### 1. Install Dependencies
Navigate to your workspace directory and install the necessary npm packages:
```bash
npm install
```

### 2. Start the Server
Start the Express server on localhost:
```bash
npm start
```
You should see the startup message:
```text
=======================================================================
 🚀 VIBELANG COMPILER SERVER RUNNING IN FULL POWER MODE!
 ☕ Grab a cup of cutting chai and open http://localhost:5000 in your browser.
=======================================================================
```

### 3. Run in Browser
Open your browser and visit:
[http://localhost:5000](http://localhost:5000)

Select a sample program from the dropdown (like the Guessing Game), check its inputs panel, and hit **Run Vibe** to execute!

---

## 🔮 4. Future Scope
If we had another semester to expand our project, we plan to implement:
1. **Standard Library Integration**: Add pre-baked functions for common math operations, trigonometry, and hostel utility equations.
2. **Slang Array Objects**: Support arrays `flex roommates = ["Rohan", "Aryan", "Divyansh"];` to evaluate collections.
3. **Monaco Code Editor**: Integrate standard Microsoft Monaco Editor with custom tokenizers for real-time syntax color-coding and automatic completions inside the browser.
4. **Vibe Code VM Compiler**: Compile AST configurations to bytecode executed on a sandboxed stack-based Virtual Machine (VM) for double execution speeds!

---

## 🏁 5. Conclusion
**VibeLang** was an incredibly fun and rewarding compiler mini-project to build. By dividing our work clearly into UI Designer, Syntax/Parser Developer, and Backend/Interpreter Engineer, we learned how compiler theories integrate with modern full-stack web platforms. The centralization of keywords inside `syntax.js` keeps the project beginner-friendly and perfect for classroom demonstrations. 

**Happy Vibe Coding! Pure W, No Cap! 🚀🔥**
