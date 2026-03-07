import { useState, useEffect, useRef } from "react";
import { CROSSWORD_DATA, CELL_NUMBERS } from "../data/crossword";

const CELL_SIZE = 32;

export const CrosswordGrid: React.FC<{ onFilled: (status: boolean) => void }> = ({ onFilled }) => {

  const minCol = Math.min(...CROSSWORD_DATA.map(c => c.c));
  const minRow = Math.min(...CROSSWORD_DATA.map(c => c.r));

  const uniqueMap = new Map<string, { r: number; c: number }>();

  CROSSWORD_DATA.forEach(cell => {
    const r = cell.r - minRow;
    const c = cell.c - minCol;
    const key = `${r}-${c}`;
    if (!uniqueMap.has(key)) {
      uniqueMap.set(key, { r, c });
    }
  });

  const normalizedData = Array.from(uniqueMap.values());

  const maxCol = Math.max(...normalizedData.map(c => c.c));
  const maxRow = Math.max(...normalizedData.map(c => c.r));

  const totalWidth = (maxCol + 1) * CELL_SIZE;
  const totalHeight = (maxRow + 1) * CELL_SIZE;

  const [grid, setGrid] = useState(
    normalizedData.map(cell => ({
      r: cell.r,
      c: cell.c,
      letter: ""
    }))
  );

  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const moveFocus = (r: number, c: number) => {
    const key = `${r}-${c}`;
    const next = inputRefs.current[key];
    if (next) next.focus();
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    r: number,
    c: number
  ) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      moveFocus(r, c + 1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      moveFocus(r, c - 1);
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      moveFocus(r - 1, c);
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      moveFocus(r + 1, c);
    }
  };

  const handleChange = (r: number, c: number, value: string) => {
    const upper = value.toUpperCase().slice(-1);

    setGrid(prev =>
      prev.map(cell =>
        cell.r === r && cell.c === c
          ? { ...cell, letter: upper }
          : cell
      )
    );
  };

  useEffect(() => {
    const totalCells = normalizedData.length;
    const filledCount = grid.filter(cell => cell.letter !== "").length;

    onFilled(filledCount === totalCells);
  }, [grid, normalizedData, onFilled]);

  return (
    <div className="w-full flex justify-center mb-20">
      <div
        style={{
          width: totalWidth,
          height: totalHeight,
          position: "relative",
        }}
      >
        {normalizedData.map((cell, index) => {

          const userCell = grid.find(
            g => g.r === cell.r && g.c === cell.c
          );

          const key = `${cell.r}-${cell.c}`;

          const originalR = cell.r + minRow;
          const originalC = cell.c + minCol;

          const originalKey = `${originalR}-${originalC}`;
          const number = CELL_NUMBERS[originalKey];

          const menurun3length =  "NTnatanwlee".length;
          // 🔵 3 MENURUN (c === 6, r dari 1 s/d 1+5)
          const isMenurun3 =
            originalC === 6 &&
            originalR >= 0 &&
            originalR < 1 + menurun3length;

          return (
            <div
              key={index}
              style={{
                position: "absolute",
                top: cell.r * CELL_SIZE,
                left: cell.c * CELL_SIZE,
                width: CELL_SIZE,
                height: CELL_SIZE,
              }}
              className="relative"
            >

              {number && (
                <span className="absolute text-[10px] top-[0px] left-[3px] font-semibold text-gray-700">
                  {number}
                </span>
              )}

              <input
                ref={el => (inputRefs.current[key] = el)}
                value={userCell?.letter || ""}
                onChange={e => handleChange(cell.r, cell.c, e.target.value)}
                onKeyDown={e => handleKeyDown(e, cell.r, cell.c)}
                maxLength={1}
                className={`
                  w-full h-full
                  text-center font-bold text-xs
                  ${isMenurun3 ? "bg-sky-100" : "bg-[#e5e5e5]"}
                  text-black
                  border border-gray-500
                  focus:outline-none
                `}
              />

            </div>
          );
        })}
      </div>
    </div>
  );
};