/**
 * VIBELANG AST TREE-WALKING INTERPRETER
 * Executes the AST with custom environments and outputs.
 */

const { TokenType, VibeError } = require("../lexer/lexer");

// =====================================================================
// CUSTOM CONTROL FLOW EXCEPTIONS
// =====================================================================

class BreakException extends Error {}
class ContinueException extends Error {}

class ReturnException extends Error {
  constructor(value) {
    super();
    this.value = value;
  }
}

class VibeRuntimeError extends VibeError {
  constructor(message, line) {
    super("EXECUTION", message, line, null);
  }
}

// =====================================================================
// ENVIRONMENT & SCOPING
// =====================================================================

class Environment {
  constructor(parent = null) {
    this.values = {};
    this.parent = parent;
  }

  define(name, value) {
    this.values[name] = value;
  }

  get(name, line) {
    if (name in this.values) {
      return this.values[name];
    }
    if (this.parent !== null) {
      return this.parent.get(name, line);
    }
    throw new VibeRuntimeError(
      `Variable '${name}' is not defined. Did you forget to flex it first?`,
      line
    );
  }

  assign(name, value, line) {
    if (name in this.values) {
      this.values[name] = value;
      return;
    }
    if (this.parent !== null) {
      this.parent.assign(name, value, line);
      return;
    }
    throw new VibeRuntimeError(
      `Cannot assign to '${name}' before flexing it! Declare it with flex first.`,
      line
    );
  }
}

// =====================================================================
// FUNCTION CLOSURES
// =====================================================================

class VibeFunction {
  constructor(declaration, closure) {
    this.declaration = declaration; // FuncDeclNode
    this.closure = closure;          // Environment
  }

  call(interpreter, args) {
    const env = new Environment(this.closure);

    const expected = this.declaration.params.length;
    const actual = args.length;
    if (expected !== actual) {
      throw new VibeRuntimeError(
        `Squad '${this.declaration.name}' requires exact ${expected} teammates (arguments), but you passed ${actual}!`,
        this.declaration.line
      );
    }

    for (let i = 0; i < expected; i++) {
      env.define(this.declaration.params[i], args[i]);
    }

    try {
      interpreter.executeBlock(this.declaration.body, env);
    } catch (e) {
      if (e instanceof ReturnException) {
        return e.value;
      }
      throw e; // Rethrow other runtime exceptions
    }

    return null; // Return ghosted (null) by default
  }

  toString() {
    return `<squad ${this.declaration.name}>`;
  }
}

// =====================================================================
// INTERPRETER ENGINE
// =====================================================================

class Interpreter {
  constructor(inputs = []) {
    this.globalEnv = new Environment();
    this.currentEnv = this.globalEnv;
    this.stdout = [];
    
    // Parse sequential inputs: lines of inputs
    this.inputs = inputs;
    this.inputIndex = 0;

    this.initBuiltins();
  }

  initBuiltins() {
    this.globalEnv.define("PI", 3.14159265);
    this.globalEnv.define("VERSION", "VibeLang-WebIDE-1.0");
  }

  interpret(program) {
    try {
      for (const stmt of program.statements) {
        this.execute(stmt);
      }
    } catch (e) {
      if (e instanceof VibeError) {
        throw e;
      }
      throw new VibeRuntimeError(e.message, 0);
    }
  }

  // -----------------------------------------------------------------
  // STATEMENT EVALUATION
  // -----------------------------------------------------------------

