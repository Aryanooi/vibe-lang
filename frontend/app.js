/**
 * VIBELANG FRONTEND ENGINE
 * Coordinates browser editor events, REST requests, and responsive panels.
 */

// Embedded pre-saved programs for instantaneous local loads!
const SAMPLE_PROGRAMS = {
  custom: `// Flex your vibe code here...
flex pocketMoney = 200;
vibe_check "Chai is life!", pocketMoney;`,

  calculator: `// ==============================================
// VIBELANG WEB CALCULATOR
// Run with custom inputs provided:
// Line 1: Operator (+, -, *, /)
// Line 2: First Number
// Line 3: Second Number
// ==============================================

vibe_check "=== 🧮 HOSTEL CANTEEN CALCULATOR ===";

flex op = gimme_deets("Enter operator (+, -, *, /): ");
flex num1 = gimme_deets("Enter first number: ");
flex num2 = gimme_deets("Enter second number: ");

vibe_check "Input values -> num1 =", num1, ", num2 =", num2, ", operator =", op;
vibe_check "---------------------------------------";

leak_hua (op == "+") {
  flex result = num1 + num2;
  vibe_check "➕ Add Result (W) ->", result;
}
fir_bhi (op == "-") {
  flex result = num1 - num2;
  vibe_check "➖ Sub Result (W) ->", result;
}
fir_bhi (op == "*") {
  flex result = num1 * num2;
  vibe_check "✖️ Mul Result (W) ->", result;
}
fir_bhi (op == "/") {
  leak_hua (num2 == 0) {
    vibe_check "❌ Bruh! Zero division error! That's illegal.";
  }
  no_cap {
    flex result = num1 / num2;
    vibe_check "➗ Div Result (W) ->", result;
  }
}
no_cap {
  vibe_check "⛔ Operator vibe mismatched! Select from +, -, *, /";
}`,

  loops: `// ==============================================
// VIBELANG LOOP SHOWCASE
// Grind mode, rage_quit, and respawn!
// ==============================================

vibe_check "=== 🔄 ENTERING GRIND MODE ===";

flex energy = 10;
vibe_check "Starting Energy Level:", energy;

grind_mode (energy > 0) {
  // Shortcut bypass
  leak_hua (energy == 8) {
    vibe_check "⚡ Level 8: Quick canteen chai detour. RESPAWNING...";
    energy = energy - 1;
    respawn; // skips printing energy below, restarts loop condition
  }
  
  vibe_check "💻 Coding hostel assignment... Energy remaining:", energy;
  
  // Power nap break
  leak_hua (energy == 3) {
    vibe_check "😴 Energy hit 3. Too sleepy, RAGE QUITTING the grind!";
    rage_quit; // exits loop forcefully
  }
  
  energy = energy - 1;
}

vibe_check "---------------------------------------";
vibe_check "🏁 Grind over! Sleep Mode Activated. Final energy:", energy;`,

  functions: `// ==============================================
// VIBELANG SQUAD SHOWCASE
// Functions, return parameters, scopes, and recursion!
// ==============================================

vibe_check "=== 👥 SQUAD (FUNCTIONS) INITIALIZED ===";
vibe_check "";

// 1. Simple greetings squad
squad_up welcomeSquad(name) {
  vibe_check "Yo! Welcome back to the hostel,", name, "!";
  drop_it "Vibe Check: Passed (W)";
}

// 2. Billing squad with percentage discount
squad_up getDiscountPrice(price, discountPercent) {
  flex ratio = discountPercent / 100;
  flex savings = price * ratio;
  flex finalPrice = price - savings;
  drop_it finalPrice;
}

// 3. Recursive squad: Factorial Calculator
squad_up factorialSquad(n) {
  leak_hua (n <= 1) {
    drop_it 1;
  }
  drop_it n * factorialSquad(n - 1);
}

// Run Greetings
flex res = welcomeSquad("Teammate");
vibe_check "Welcome status:", res;
vibe_check "---------------------------------------";

// Run Canteen Discount
flex originalPrice = 200;
flex finalBill = getDiscountPrice(originalPrice, 15);
vibe_check "Chai & Samosa original cost: Rs.", originalPrice;
vibe_check "Discounted cost (15% off): Rs.", finalBill;
vibe_check "---------------------------------------";

// Run Recursion
flex recursionResult = factorialSquad(6);
vibe_check "Factorial of 6 (recursive squad) ->", recursionResult;`,

  guessing_game: `// ==============================================
// VIBELANG INTERACTIVE GUESSING GAME
// Run with custom inputs provided (one per line):
// Line 1: 15
// Line 2: 45
// Line 3: 37
// ==============================================

vibe_check "=== 🎯 HOSTEL ROOM GUESSING GAME ===";
vibe_check "Can you guess the secret number (1 to 50)?";
vibe_check "Provide guesses in the Custom Input panel (one per line)!";
vibe_check "---------------------------------------";

flex secret = 37;
flex solved = l;
flex attempts = 0;

grind_mode (!solved) {
  flex guess = gimme_deets("Your guess: ");
  
  // Guard check: If inputs run dry, exit loop to prevent infinite runs!
  leak_hua (guess == "") {
    vibe_check "⛔ Out of guesses in custom input buffer. Game paused.";
    solved = w;
  }
  no_cap {
    attempts = attempts + 1;
    vibe_check "Attempt", attempts, "-> Guess:", guess;

    leak_hua (guess == secret) {
      vibe_check "🏆 GG! Pure W! You guessed the room code:", secret;
      vibe_check "Total attempts taken:", attempts;
      solved = w;
    }
    fir_bhi (guess > secret) {
      vibe_check "📈 Too High! Guess lower.";
    }
    no_cap {
      vibe_check "📉 Too Low! Guess higher.";
    }
  }
}

vibe_check "---------------------------------------";
vibe_check "Vibe session complete.";`,

  sgpa_calc: `// ==============================================
// VIBELANG HOSTEL GPA & VIBE EVALUATOR
// Run with custom inputs provided:
// Line 1: Coding Assignment score (0-100)
// Line 2: Bunking/Attendance score (0-100)
// Line 3: Canteen Debt (Rs.)
// ==============================================

vibe_check "=== 🎓 HOSTEL GPA & VIBE EVALUATOR ===";

flex coding = gimme_deets("Coding Score (0-100): ");
flex attendance = gimme_deets("Attendance Score (0-100): ");
flex debt = gimme_deets("Canteen Debt (Rs.): ");

vibe_check "Assessments -> Coding:", coding, "| Attendance:", attendance, "| Debt: Rs.", debt;
vibe_check "---------------------------------------";

// Calculate academic index
flex academicIndex = (coding * 0.6) + (attendance * 0.4);
vibe_check "Computed Academic Grade Point:", academicIndex;

leak_hua (academicIndex >= 85 && debt <= 200) {
  vibe_check "🏆 Vibe Status: ALPHA HOSTELER! High marks, zero debt. Truly legendary.";
}
fir_bhi (academicIndex >= 50 && debt <= 1000) {
  vibe_check "⚖️ Vibe Status: SURVIVOR. Standard hostel balanced state. Keep grinding!";
}
no_cap {
  vibe_check "🚨 Vibe Status: DETENTION RISK! Bunking overloaded or huge canteen debt. Help needed!";
}`
};

