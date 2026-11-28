import { useEffect, useState } from "react";

const TIME_ZONE = "Indian/Antananarivo";
const REFRESH_MS = 15_000;

const formatTime = () =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: TIME_ZONE }).format(new Date());

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

/** Current time in Madagascar, so visitors know when a reply is likely. */
const LocalTime = ({ className = "" }: { className?: string }) => {
  const [time, setTime] = useState(formatTime);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(formatTime()), REFRESH_MS);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <p className={className} aria-label={`Local time in Madagascar: ${time}`}>
      <ClockIcon />
      <span>Madagascar</span>
      <time>{time}</time>
    </p>
  );
};

export default LocalTime;
