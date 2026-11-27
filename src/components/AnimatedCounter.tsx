import CountUp from "react-countup";
import { STATS } from "../constants";

const AnimatedCounter = () => (
  <div id="counter" className="padding-x-lg xl:mt-0 mt-32">
    <div className="page-container grid-2-cols">
      {STATS.map(({ value, label }) => (
        <div key={label} className="bg-surface-raised rounded-xl p-6 md:p-8 flex flex-col">
          <div className="counter-number text-fg text-4xl font-bold mb-1">
            <CountUp start={0} end={value} />
          </div>
          <div className="text-fg-muted text-base">{label}</div>
        </div>
      ))}
    </div>
  </div>
);

export default AnimatedCounter;
