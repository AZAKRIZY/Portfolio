type TitleHeaderProps = {
  title: string;
  sub: string;
};

const TitleHeader = ({ title, sub }: TitleHeaderProps) => (
  <div className="flex flex-col items-center gap-4">
    <div className="hero-badge">
      <p>{sub}</p>
    </div>
    <h2 className="font-semibold md:text-4xl text-2xl text-center">{title}</h2>
  </div>
);

export default TitleHeader;
