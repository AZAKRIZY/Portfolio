import arrowDown from "../assets/images/arrowd.svg";

type ButtonProps = {
  text: string;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};

const Button = ({
  text,
  className = "",
  type = "button",
  disabled = false,
  onClick,
}: ButtonProps) => (
  <button
    type={type}
    disabled={disabled}
    onClick={onClick}
    className={`cta-wrapper ${className}`}
  >
    <span className="cta-button group">
      <span className="bg-circle" />
      <span className="text">{text}</span>
      <span className="arrow-wrapper">
        <img src={arrowDown} alt="" />
      </span>
    </span>
  </button>
);

export default Button;
