/* A MacBook-style layout. Each key is [legend, width in key units]; rows stretch to the same width. */
type Key = [legend: string, units?: number];

const FUNCTION_ROW: Key[] = [
  ["esc", 1.5],
  ...Array.from({ length: 12 }, (_, i): Key => [`F${i + 1}`]),
  ["", 1],
];

const KEY_ROWS: Key[][] = [
  [["`"], ["1"], ["2"], ["3"], ["4"], ["5"], ["6"], ["7"], ["8"], ["9"], ["0"], ["-"], ["="], ["delete", 1.5]],
  [["tab", 1.5], ["Q"], ["W"], ["E"], ["R"], ["T"], ["Y"], ["U"], ["I"], ["O"], ["P"], ["["], ["]"], ["\\"]],
  [["caps", 1.8], ["A"], ["S"], ["D"], ["F"], ["G"], ["H"], ["J"], ["K"], ["L"], [";"], ["'"], ["return", 1.8]],
  [["shift", 2.3], ["Z"], ["X"], ["C"], ["V"], ["B"], ["N"], ["M"], [","], ["."], ["/"], ["shift", 2.3]],
];

const BOTTOM_ROW: Key[] = [
  ["fn"],
  ["ctrl"],
  ["opt"],
  ["cmd", 1.3],
  ["", 5.4],
  ["cmd", 1.3],
  ["opt"],
  ["←"],
];

const KeyCap = ({ legend, units = 1 }: { legend: string; units?: number }) => (
  <span className="kb-key" style={{ flexGrow: units }}>
    {legend}
  </span>
);

const Row = ({ keys, className = "" }: { keys: Key[]; className?: string }) => (
  <span className={`kb-row ${className}`}>
    {keys.map(([legend, units], index) => (
      <KeyCap key={index} legend={legend} units={units} />
    ))}
  </span>
);

/** Backlit keyboard and trackpad, drawn on the laptop's base. */
const Keyboard = () => (
  <>
    <span className="laptop-keyboard">
      <Row keys={FUNCTION_ROW} className="kb-row-short" />
      {KEY_ROWS.map((keys, index) => (
        <Row key={index} keys={keys} />
      ))}
      <span className="kb-row">
        {BOTTOM_ROW.map(([legend, units], index) => (
          <KeyCap key={index} legend={legend} units={units} />
        ))}
        <span className="kb-arrows">
          <span className="kb-key">↑</span>
          <span className="kb-key">↓</span>
        </span>
        <KeyCap legend="→" />
      </span>
    </span>
    <span className="laptop-trackpad" />
  </>
);

export default Keyboard;
