type ButtonProps = {
  text: string;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};

const ArrowDownIcon = () => (
  <svg viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
    <path d="M9.9 3a.9.9 0 0 0-1.8 0h1.8Zm-1.536 13.636a.9.9 0 0 0 1.272 0l5.728-5.727a.9.9 0 1 0-1.273-1.273L9 14.727 3.909 9.636a.9.9 0 0 0-1.273 1.273l5.728 5.727ZM8.1 3v13h1.8V3H8.1Z" />
  </svg>
);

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
        <ArrowDownIcon />
      </span>
    </span>
  </button>
);

export default Button;
