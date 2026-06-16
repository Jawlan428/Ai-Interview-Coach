import { useState, useEffect, useRef, useCallback } from "react";

export const useCountdown = (seconds: number, onExpire?: () => void) => {
  const [timeLeft, setTimeLeft] = useState(seconds);
  const [running, setRunning] = useState(false);
  const [version, setVersion] = useState(0); // increments on restart to force effect re-run
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(id);
          setRunning(false);
          onExpireRef.current?.();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, version]);

  const start = useCallback(() => setRunning(true), []);

  const pause = useCallback(() => setRunning(false), []);

  const reset = useCallback((newSeconds?: number) => {
    setRunning(false);
    setTimeLeft(newSeconds ?? seconds);
  }, [seconds]);

  const restart = useCallback((newSeconds?: number) => {
    setTimeLeft(newSeconds ?? seconds);
    setRunning(true);
    setVersion((v) => v + 1);
  }, [seconds]);

  const formatted = `${String(Math.floor(timeLeft / 60)).padStart(2, "0")}:${String(timeLeft % 60).padStart(2, "0")}`;

  return { timeLeft, running, formatted, start, pause, reset, restart };
};
