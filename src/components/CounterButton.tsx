import { memo } from "react";

import "../App.css";

interface CounterButtonProps {
  value: number;
  onClick: (value: number) => void;
  disabled: boolean;
}

export const CounterButton = memo<CounterButtonProps>(
  ({ value, onClick, disabled }) => {
    return (
      <button
        className="button"
        onClick={() => onClick(value)}
        disabled={disabled}
        aria-disabled={disabled}
      >
        + {value}
      </button>
    );
  }
);

CounterButton.displayName = "CounterButton";
