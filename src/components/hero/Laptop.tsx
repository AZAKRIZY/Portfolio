import CodeEditor from "./CodeEditor";
import Keyboard from "./Keyboard";

/**
 * A CSS 3D laptop. Each face is posed on its own (see .laptop in index.css), so they are
 * listed back to front: the floor shadow, the lid's back panel, the screen, then the base's side, top and front.
 */
const Laptop = () => (
  <div className="laptop-stage" aria-hidden="true">
    <div className="laptop">
      <span className="laptop-shadow" />
      <span className="laptop-lid-back" />
      <div className="laptop-lid">
        <div className="laptop-screen">
          <CodeEditor />
        </div>
        <span className="laptop-notch" />
      </div>
      <span className="laptop-base-side" />
      <div className="laptop-base">
        <Keyboard />
      </div>
      <span className="laptop-base-front" />
    </div>
  </div>
);

export default Laptop;
