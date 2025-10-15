import { FC } from "react";

import "../App.css";

interface IdleTimerDisplayProps {
  countdown: number;
}

export const IdleTimerDisplay: FC<IdleTimerDisplayProps> = ({ countdown }) => {
  const level = countdown <= 3 ? "danger" : countdown <= 6 ? "warning" : "";

  return (
    <div className={`idle-timer ${level}`}>Idle countdown: {countdown}s</div>
  );
};
