import { useState, useRef, useEffect, FC, useCallback } from "react";
import { ButtonList } from "./ButtonList";
import { IdleTimerDisplay } from "./IdleTimerDisplay";

import {
  BUTTONS,
  DECREASE_RATE,
  DISABLE_MULTIPLIER,
  IDLE_DELAY,
} from "../constants";

import "../App.css";

export const Counter: FC = () => {
  const [count, setCount] = useState<number>(0);
  const [idleCountdown, setIdleCountdown] = useState<number>(IDLE_DELAY / 1000);
  const [disabledMap, setDisabledMap] = useState<Record<number, boolean>>({});

  const idleTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const decreaseTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const disableTimers = useRef<Map<number, ReturnType<typeof setTimeout>>>(
    new Map()
  );

  const clearTimers = useCallback(() => {
    if (idleTimer.current) clearInterval(idleTimer.current);
    if (decreaseTimer.current) clearInterval(decreaseTimer.current);
  }, []);

  const startDecreasing = useCallback((): void => {
    if (decreaseTimer.current) clearInterval(decreaseTimer.current);
    decreaseTimer.current = setInterval(() => {
      setCount((prev) => {
        if (prev <= 1) {
          clearTimers();
          return 0;
        }
        return prev - 1;
      });
    }, DECREASE_RATE);
  }, [clearTimers]);

  const startIdleCountdown = useCallback((): void => {
    if (idleTimer.current) clearInterval(idleTimer.current);
    setIdleCountdown(IDLE_DELAY / 1000);
    idleTimer.current = setInterval(() => {
      setIdleCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(idleTimer.current!);
          startDecreasing();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [startDecreasing]);

  const handleClick = useCallback(
    (value: number): void => {
      const existingTimer = disableTimers.current.get(value);
      if (existingTimer) clearTimeout(existingTimer);

      setDisabledMap((prev) => ({ ...prev, [value]: true }));

      const timer = setTimeout(() => {
        setDisabledMap((prev) => ({ ...prev, [value]: false }));
        disableTimers.current.delete(value);
      }, DISABLE_MULTIPLIER * value);

      disableTimers.current.set(value, timer);

      clearTimers();
      setCount((prev) => prev + value);
      startIdleCountdown();
    },
    [clearTimers, startIdleCountdown]
  );

  useEffect(() => {
    startIdleCountdown();

    const timersSnapshot = new Map(disableTimers.current);

    return () => {
      clearTimers();
      timersSnapshot.forEach((t) => clearTimeout(t));
      timersSnapshot.clear();
    };
  }, [startIdleCountdown, clearTimers]);

  return (
    <>
      <div className="title-container">
        <h1 className="title">Counter</h1>
        <div className="count">{count}</div>
      </div>

      <IdleTimerDisplay countdown={idleCountdown} />

      <ButtonList
        buttons={BUTTONS}
        onClick={handleClick}
        disabledMap={disabledMap}
      />
    </>
  );
};