  execute(stmt) {
    if (stmt.nodeType === "VarDecl") {
      const val = this.evaluate(stmt.expr);
      this.currentEnv.define(stmt.name, val);
    } 
    
    else if (stmt.nodeType === "Assign") {
      const val = this.evaluate(stmt.expr);
      this.currentEnv.assign(stmt.name, val, stmt.line);
    } 
    
    else if (stmt.nodeType === "Print") {
      const vals = stmt.exprs.map(expr => this.stringify(this.evaluate(expr)));
      this.stdout.push(vals.join(" "));
    } 
    
    else if (stmt.nodeType === "If") {
      const cond = this.evaluate(stmt.condition);
      if (this.isTruthy(cond)) {
        this.executeBlock(stmt.thenBranch, new Environment(this.currentEnv));
      } else {
        let matchedElif = false;
        for (const [elifCondNode, elifBody] of stmt.elifBranches) {
          const elifCondVal = this.evaluate(elifCondNode);
          if (this.isTruthy(elifCondVal)) {
            this.executeBlock(elifBody, new Environment(this.currentEnv));
            matchedElif = true;
            break;
          }
        }
        if (!matchedElif && stmt.elseBranch !== null) {
          this.executeBlock(stmt.elseBranch, new Environment(this.currentEnv));
        }
      }
    } 
    
    else if (stmt.nodeType === "While") {
      while (this.isTruthy(this.evaluate(stmt.condition))) {
        try {
          this.executeBlock(stmt.body, new Environment(this.currentEnv));
        } catch (e) {
          if (e instanceof BreakException) {
            break;
          } else if (e instanceof ContinueException) {
            continue;
          }
          throw e;
        }
      }
    } 
    
    else if (stmt.nodeType === "Break") {
      throw new BreakException();
    } 
    
    else if (stmt.nodeType === "Continue") {
      throw new ContinueException();
    } 
    
    else if (stmt.nodeType === "FuncDecl") {
      const func = new VibeFunction(stmt, this.currentEnv);
      this.currentEnv.define(stmt.name, func);
    } 
    
    else if (stmt.nodeType === "Return") {
      let val = null;
      if (stmt.expr !== null) {
        val = this.evaluate(stmt.expr);
      }
      throw new ReturnException(val);
    } 
    
    else {
      // Expression statement
      this.evaluate(stmt);
    }
  }

  executeBlock(statements, env) {
    const prevEnv = this.currentEnv;
    try {
      this.currentEnv = env;
      for (const stmt of statements) {
        this.execute(stmt);
      }
    } finally {
      this.currentEnv = prevEnv;
    }
  }

  // -----------------------------------------------------------------
  // EXPRESSION EVALUATION
  // -----------------------------------------------------------------

