/**
 * VIBELANG RECURSIVE DESCENT PARSER
 * Builds the AST for the Node.js/Express execution layer.
 */

const { TokenType, VibeError } = require("../lexer/lexer");

// =====================================================================
// AST NODE STRUCTS
// =====================================================================

class ASTNode {
  constructor(type) {
    this.nodeType = type;
  }
}

class ProgramNode extends ASTNode {
  constructor(statements) {
    super("Program");
    this.statements = statements;
  }
}

class VarDeclNode extends ASTNode {
  constructor(name, expr, line) {
    super("VarDecl");
    this.name = name;
    this.expr = expr;
    this.line = line;
  }
}

class AssignNode extends ASTNode {
  constructor(name, expr, line) {
    super("Assign");
    this.name = name;
    this.expr = expr;
    this.line = line;
  }
}

class PrintNode extends ASTNode {
  constructor(exprs, line) {
    super("Print");
    this.exprs = exprs;
    this.line = line;
  }
}

class IfNode extends ASTNode {
  constructor(condition, thenBranch, elifBranches, elseBranch, line) {
    super("If");
    this.condition = condition;
    this.thenBranch = thenBranch;
    this.elifBranches = elifBranches; // array of [condition, body]
    this.elseBranch = elseBranch;     // array of statements or null
    this.line = line;
  }
}

class WhileNode extends ASTNode {
  constructor(condition, body, line) {
    super("While");
    this.condition = condition;
    this.body = body;
    this.line = line;
  }
}

class FuncDeclNode extends ASTNode {
  constructor(name, params, body, line) {
    super("FuncDecl");
    this.name = name;
    this.params = params;
    this.body = body;
    this.line = line;
  }
}

class ReturnNode extends ASTNode {
  constructor(expr, line) {
    super("Return");
    this.expr = expr;
    this.line = line;
  }
}

class BreakNode extends ASTNode {
  constructor(line) {
    super("Break");
    this.line = line;
  }
}

class ContinueNode extends ASTNode {
  constructor(line) {
    super("Continue");
    this.line = line;
  }
}

class BinOpNode extends ASTNode {
  constructor(left, op, right, line) {
    super("BinOp");
    this.left = left;
    this.op = op;
    this.right = right;
    this.line = line;
  }
}

class UnaryOpNode extends ASTNode {
  constructor(op, right, line) {
    super("UnaryOp");
    this.op = op;
    this.right = right;
    this.line = line;
  }
}

class LiteralNode extends ASTNode {
  constructor(value, line) {
    super("Literal");
    this.value = value;
    this.line = line;
  }
}

class VariableNode extends ASTNode {
  constructor(name, line) {
    super("Variable");
    this.name = name;
    this.line = line;
  }
}

class CallNode extends ASTNode {
  constructor(funcExpr, args, line) {
    super("Call");
    this.funcExpr = funcExpr;
    this.args = args;
    this.line = line;
  }
}

class InputNode extends ASTNode {
  constructor(prompt, line) {
    super("Input");
    this.prompt = prompt;
    this.line = line;
  }
}

// =====================================================================
// PARSER ENGINE
// =====================================================================

class Parser {
  constructor(tokens) {
    this.tokens = tokens;
    this.position = 0;
  }

  error(message, token = null) {
    const tok = token || this.peek();
    throw new VibeError("SYNTAX CHECK", message, tok.line, tok.column);
  }

  peek(offset = 0) {
    const pos = this.position + offset;
    if (pos >= this.tokens.length) {
      return this.tokens[this.tokens.length - 1];
    }
    return this.tokens[pos];
  }

  advance() {
    const tok = this.peek();
    this.position++;
    return tok;
  }

  check(type) {
    return this.peek().type === type;
  }

  match(...types) {
    for (const t of types) {
      if (this.check(t)) {
        this.advance();
        return true;
      }
    }
    return false;
  }

  consume(type, errMsg) {
    if (this.check(type)) {
      return this.advance();
    }
    this.error(errMsg);
  }

  // -----------------------------------------------------------------
  // GRAMMAR STATEMENTS
  // -----------------------------------------------------------------

  parse() {
    const statements = [];
    while (!this.check(TokenType.EOF)) {
      statements.push(this.statement());
    }
    return new ProgramNode(statements);
  }

  statement() {
    if (this.match(TokenType.FLEX)) {
      return this.varDeclaration();
    } else if (this.match(TokenType.VIBE_CHECK)) {
      return this.printStatement();
    } else if (this.match(TokenType.LEAK_HUA)) {
      return this.ifStatement();
    } else if (this.match(TokenType.GRIND_MODE)) {
      return this.whileStatement();
    } else if (this.match(TokenType.RAGE_QUIT)) {
      return this.breakStatement();
    } else if (this.match(TokenType.RESPAWN)) {
      return this.continueStatement();
    } else if (this.match(TokenType.SQUAD_UP)) {
      return this.functionDeclaration();
    } else if (this.match(TokenType.DROP_IT)) {
      return this.returnStatement();
    }
    
    // Assignment check: IDENTIFIER followed by '='
    else if (this.check(TokenType.IDENTIFIER) && this.peek(1).type === TokenType.ASSIGN) {
      return this.assignmentStatement();
    }
    
    // Else it must be an expression statement
    else {
      return this.expressionStatement();
    }
  }

