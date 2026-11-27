import { ABILITIES } from "../constants";

const FeatureCards = () => (
  <div id="skills" className="w-full padding-x-lg">
    <div className="mx-auto grid-3-cols">
      {ABILITIES.map(({ icon, title, description }) => (
        <div key={title} className="card-border rounded-xl p-8 flex flex-col gap-4">
          <div className="size-14 flex items-center justify-center rounded-full">
            <img src={icon} alt="" />
          </div>
          <div>
            <h3 className="text-white text-2xl font-semibold mt-2">{title}</h3>
            <p className="text-white-50 text-lg">{description}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default FeatureCards;
