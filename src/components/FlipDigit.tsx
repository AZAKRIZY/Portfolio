import { useState } from "react";

/**
 * One split-flap tile. When `digit` changes, the upper flap (old digit) folds down
 * and the lower flap (new digit) settles into place, like a departure board.
 */
const FlipDigit = ({ digit }: { digit: string }) => {
  const [shown, setShown] = useState(digit);
  const isFlipping = shown !== digit;

  return (
    <span className="flap-tile" aria-hidden="true">
      <span className="flap-half flap-upper">
        <span className="flap-digit">{digit}</span>
      </span>
      <span className="flap-half flap-lower">
        <span className="flap-digit">{shown}</span>
      </span>
      {isFlipping && (
        <>
          <span key={`fold-${digit}`} className="flap-half flap-upper flap-fold">
            <span className="flap-digit">{shown}</span>
          </span>
          <span
            key={`settle-${digit}`}
            className="flap-half flap-lower flap-settle"
            onAnimationEnd={() => setShown(digit)}
          >
            <span className="flap-digit">{digit}</span>
          </span>
        </>
      )}
    </span>
  );
};

export default FlipDigit;