  // 1. flex name = expr;
  varDeclaration() {
    const line = this.peek(-1).line;
    const nameTok = this.consume(
      TokenType.IDENTIFIER,
      "What variable name are you flexing? Please supply a valid identifier!"
    );
    this.consume(
      TokenType.ASSIGN,
      `Variables need an assignment '=' to flex properly. Connect '${nameTok.value}' to a value!`
    );
    const expr = this.expression();
    this.consume(
      TokenType.SEMICOLON,
      `Line ${line} is missing a semicolon (;)! Semicolons keep the code alive, don't forget them.`
    );
    return new VarDeclNode(nameTok.value, expr, line);
  }

  // 2. name = expr;
  assignmentStatement() {
    const nameTok = this.advance(); // consume identifier
    const line = nameTok.line;
    this.consume(TokenType.ASSIGN, `Expected '=' for assigning value to '${nameTok.value}'.`);
    const expr = this.expression();
    this.consume(
      TokenType.SEMICOLON,
      `Missing semicolon (;) after assigning value to '${nameTok.value}' on line ${line}.`
    );
    return new AssignNode(nameTok.value, expr, line);
  }

  // 3. vibe_check expr, expr;
  printStatement() {
    const line = this.peek(-1).line;
    const exprs = [];
    
    exprs.push(this.expression());
    while (this.match(TokenType.COMMA)) {
      exprs.push(this.expression());
    }

    this.consume(
      TokenType.SEMICOLON,
      `Vibe check printed at line ${line} is missing its ending semicolon (;)!`
    );
    return new PrintNode(exprs, line);
  }

  // 4. If Statement
  // leak_hua (cond) { body }
  // [ fir_bhi (cond) { body } ]*
  // [ no_cap { body } ]?
  ifStatement() {
    const line = this.peek(-1).line;
    
    this.consume(TokenType.LPAREN, "Conditional leak_hua needs parenthesized '(...)' parameters!");
    const condition = this.expression();
    this.consume(TokenType.RPAREN, "Unclosed condition bracket ')' for leak_hua statement.");

    this.consume(TokenType.LBRACE, "Open a curly brace '{' to kickstart the leak_hua block!");
    const thenBranch = this.block();

    const elifBranches = [];
    while (this.match(TokenType.FIR_BHI)) {
      this.consume(TokenType.LPAREN, "fir_bhi conditions must be inside '(...)' brackets.");
      const elifCond = this.expression();
      this.consume(TokenType.RPAREN, "Missing closing bracket ')' for fir_bhi condition.");
      this.consume(TokenType.LBRACE, "Expected '{' to begin fir_bhi branch execution.");
      const elifBody = this.block();
      elifBranches.push([elifCond, elifBody]);
    }

    let elseBranch = null;
    if (this.match(TokenType.NO_CAP)) {
      this.consume(TokenType.LBRACE, "Expected curly brace '{' to begin no_cap block.");
      elseBranch = this.block();
    }

    return new IfNode(condition, thenBranch, elifBranches, elseBranch, line);
  }

  block() {
    const statements = [];
    while (!this.check(TokenType.RBRACE) && !this.check(TokenType.EOF)) {
      statements.push(this.statement());
    }
    this.consume(TokenType.RBRACE, "Unclosed block! Did you forget a closing curly brace '}' somewhere?");
    return statements;
  }

  // 5. grind_mode (cond) { body }
  whileStatement() {
    const line = this.peek(-1).line;
    this.consume(TokenType.LPAREN, "grind_mode loop needs parenthesized '(...)' parameters!");
    const condition = this.expression();
    this.consume(TokenType.RPAREN, "Unclosed parenthesis ')' for grind_mode loop condition.");
    this.consume(TokenType.LBRACE, "Open a curly brace '{' to start the grind_mode loop block!");
    const body = this.block();
    return new WhileNode(condition, body, line);
  }

  // 6. rage_quit;
  breakStatement() {
    const line = this.peek(-1).line;
    this.consume(TokenType.SEMICOLON, "Missing semicolon (;) after rage_quit.");
    return new BreakNode(line);
  }

  // 7. respawn;
  continueStatement() {
    const line = this.peek(-1).line;
    this.consume(TokenType.SEMICOLON, "Missing semicolon (;) after respawn.");
    return new ContinueNode(line);
  }

  // 8. squad_up func(args) { body }
  functionDeclaration() {
    const line = this.peek(-1).line;
    const nameTok = this.consume(TokenType.IDENTIFIER, "Every squad needs a name! Name your function.");
    this.consume(TokenType.LPAREN, `Expected '(' to list parameters for squad '${nameTok.value}'.`);
    
    const params = [];
    if (!this.check(TokenType.RPAREN)) {
      const pTok = this.consume(TokenType.IDENTIFIER, "Parameters must be valid identifiers.");
      params.push(pTok.value);
      while (this.match(TokenType.COMMA)) {
        const nextPTok = this.consume(TokenType.IDENTIFIER, "Expected parameter after comma.");
        params.push(nextPTok.value);
      }
    }

    this.consume(TokenType.RPAREN, `Unclosed parenthesis ')' on squad '${nameTok.value}' parameters.`);
    this.consume(TokenType.LBRACE, `Expected '{' to start execution body for squad '${nameTok.value}'.`);
    const body = this.block();
    return new FuncDeclNode(nameTok.value, params, body, line);
  }

