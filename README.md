# Idle Timer Counter App

## Project Description

This is a small React web application that implements a counter with an **idle timer** and buttons with variable increments. The counter increases when buttons are clicked and starts decreasing automatically if the user is inactive for a period of time.

## Features

1. **Counter**
   - Starts at `0`.
   - Displays the current count prominently.

2. **Buttons**
   - Three buttons with increasing values: `1`, `2`, and `3`.
   - Clicking a button increases the counter by its value.
   - After a click, the button is disabled for `0.5 * value` seconds.  
     Example:
     - Button `1` → disabled for `0.5s`
     - Button `3` → disabled for `1.5s`

3. **Idle Timer**
   - If no button is clicked for `10s`, the counter decreases by `1` per second until it reaches `0`.
   - If a button is clicked during decrease:
     - Counter increases immediately by the button’s value
     - Decrease process stops and idle timer resets

4. **Responsive and Interactive UI**
   - Buttons show hover/active states
   - Disabled buttons are visually distinct
   - Idle timer changes color when nearing timeout

## Technical Details

- Built with **React** and **TypeScript**
- Functional components with hooks (`useState`, `useEffect`, `useCallback`)
- Individual button timers are stored in a `Map` for precise control
- Idle timer and decrease timer managed with `setInterval`
- Fully typed with TypeScript, ensuring strict type safety

## How to Run

```bash
# Install dependencies
npm install

# Run in development mode
npm start

# Build for production
npm run build


## Project Structure
src/
├─ components/
│ ├─ Counter/
│ ├─ ButtonList/
│ ├─ CounterButton/
│ ├─ IdleTimerDisplay/
│ └─ index.ts // exports all components
├─ App.tsx
├─ App.css
└─ index.tsx
