/**
 * VIBELANG WEB SERVER BACKEND
 * Express.js compilation API and Static Asset server.
 */

const express = require("express");
const cors = require("cors");
const path = require("path");
const { performance } = require("perf_hooks");

const { Lexer, VibeError } = require("../lexer/lexer");
const { Parser } = require("../parser/parser");
const { Interpreter } = require("../interpreter/interpreter");

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS so the web app can contact this backend
app.use(cors());
app.use(express.json());

// Serve static assets from the frontend directory
app.use(express.static(path.join(__dirname, "../frontend")));

// =====================================================================
// COMPILATION ROUTE
// =====================================================================

app.post("/api/run", (req, res) => {
  const { code, inputs } = req.body;
  
  if (code === undefined) {
    return res.status(400).json({
      success: false,
      stdout: "",
      error: "Error: No code provided in the request body!",
      execTime: 0
    });
  }

  // Split inputs by newline for sequential consumption
  const inputsArray = inputs ? inputs.split("\n") : [];

  const startTime = performance.now();
  let stdoutResult = "";
  let errorMsg = "";
  let success = true;

  try {
    // 1. Lexical analysis
    const lexer = new Lexer(code);
    const tokens = lexer.tokenize();

    // 2. Syntax analysis
    const parser = new Parser(tokens);
    const ast = parser.parse();

    // 3. Environment tree evaluation
    const interpreter = new Interpreter(inputsArray);
    interpreter.interpret(ast);

    stdoutResult = interpreter.stdout.join("\n");
  } catch (err) {
    success = false;
    if (err instanceof VibeError) {
      errorMsg = err.getFormattedMessage();
    } else {
      errorMsg = `[ SYSTEM FAULT ]\n🔥 Critical Locha: ${err.message}`;
    }
  }

  const endTime = performance.now();
  const execTime = parseFloat((endTime - startTime).toFixed(2));

  res.json({
    success,
    stdout: stdoutResult,
    error: errorMsg,
    execTime
  });
});

// Serve frontend main page for any other route
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// Start listening
app.listen(PORT, () => {
  console.log("=======================================================================");
  console.log(` 🚀 VIBELANG COMPILER SERVER RUNNING IN FULL POWER MODE!`);
  console.log(` ☕ Grab a cup of cutting chai and open http://localhost:${PORT} in your browser.`);
  console.log("=======================================================================");
});
