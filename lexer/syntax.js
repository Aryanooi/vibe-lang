/**
 * =====================================================================
 * ☕ VIBELANG CENTRALIZED SYNTAX SPECIFICATION
 * =====================================================================
 * This file serves as the SINGLE SOURCE OF TRUTH for VibeLang's grammar,
 * keywords, reserved tokens, and syntactic layout. It is organized to
 * be easily explainable to college lab evaluators / teachers during viva.
 * 
 * ---------------------------------------------------------------------
 * 🎓 VIBELANG GRAMMAR RULES (Backus-Naur Form / Syntax Structure)
 * ---------------------------------------------------------------------
 *  program       ::= statement*
 *  statement     ::= varDecl | assignment | printStmt | ifStmt | whileStmt | funcDecl | returnStmt | breakStmt | continueStmt | exprStmt
 *  varDecl       ::= "flex" IDENTIFIER "=" expr ";"
 *  assignment    ::= IDENTIFIER "=" expr ";"
 *  printStmt     ::= "vibe_check" expr ("," expr)* ";"
 *  ifStmt        ::= "leak_hua" "(" expr ")" "{" statement* "}"
 *                    ("fir_bhi" "(" expr ")" "{" statement* "}")*
 *                    ("no_cap" "{" statement* "}")?
 *  whileStmt     ::= "grind_mode" "(" expr ")" "{" statement* "}"
 *  breakStmt     ::= "rage_quit" ";"
 *  continueStmt  ::= "respawn" ";"
 *  funcDecl      ::= "squad_up" IDENTIFIER "(" (IDENTIFIER ("," IDENTIFIER)*)? ")" "{" statement* "}"
 *  returnStmt    ::= "drop_it" expr? ";"
 *  exprStmt      ::= expr ";"
 * 
 * ---------------------------------------------------------------------
 * 🔠 EXPRESSION PRECEDENCE (Lowest to Highest)
 * ---------------------------------------------------------------------
 *  1. Logical OR  : "||"
 *  2. Logical AND : "&&"
 *  3. Equality    : "==" | "!="
 *  4. Relational  : "<" | "<=" | ">" | ">="
 *  5. Term        : "+" | "-"
 *  6. Factor      : "*" | "/" | "%"
 *  7. Unary       : "!" | "-" (negation)
 *  8. Primary     : number | string | "w" | "l" | "ghosted" | "gimme_deets()" | IDENTIFIER | "(" expr ")"
 */

// 1. Reserved Syntax Tokens Definitions
const TokenType = {
  // Key Command Reserved Words
  FLEX: "FLEX",                   // flex (Variable declaration)
  VIBE_CHECK: "VIBE_CHECK",       // vibe_check (Print execution)
  LEAK_HUA: "LEAK_HUA",           // leak_hua (If conditional check)
  FIR_BHI: "FIR_BHI",             // fir_bhi (Else-if check)
  NO_CAP: "NO_CAP",               // no_cap (Else fallback block)
  GRIND_MODE: "GRIND_MODE",       // grind_mode (While loop block)
  RAGE_QUIT: "RAGE_QUIT",         // rage_quit (Break command)
  RESPAWN: "RESPAWN",             // respawn (Continue command)
  SQUAD_UP: "SQUAD_UP",           // squad_up (Function squad definer)
  DROP_IT: "DROP_IT",             // drop_it (Return command)
  GIMME_DEETS: "GIMME_DEETS",     // gimme_deets (User Input utility)
  
  // Custom Constants (Literals)
  W: "W",                         // w (True Boolean)
  L: "L",                         // l (False Boolean)
  GHOSTED: "GHOSTED",             // ghosted (Null/None)
  
  // Dynamic Literals
  NUMBER: "NUMBER",               // Numerical constants (e.g. 10, 4.5)
  STRING: "STRING",               // String values (e.g. "maggi")
  IDENTIFIER: "IDENTIFIER",       // Variable/Function names (e.g. attendance)
  
  // Mathematical Operators
  PLUS: "PLUS",                   // +
  MINUS: "MINUS",                 // -
  MUL: "MUL",                     // *
  DIV: "DIV",                     // /
  MOD: "MOD",                     // %
  ASSIGN: "ASSIGN",               // =
  
  // Binary Comparators
  EQ: "EQ",                       // ==
  NEQ: "NEQ",                     // !=
  LT: "LT",                       // <
  GT: "GT",                       // >
  LTE: "LTE",                     // <=
  GTE: "GTE",                     // >=
  
  // Logical Connections
  AND: "AND",                     // &&
  OR: "OR",                       // ||
  NOT: "NOT",                     // !
  
  // Block Delimiters & Separators
  LPAREN: "LPAREN",               // (
  RPAREN: "RPAREN",               // )
  LBRACE: "LBRACE",               // {
  RBRACE: "RBRACE",               // }
  COMMA: "COMMA",                 // ,
  SEMICOLON: "SEMICOLON",         // ;
  
  EOF: "EOF"                      // End of input file
};

// 2. Slang Word to Reserved Token Mappings
const KEYWORDS = {
  "flex": TokenType.FLEX,
  "vibe_check": TokenType.VIBE_CHECK,
  "leak_hua": TokenType.LEAK_HUA,
  "fir_bhi": TokenType.FIR_BHI,
  "no_cap": TokenType.NO_CAP,
  "grind_mode": TokenType.GRIND_MODE,
  "rage_quit": TokenType.RAGE_QUIT,
  "respawn": TokenType.RESPAWN,
  "squad_up": TokenType.SQUAD_UP,
  "drop_it": TokenType.DROP_IT,
  "gimme_deets": TokenType.GIMME_DEETS,
  "w": TokenType.W,
  "l": TokenType.L,
  "ghosted": TokenType.GHOSTED
};

// 3. Sarcastic/Meme Error Console templates
const MEME_ERRORS = {
  MISSING_SEMICOLON: "Dude, this line is missing a semicolon (;)! Semicolons keep the code alive, don't be a n00b!",
  UNCLOSED_STRING: "Unclosed string! Who's gonna close this double quote? Your roommate?",
  UNCLOSED_BLOCK: "Unclosed block! Did you forget a closing curly brace '}' somewhere or did you rage quit early?",
  INVALID_CHAR: "Invalid character '%s' detected. Clear your code inputs, don't act like an uncompiled bot!",
  ZERO_DIVISION: "Cannot divide by zero! That's illegal even in college canteens.",
  UNDEFINED_VAR: "Variable '%s' is not defined in scope. Did you forget to flex it first?",
  NON_CALLABLE: "Target '%s' is not a squad (function) that can be called! Stop spamming calls."
};

module.exports = { TokenType, KEYWORDS, MEME_ERRORS };
