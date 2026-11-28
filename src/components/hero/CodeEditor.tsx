import { useLayoutEffect, useRef } from "react";
import { HERO_CODE } from "../../constants";
import { useTypewriter } from "../../hooks/useTypewriter";

type TokenKind = "comment" | "string" | "keyword" | "type" | "fn" | "prop" | "plain";
type Token = { kind: TokenKind; text: string };

/* Just enough highlighting for the snippet: one pass, first matching group wins. */
const TOKEN_PATTERN =
  /(?<comment>\/\/.*)|(?<string>"[^"]*"?)|(?<keyword>\b(?:import|from|const|new|await|export)\b)|(?<type>\b[A-Z]\w*)|(?<fn>\b\w+(?=\())|(?<prop>\b\w+(?=:))|(?<plain>[\s\S])/g;

const tokenize = (line: string): Token[] =>
  [...line.matchAll(TOKEN_PATTERN)].reduce<Token[]>((tokens, match) => {
    const [kind, text] = Object.entries(match.groups!).find(([, value]) => value !== undefined)!;
    const last = tokens[tokens.length - 1];
    if (kind === "plain" && last?.kind === "plain") last.text += text;
    else tokens.push({ kind: kind as TokenKind, text });
    return tokens;
  }, []);

/** The first `count` characters of a highlighted line. */
const sliceTokens = (tokens: Token[], count: number) => {
  const visible: Token[] = [];
  for (const token of tokens) {
    if (count <= 0) break;
    visible.push({ ...token, text: token.text.slice(0, count) });
    count -= token.text.length;
  }
  return visible;
};

const LINES = HERO_CODE.split("\n");
const HIGHLIGHTED_LINES = LINES.map(tokenize);
const LINE_STARTS = LINES.map((_, line) =>
  LINES.slice(0, line).reduce((offset, text) => offset + text.length + 1, 0)
);

const CodeEditor = () => {
  const typed = useTypewriter(HERO_CODE);
  const codeRef = useRef<HTMLDivElement>(null);

  const typedText = HERO_CODE.slice(0, typed);
  const caretLine = typedText.split("\n").length - 1;
  const caretColumn = typedText.length - typedText.lastIndexOf("\n");

  // Scroll like an editor: keep the line being typed in view.
  useLayoutEffect(() => {
    const code = codeRef.current;
    const line = code?.querySelector<HTMLElement>(".is-active");
    if (!code || !line) return;
    const lineBottom = line.offsetTop + line.offsetHeight;
    if (line.offsetTop < code.scrollTop) code.scrollTop = line.offsetTop;
    else if (lineBottom > code.scrollTop + code.clientHeight) code.scrollTop = lineBottom - code.clientHeight;
  }, [caretLine]);

  return (
    <div className="code-editor">
      <div className="editor-titlebar">
        <span className="editor-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="editor-tab is-active">luca.ts</span>
        <span className="editor-tab">mmsduck.go</span>
      </div>

      <div ref={codeRef} className="editor-code">
        {HIGHLIGHTED_LINES.slice(0, caretLine + 1).map((tokens, line) => {
          const isCaretLine = line === caretLine;
          return (
            <div key={line} className={`editor-line ${isCaretLine ? "is-active" : ""}`}>
              <span className="editor-gutter">{line + 1}</span>
              <span className="editor-text">
                {sliceTokens(tokens, typed - LINE_STARTS[line]).map((token, index) => (
                  <span key={index} className={`tok-${token.kind}`}>
                    {token.text}
                  </span>
                ))}
                {isCaretLine && <span className="editor-caret" />}
              </span>
            </div>
          );
        })}
      </div>

      <div className="editor-status">
        <span>main</span>
        <span>
          Ln {caretLine + 1}, Col {caretColumn}
        </span>
        <span>TypeScript</span>
      </div>
    </div>
  );
};

export default CodeEditor;
