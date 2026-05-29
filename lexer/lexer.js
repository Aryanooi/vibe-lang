/**
 * VIBELANG LEXICAL ANALYZER
 * hostel / canteen / gaming slang tokenization engine.
 */

const { TokenType, KEYWORDS } = require("./syntax");


class Token {
  constructor(type, value, line, column) {
    this.type = type;
    this.value = value;
    this.line = line;
    this.column = column;
  }
}

class VibeError extends Error {
  constructor(phase, message, line, column) {
    super(message);
    this.phase = phase;
    this.line = line;
    this.column = column;
  }

  getFormattedMessage() {
    return `[ ${this.phase} FAILED ]\n⛔ Bruh: ${this.message} at Line ${this.line}, Col ${this.column}`;
  }
}

class Lexer {
  constructor(sourceCode) {
    this.source = sourceCode;
    this.position = 0;
    this.line = 1;
    this.column = 1;
    this.length = sourceCode.length;
  }

  peek(offset = 0) {
    const pos = this.position + offset;
    if (pos >= this.length) return "";
    return this.source[pos];
  }

  advance() {
    if (this.position >= this.length) return "";
    const char = this.source[this.position];
    this.position++;
    if (char === "\n") {
      this.line++;
      this.column = 1;
    } else {
      this.column++;
    }
    return char;
  }

  tokenize() {
    const tokens = [];

    while (this.position < this.length) {
      const char = this.peek();

      // 1. Whitespace
      if (/\s/.test(char)) {
        this.advance();
        continue;
      }

      // 2. Comments (// or #)
      if ((char === "/" && this.peek(1) === "/") || char === "#") {
        while (this.peek() !== "\n" && this.position < this.length) {
          this.advance();
        }
        continue;
      }

      // 3. Strings
      if (char === '"') {
        tokens.push(this.lexString());
        continue;
      }

      // 4. Numbers
      if (/\d/.test(char)) {
        tokens.push(this.lexNumber());
        continue;
      }

      // 5. Identifiers & Keywords
      if (/[a-zA-Z_]/.test(char)) {
        tokens.push(this.lexIdentifierOrKeyword());
        continue;
      }

      // 6. Operators and Punctuation (Multi-character)
      if (char === "=") {
        const startLine = this.line;
        const startCol = this.column;
        this.advance();
        if (this.peek() === "=") {
          this.advance();
          tokens.push(new Token(TokenType.EQ, "==", startLine, startCol));
        } else {
          tokens.push(new Token(TokenType.ASSIGN, "=", startLine, startCol));
        }
        continue;
      }

      if (char === "!") {
        const startLine = this.line;
        const startCol = this.column;
        this.advance();
        if (this.peek() === "=") {
          this.advance();
          tokens.push(new Token(TokenType.NEQ, "!=", startLine, startCol));
        } else {
          tokens.push(new Token(TokenType.NOT, "!", startLine, startCol));
        }
        continue;
      }

      if (char === "<") {
        const startLine = this.line;
        const startCol = this.column;
        this.advance();
        if (this.peek() === "=") {
          this.advance();
          tokens.push(new Token(TokenType.LTE, "<=", startLine, startCol));
        } else {
          tokens.push(new Token(TokenType.LT, "<", startLine, startCol));
        }
        continue;
      }

      if (char === ">") {
        const startLine = this.line;
        const startCol = this.column;
        this.advance();
        if (this.peek() === "=") {
          this.advance();
          tokens.push(new Token(TokenType.GTE, ">=", startLine, startCol));
        } else {
          tokens.push(new Token(TokenType.GT, ">", startLine, startCol));
        }
        continue;
      }

      if (char === "&" && this.peek(1) === "&") {
        const startLine = this.line;
        const startCol = this.column;
        this.advance();
        this.advance();
        tokens.push(new Token(TokenType.AND, "&&", startLine, startCol));
        continue;
      }

      if (char === "|" && this.peek(1) === "|") {
        const startLine = this.line;
        const startCol = this.column;
        this.advance();
        this.advance();
        tokens.push(new Token(TokenType.OR, "||", startLine, startCol));
        continue;
      }

      // Single-character
      const singleChars = {
        "+": TokenType.PLUS,
        "-": TokenType.MINUS,
        "*": TokenType.MUL,
        "/": TokenType.DIV,
        "%": TokenType.MOD,
        "(": TokenType.LPAREN,
        ")": TokenType.RPAREN,
        "{": TokenType.LBRACE,
        "}": TokenType.RBRACE,
        ",": TokenType.COMMA,
        ";": TokenType.SEMICOLON
      };

      if (char in singleChars) {
        const startLine = this.line;
        const startCol = this.column;
        this.advance();
        tokens.push(new Token(singleChars[char], char, startLine, startCol));
        continue;
      }

      // Invalid character error
      throw new VibeError(
        "VIBE CHECK",
        `Invalid character '${char}' detected. Clean your code, n00b!`,
        this.line,
        this.column
      );
    }

    tokens.push(new Token(TokenType.EOF, null, this.line, this.column));
    return tokens;
  }

  lexString() {
    const startLine = this.line;
    const startCol = this.column;
    this.advance(); // consume opening quote
    let strVal = "";

    while (this.peek() !== '"' && this.position < this.length) {
      const char = this.peek();
      if (char === "\n") {
        throw new VibeError(
          "VIBE CHECK",
          "String can't cross lines! Close your double quotes or face the consequences.",
          startLine,
          startCol
        );
      }
      if (char === "\\") {
        this.advance();
        const escaped = this.peek();
        if (escaped === "n") strVal += "\n";
        else if (escaped === "t") strVal += "\t";
        else if (escaped === '"') strVal += '"';
        else if (escaped === "\\") strVal += "\\";
        else strVal += "\\" + escaped;
      } else {
        strVal += char;
      }
      this.advance();
    }

    if (this.position >= this.length) {
      throw new VibeError(
        "VIBE CHECK",
        "Unclosed string! Who's gonna close this quote? Your roommate?",
        startLine,
        startCol
      );
    }

    this.advance(); // consume closing quote
    return new Token(TokenType.STRING, strVal, startLine, startCol);
  }

  lexNumber() {
    const startLine = this.line;
    const startCol = this.column;
    let numStr = "";
    let isFloat = false;

    while (/\d/.test(this.peek())) {
      numStr += this.advance();
    }

    if (this.peek() === "." && /\d/.test(this.peek(1))) {
      isFloat = true;
      numStr += this.advance(); // consume '.'
      while (/\d/.test(this.peek())) {
        numStr += this.advance();
      }
    }

    const value = isFloat ? parseFloat(numStr) : parseInt(numStr, 10);
    return new Token(TokenType.NUMBER, value, startLine, startCol);
  }

  lexIdentifierOrKeyword() {
    const startLine = this.line;
    const startCol = this.column;
    let identStr = "";

    while (/[a-zA-Z0-9_]/.test(this.peek())) {
      identStr += this.advance();
    }

    if (identStr in KEYWORDS) {
      return new Token(KEYWORDS[identStr], identStr, startLine, startCol);
    }

    return new Token(TokenType.IDENTIFIER, identStr, startLine, startCol);
  }
}

module.exports = { TokenType, Token, VibeError, Lexer };