  evaluate(expr) {
    if (expr.nodeType === "Literal") {
      return expr.value;
    } 
    
    else if (expr.nodeType === "Variable") {
      return this.currentEnv.get(expr.name, expr.line);
    } 
    
    else if (expr.nodeType === "Input") {
      let promptStr = "";
      if (expr.prompt !== null) {
        promptStr = this.stringify(this.evaluate(expr.prompt));
      }
      
      // Pull sequential input line
      let inputVal = "";
      if (this.inputIndex < this.inputs.length) {
        inputVal = this.inputs[this.inputIndex];
        this.inputIndex++;
      } else {
        inputVal = ""; // Exhausted
      }

      // Log the prompt and value into stdout for visual realism!
      this.stdout.push(`${promptStr}${inputVal}`);

      // Smart Cast: try integer or float
      const trimmed = inputVal.trim();
      if (trimmed === "") return inputVal;
      if (/^[-+]?\d+$/.test(trimmed)) {
        return parseInt(trimmed, 10);
      }
      if (/^[-+]?\d*\.\d+$/.test(trimmed) || /^[-+]?\d+\.\d*$/.test(trimmed)) {
        return parseFloat(trimmed);
      }
      return inputVal;
    } 
    
    else if (expr.nodeType === "UnaryOp") {
      const right = this.evaluate(expr.right);
      const op = expr.op.type;
      
      if (op === TokenType.MINUS) {
        this.checkNumberOperand(expr.op, right);
        return -right;
      }
      if (op === TokenType.NOT) {
        return !this.isTruthy(right);
      }
    } 
    
    else if (expr.nodeType === "BinOp") {
      const left = this.evaluate(expr.left);
      
      // Short-circuiting logical operations
      if (expr.op.type === TokenType.OR) {
        if (this.isTruthy(left)) return left;
        return this.evaluate(expr.right);
      }
      if (expr.op.type === TokenType.AND) {
        if (!this.isTruthy(left)) return left;
        return this.evaluate(expr.right);
      }

      const right = this.evaluate(expr.right);
      const op = expr.op.type;

      // Arithmetic
      if (op === TokenType.PLUS) {
        if (typeof left === "string" || typeof right === "string") {
          return this.stringify(left) + this.stringify(right);
        }
        this.checkNumberOperands(expr.op, left, right);
        return left + right;
      }
      
      if (op === TokenType.MINUS) {
        this.checkNumberOperands(expr.op, left, right);
        return left - right;
      }
      
      if (op === TokenType.MUL) {
        if (typeof left === "string" && Number.isInteger(right)) {
          return left.repeat(right);
        }
        if (typeof right === "string" && Number.isInteger(left)) {
          return right.repeat(left);
        }
        this.checkNumberOperands(expr.op, left, right);
        return left * right;
      }
      
      if (op === TokenType.DIV) {
        this.checkNumberOperands(expr.op, left, right);
        if (right === 0) {
          throw new VibeRuntimeError(
            "Cannot divide by zero! That's illegal even in hostel canteens.",
            expr.line
          );
        }
        return left / right;
      }
      
      if (op === TokenType.MOD) {
        this.checkNumberOperands(expr.op, left, right);
        if (right === 0) {
          throw new VibeRuntimeError(
            "Modulo by zero? Maths teacher ka name badnam mat karo!",
            expr.line
          );
        }
        return left % right;
      }

      // Comparisons
      if (op === TokenType.EQ) {
        return left === right;
      }
      if (op === TokenType.NEQ) {
        return left !== right;
      }
      if (op === TokenType.LT) {
        this.checkNumberOperands(expr.op, left, right);
        return left < right;
      }
      if (op === TokenType.LTE) {
        this.checkNumberOperands(expr.op, left, right);
        return left <= right;
      }
      if (op === TokenType.GT) {
        this.checkNumberOperands(expr.op, left, right);
        return left > right;
      }
      if (op === TokenType.GTE) {
        this.checkNumberOperands(expr.op, left, right);
        return left >= right;
      }
    } 
    
    else if (expr.nodeType === "Call") {
      const func = this.evaluate(expr.funcExpr);
      const args = expr.args.map(arg => this.evaluate(arg));
      
      if (!(func instanceof VibeFunction)) {
        throw new VibeRuntimeError(
          "Target is not a squad (function) that can be called!",
          expr.line
        );
      }

      return func.call(this, args);
    }

    return null;
  }

  // -----------------------------------------------------------------
  // UTILITIES
  // -----------------------------------------------------------------

  isTruthy(val) {
    if (val === null || val === undefined) return false;
    if (typeof val === "boolean") return val;
    if (typeof val === "number") return val !== 0;
    if (typeof val === "string") return val.length > 0;
    return true;
  }

  stringify(val) {
    if (val === null) return "ghosted";
    if (typeof val === "boolean") return val ? "w" : "l";
    return String(val);
  }

  checkNumberOperand(operator, operand) {
    if (typeof operand === "number") return;
    throw new VibeRuntimeError(
      `Operator '${operator.value}' requires a numerical value, but got '${this.stringify(operand)}'.`,
      operator.line
    );
  }

  checkNumberOperands(operator, left, right) {
    if (typeof left === "number" && typeof right === "number") return;
    throw new VibeRuntimeError(
      `Operator '${operator.value}' only runs between numbers. Left is '${this.stringify(left)}' and Right is '${this.stringify(right)}'.`,
      operator.line
    );
  }
}

module.exports = { Interpreter };
