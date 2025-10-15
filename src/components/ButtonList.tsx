import { memo } from "react";
import { CounterButton } from "./CounterButton";

import "../App.css";

interface ButtonListProps {
  buttons: number[];
  onClick: (value: number) => void;
  disabledMap: Record<number, boolean>;
}

export const ButtonList = memo<ButtonListProps>(
  ({ buttons, onClick, disabledMap }) => {
    return (
      <div className="button-list">
        {buttons.map((value, i) => (
          <CounterButton
            key={`${value}-${i}`}
            value={value}
            onClick={onClick}
            disabled={!!disabledMap[value]}
          />
        ))}
      </div>
    );
  }
);

ButtonList.displayName = "ButtonList";
