import { ABILITIES } from "../constants";

const FeatureCards = () => (
  <div id="skills" className="w-full padding-x-lg">
    <div className="page-container grid-3-cols">
      {ABILITIES.map(({ icon, title, description }) => (
        <div key={title} className="card-border rounded-xl p-6 flex flex-col gap-3">
          <div className="size-10 flex items-center justify-center">
            <img src={icon} alt="" />
          </div>
          <div>
            <h3 className="text-white text-lg md:text-xl font-semibold mb-1">{title}</h3>
            <p className="text-white-50 text-sm md:text-base leading-relaxed">{description}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default FeatureCards;
