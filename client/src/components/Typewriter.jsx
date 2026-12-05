import { useEffect, useState } from "react";

/**
 * Types out each character sequentially, then shows a blinking cursor.
 * Wraps children as static fallback when not a string.
 */
const Typewriter = ({
  text,
  speed = 36,
  delay = 400,
  cursor = true,
  className = "",
}) => {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(startTimer);
  }, [delay]);

  useEffect(() => {
    if (!started || !text) return;

    let idx = 0;
    setDisplayed("");
    setDone(false);

    const interval = setInterval(() => {
      idx++;
      setDisplayed(text.slice(0, idx));
      if (idx >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, started]);

  if (!text) return null;

  return (
    <span className={className} aria-label={text}>
      {displayed}
      {(!done || cursor) && (
        <span
          className={`typed-cursor ${done ? "opacity-40" : ""}`}
          aria-hidden="true"
        />
      )}
    </span>
  );
};

export default Typewriter;