// =====================================================================
// MAIN DOM INTERACTION
// =====================================================================

document.addEventListener("DOMContentLoaded", () => {
  const codeEditor = document.getElementById("code-editor");
  const lineNumbers = document.getElementById("line-numbers");
  const customInputs = document.getElementById("custom-inputs");
  const exampleSelector = document.getElementById("example-selector");
  const themeBtn = document.getElementById("theme-btn");
  
  const runBtn = document.getElementById("run-btn");
  const clearBtn = document.getElementById("clear-btn");
  const saveBtn = document.getElementById("save-btn");
  const downloadBtn = document.getElementById("download-btn");
  
  const outputTerminal = document.getElementById("output-terminal");
  const errorConsole = document.getElementById("error-console");
  const vibeStatus = document.getElementById("vibe-status");
  const execTimeSpan = document.getElementById("exec-time");

  // 1. Recover last session code from LocalStorage
  const cachedCode = localStorage.getItem("vibelang_code");
  const cachedInputs = localStorage.getItem("vibelang_inputs");
  
  if (cachedCode !== null) {
    codeEditor.value = cachedCode;
  } else {
    codeEditor.value = SAMPLE_PROGRAMS.custom;
  }
  
  if (cachedInputs !== null) {
    customInputs.value = cachedInputs;
  } else {
    customInputs.value = "15\n45\n37";
  }

  // Synchronize Line Numbers
  updateLineNumbers();

  // 2. Event Listeners for Editor
  codeEditor.addEventListener("input", () => {
    localStorage.setItem("vibelang_code", codeEditor.value);
    updateLineNumbers();
  });

  codeEditor.addEventListener("scroll", () => {
    lineNumbers.scrollTop = codeEditor.scrollTop;
  });

  customInputs.addEventListener("input", () => {
    localStorage.setItem("vibelang_inputs", customInputs.value);
  });

  // Tab Key insertion helper in textarea
  codeEditor.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const start = codeEditor.selectionStart;
      const end = codeEditor.selectionEnd;
      
      // Insert 2 spaces
      codeEditor.value = codeEditor.value.substring(0, start) + "  " + codeEditor.value.substring(end);
      codeEditor.selectionStart = codeEditor.selectionEnd = start + 2;
      
      localStorage.setItem("vibelang_code", codeEditor.value);
      updateLineNumbers();
    }
  });

  // 3. Dropdown Loader
  exampleSelector.addEventListener("change", () => {
    const selected = exampleSelector.value;
    if (selected in SAMPLE_PROGRAMS) {
      codeEditor.value = SAMPLE_PROGRAMS[selected];
      localStorage.setItem("vibelang_code", codeEditor.value);
      
      // Auto-populate default inputs for interactive examples
      if (selected === "calculator") {
        customInputs.value = "/\n150\n5";
      } else if (selected === "guessing_game") {
        customInputs.value = "10\n45\n37";
      } else if (selected === "sgpa_calc") {
        customInputs.value = "90\n80\n150";
      } else {
        customInputs.value = "";
      }
      
      localStorage.setItem("vibelang_inputs", customInputs.value);
      updateLineNumbers();
      
      // Console prompts
      outputTerminal.innerHTML = `<div class="terminal-placeholder">Loaded '${exampleSelector.options[exampleSelector.selectedIndex].text}'! Click 'Run Vibe' to execute.</div>`;
      errorConsole.innerHTML = `<div class="error-placeholder">Vibes are clean. Ready to execute! 🍃</div>`;
      setVibeStatus("CHILL 🟢", "chill");
    }
  });

  // 4. Run Execution API Call
  runBtn.addEventListener("click", async () => {
    runBtn.innerText = "⏳ Vibe Checking...";
    runBtn.disabled = true;

    outputTerminal.innerHTML = `<span style="color: var(--text-muted); font-style: italic;">Compiling and running code on localhost...</span>`;
    errorConsole.innerHTML = `<span class="error-placeholder">Analyzing and linting logs...</span>`;

    try {
      const response = await fetch("/api/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: codeEditor.value,
          inputs: customInputs.value
        })
      });

      const result = await response.json();

      execTimeSpan.innerText = `${result.execTime} ms`;

      if (result.success) {
        // Standard stdout
        if (result.stdout.trim() === "") {
          outputTerminal.innerHTML = `<span style="color: var(--text-muted); font-style: italic;">Program completed successfully with zero console output.</span>`;
        } else {
          outputTerminal.innerText = result.stdout;
        }

        // Clean errors
        errorConsole.innerHTML = `<div class="error-placeholder">No kaand detected. Codes are extremely chill! 🍃</div>`;
        setVibeStatus("CHILL 🟢", "chill");
      } else {
        // Display syntactic/runtime error
        outputTerminal.innerHTML = `<span style="color: var(--red-alert); font-style: italic;">Execution halted due to a compile-time or run-time kaand. Check the Error Console below!</span>`;
        errorConsole.innerText = result.error;
        setVibeStatus("KAAND ACTIVE 🔴", "error-active");
      }

    } catch (err) {
      outputTerminal.innerHTML = `<span style="color: var(--red-alert);">Fetch locha occurred. Is the Node.js Express server running at localhost:5000?</span>`;
      errorConsole.innerText = `[ CONNECTION LOST ]\n⛔ Failed to contact compilation API backend. Check server console!`;
      setVibeStatus("CRASHED 🔴", "error-active");
    } finally {
      runBtn.innerText = "⚡ Run Vibe";
      runBtn.disabled = false;
    }
  });

  // 5. Utility Controls (Clear, Save, Download, Theme)
  clearBtn.addEventListener("click", () => {
    outputTerminal.innerHTML = `<div class="terminal-placeholder">Console wiped clean.</div>`;
    errorConsole.innerHTML = `<div class="error-placeholder">No errors. Vibes wiped clean! 🍃</div>`;
    execTimeSpan.innerText = "0.00 ms";
    setVibeStatus("CHILL 🟢", "chill");
  });

  saveBtn.addEventListener("click", () => {
    localStorage.setItem("vibelang_code", codeEditor.value);
    localStorage.setItem("vibelang_inputs", customInputs.value);
    
    // Quick alert effect
    const prevText = saveBtn.innerText;
    saveBtn.innerText = "✅ Saved!";
    saveBtn.style.borderColor = "var(--green-indicator)";
    setTimeout(() => {
      saveBtn.innerText = prevText;
      saveBtn.style.borderColor = "";
    }, 1500);
  });

  downloadBtn.addEventListener("click", () => {
    const textToSave = codeEditor.value;
    const blob = new Blob([textToSave], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement("a");
    a.href = url;
    a.download = "squad_code.vibe";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  // Theme Vibe Toggle
  themeBtn.addEventListener("click", () => {
    const currentTheme = document.body.getAttribute("data-theme");
    if (currentTheme === "neon-active") {
      document.body.removeAttribute("data-theme");
      themeBtn.innerText = "🌌";
    } else {
      document.body.setAttribute("data-theme", "neon-active");
      themeBtn.innerText = "🔮";
    }
  });

  // -----------------------------------------------------------------
  // HELPER FUNCTIONS
  // -----------------------------------------------------------------

  function updateLineNumbers() {
    const lines = codeEditor.value.split("\n");
    const count = lines.length;
    let numberList = [];
    for (let i = 1; i <= count; i++) {
      numberList.push(i);
    }
    lineNumbers.textContent = numberList.join("\n");
    
    // Maintain alignment
    lineNumbers.scrollTop = codeEditor.scrollTop;
  }

  function setVibeStatus(text, className) {
    vibeStatus.innerText = text;
    vibeStatus.className = `status-indicator ${className}`;
  }
});
