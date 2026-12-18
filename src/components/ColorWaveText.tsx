import { useState } from "react";
import { Theme } from "../types";
import { getRandomPaletteColor } from "../utils/coolors";

interface ColorWaveTextProps {
  text: string;
  theme: Theme;
  as?: "h1" | "p";
  className?: string;
}

export function ColorWaveText({
  text,
  theme,
  as = "h1",
  className = "color-wave",
}: ColorWaveTextProps) {
  const [activeColors, setActiveColors] = useState<Record<number, string>>({});

  const handleEnter = (index: number) => {
    setActiveColors((prev) => ({
      ...prev,
      [index]: getRandomPaletteColor(theme),
    }));
  };

  const handleLeave = (index: number) => {
    setTimeout(() => {
      setActiveColors((prev) => {
        const next = { ...prev };
        delete next[index];
        return next;
      });
    }, 450);
  };

  const Tag = as;

  return (
    <Tag className={className}>
      {text.split(" ").map((word, wIdx) => (
        <span
          key={wIdx}
          style={{
            display: "inline-block",
            whiteSpace: "nowrap",
            marginRight: "0.28em",
          }}
        >
          {word.split("").map((char, cIdx) => {
            const key = wIdx * 100 + cIdx;
            return (
              <span
                key={key}
                onMouseEnter={() => handleEnter(key)}
                onMouseLeave={() => handleLeave(key)}
                style={{
                  display: "inline-block",
                  transition: "color 0.15s ease, transform 0.15s ease",
                  color: activeColors[key] ?? "",
                  transform: activeColors[key]
                    ? "translateY(-2px)"
                    : "translateY(0)",
                  cursor: "default",
                }}
              >
                {char}
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}