  // 9. drop_it [expr];
  returnStatement() {
    const line = this.peek(-1).line;
    let expr = null;
    if (!this.check(TokenType.SEMICOLON)) {
      expr = this.expression();
    }
    this.consume(TokenType.SEMICOLON, "Missing semicolon (;) after drop_it statement.");
    return new ReturnNode(expr, line);
  }

  // 10. expr;
  expressionStatement() {
    const expr = this.expression();
    const line = expr.line || this.peek().line;
    this.consume(TokenType.SEMICOLON, "Missing semicolon (;) after expression statement.");
    return expr;
  }

  // -----------------------------------------------------------------
  // EXPRESSION LEVELS
  // -----------------------------------------------------------------

  expression() {
    return this.logicalOr();
  }

  logicalOr() {
    let expr = this.logicalAnd();
    while (this.match(TokenType.OR)) {
      const op = this.peek(-1);
      const right = this.logicalAnd();
      expr = new BinOpNode(expr, op, right, op.line);
    }
    return expr;
  }

  logicalAnd() {
    let expr = this.equality();
    while (this.match(TokenType.AND)) {
      const op = this.peek(-1);
      const right = this.equality();
      expr = new BinOpNode(expr, op, right, op.line);
    }
    return expr;
  }

  equality() {
    let expr = this.comparison();
    while (this.match(TokenType.EQ, TokenType.NEQ)) {
      const op = this.peek(-1);
      const right = this.comparison();
      expr = new BinOpNode(expr, op, right, op.line);
    }
    return expr;
  }

  comparison() {
    let expr = this.term();
    while (this.match(TokenType.LT, TokenType.LTE, TokenType.GT, TokenType.GTE)) {
      const op = this.peek(-1);
      const right = this.term();
      expr = new BinOpNode(expr, op, right, op.line);
    }
    return expr;
  }

  term() {
    let expr = this.factor();
    while (this.match(TokenType.PLUS, TokenType.MINUS)) {
      const op = this.peek(-1);
      const right = this.factor();
      expr = new BinOpNode(expr, op, right, op.line);
    }
    return expr;
  }

  factor() {
    let expr = this.unary();
    while (this.match(TokenType.MUL, TokenType.DIV, TokenType.MOD)) {
      const op = this.peek(-1);
      const right = this.unary();
      expr = new BinOpNode(expr, op, right, op.line);
    }
    return expr;
  }

  unary() {
    if (this.match(TokenType.MINUS, TokenType.NOT)) {
      const op = this.peek(-1);
      const right = this.unary();
      return new UnaryOpNode(op, right, op.line);
    }
    return this.call();
  }

  call() {
    let expr = this.primary();
    while (true) {
      if (this.match(TokenType.LPAREN)) {
        const line = this.peek(-1).line;
        const args = [];
        if (!this.check(TokenType.RPAREN)) {
          args.push(this.expression());
          while (this.match(TokenType.COMMA)) {
            args.push(this.expression());
          }
        }
        this.consume(TokenType.RPAREN, "Missing closing parenthesis ')' in function call.");
        expr = new CallNode(expr, args, line);
      } else {
        break;
      }
    }
    return expr;
  }

  primary() {
    const tok = this.peek();

    if (this.match(TokenType.NUMBER, TokenType.STRING)) {
      return new LiteralNode(this.peek(-1).value, tok.line);
    }

    if (this.match(TokenType.W)) {
      return new LiteralNode(true, tok.line);
    }

    if (this.match(TokenType.L)) {
      return new LiteralNode(false, tok.line);
    }

    if (this.match(TokenType.GHOSTED)) {
      return new LiteralNode(null, tok.line);
    }

    if (this.match(TokenType.GIMME_DEETS)) {
      const line = tok.line;
      this.consume(TokenType.LPAREN, "gimme_deets input utility must be called as 'gimme_deets()'.");
      let prompt = null;
      if (!this.check(TokenType.RPAREN)) {
        prompt = this.expression();
      }
      this.consume(TokenType.RPAREN, "Missing closing bracket ')' in gimme_deets call.");
      return new InputNode(prompt, line);
    }

    if (this.match(TokenType.IDENTIFIER)) {
      return new VariableNode(this.peek(-1).value, tok.line);
    }

    if (this.match(TokenType.LPAREN)) {
      const expr = this.expression();
      this.consume(TokenType.RPAREN, "Missing closing group parenthesis ')' in expression.");
      return expr;
    }

    throw new VibeError(
      "SYNTAX CHECK",
      `Unexpected token '${tok.value || tok.type}' popped up. Did you space out?`,
      tok.line,
      tok.column
    );
  }
}

module.exports = { Parser };
