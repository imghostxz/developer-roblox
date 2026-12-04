// Lightweight highlighter using VS Code "Dark+" token colours (Luau and SQL).
const LUAU_KW = new Set(["local", "function", "return", "end", "if", "then", "else", "elseif", "for", "in", "do", "while", "not", "and", "or", "nil", "true", "false", "export", "type", "typeof", "continue"]);
const SQL_KW = new Set(["CREATE", "TABLE", "PRIMARY", "KEY", "NOT", "NULL", "DEFAULT", "REFERENCES", "UNIQUE", "CHECK", "INDEX", "ON", "INTEGER", "BIGINT", "TEXT", "TIMESTAMP", "CURRENT_TIMESTAMP", "SELECT", "FROM", "WHERE", "INSERT", "INTO", "VALUES"]);
const CONTROL = new Set(["return", "end", "if", "then", "else", "elseif", "for", "in", "do", "while", "continue"]);
const LUAU_TYPES = new Set(["number", "string", "boolean", "Player", "Instance", "any"]);

export function highlight(src: string, lang: "luau" | "sql" = "luau") {
  const out: React.ReactNode[] = [];
  const re = /(--.*$)|("[^"\n]*"?|'[^'\n]*'?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)(?=\s*\()|(\b[A-Za-z_]\w*\b)|([=<>~+\-*/:.]+)/gm;
  let last = 0;
  let k = 0;
  for (const m of src.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > last) out.push(src.slice(last, i));
    const [t, comment, str, num, call, word, op] = m;
    let cls = "";
    if (comment) cls = "c-com";
    else if (str) cls = "c-str";
    else if (num) cls = "c-num";
    else if (lang === "sql" && (call || word) && SQL_KW.has((call || word).toUpperCase())) cls = "c-kw";
    else if (call) cls = LUAU_KW.has(call) ? "c-kw" : "c-fn";
    else if (word) {
      if (lang === "luau" && LUAU_KW.has(word)) cls = CONTROL.has(word) ? "c-ctl" : "c-kw";
      else if (LUAU_TYPES.has(word) || /^[A-Z]/.test(word)) cls = "c-type";
      else cls = "c-var";
    } else if (op) cls = "c-op";
    out.push(cls ? <span key={k++} className={cls}>{t}</span> : t);
    last = i + t.length;
  }
  out.push(src.slice(last));
  return out;
}
