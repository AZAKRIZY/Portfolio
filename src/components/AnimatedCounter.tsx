import CountUp from "react-countup";
import { STATS } from "../constants";

const AnimatedCounter = () => (
  <div id="counter" className="padding-x-lg xl:mt-0 mt-32">
    <div className="mx-auto grid-2-cols">
      {STATS.map(({ value, label }) => (
        <div key={label} className="bg-zinc-900 rounded-lg p-10 flex flex-col">
          <div className="counter-number text-white text-5xl font-bold mb-2">
            <CountUp start={0} end={value} />
          </div>
          <div className="text-white-50 text-lg">{label}</div>
        </div>
      ))}
    </div>
  </div>
);

export default AnimatedCounter;
