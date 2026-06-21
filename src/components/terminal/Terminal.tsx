"use client";

import { useEffect, useRef, useState, KeyboardEvent } from "react";
import { commandList, runCommand, TerminalLine } from "./commands";
import { bootSequence } from "@/data/profile";

type HistoryEntry = {
  command: string;
  output: TerminalLine[];
};

const lineColor: Record<TerminalLine["type"], string> = {
  text: "text-text",
  success: "text-signal",
  error: "text-danger",
  muted: "text-text-faint",
  link: "text-copper-bright",
};

export function Terminal() {
  const [booted, setBooted] = useState(false);
  const [bootLines, setBootLines] = useState<string[]>([]);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [input, setInput] = useState("");
  const [cmdIndex, setCmdIndex] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const pastCommands = useRef<string[]>([]);

  // Boot sequence animation
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < bootSequence.length) {
        setBootLines((prev) => [...prev, bootSequence[i]]);
        i++;
      } else {
        clearInterval(timer);
        setTimeout(() => setBooted(true), 250);
      }
    }, 220);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, bootLines]);

  function focusInput() {
    inputRef.current?.focus();
  }

  function submit() {
    const trimmed = input;
    if (trimmed.trim() === "") return;

    setShowHint(false);
    pastCommands.current.push(trimmed);
    setCmdIndex(null);

    if (trimmed.trim().toLowerCase() === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const output = runCommand(trimmed);
    setHistory((prev) => [...prev, { command: trimmed, output }]);
    setInput("");
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      submit();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const cmds = pastCommands.current;
      if (cmds.length === 0) return;
      const nextIndex = cmdIndex === null ? cmds.length - 1 : Math.max(0, cmdIndex - 1);
      setCmdIndex(nextIndex);
      setInput(cmds[nextIndex]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const cmds = pastCommands.current;
      if (cmdIndex === null) return;
      const nextIndex = cmdIndex + 1;
      if (nextIndex >= cmds.length) {
        setCmdIndex(null);
        setInput("");
      } else {
        setCmdIndex(nextIndex);
        setInput(cmds[nextIndex]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const match = commandList.find((c) => c.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    }
  }

  return (
    <div
      onClick={focusInput}
      className="relative w-full cursor-text border border-line-bright bg-panel/80 backdrop-blur-md"
    >
      {/* Title bar */}
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-copper/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-signal-dim/70" />
        </div>
        <span className="font-mono text-[11px] tracking-wider text-text-faint">
          pratham@portfolio:~
        </span>
        <span className="w-12" />
      </div>

      {/* Body */}
      <div
        ref={scrollRef}
        className="h-[340px] overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed md:h-[380px] md:text-sm"
      >
        {bootLines.map((l, idx) => (
          <div key={idx} className="text-text-dim">
            <span className="text-signal-dim">›</span> {l}
          </div>
        ))}

        {booted && (
          <>
            <div className="mt-3 text-text-faint">
              type{" "}
              <button
                className="text-signal underline-offset-2 hover:underline"
                onClick={(e) => {
                  e.stopPropagation();
                  setInput("help");
                  focusInput();
                }}
              >
                help
              </button>{" "}
              to see available commands, or just start typing.
            </div>

            {history.map((entry, idx) => (
              <div key={idx} className="mt-3">
                <div className="flex gap-2 text-text">
                  <span className="text-signal">$</span>
                  <span>{entry.command}</span>
                </div>
                {entry.output.map((o, oidx) =>
                  o.type === "link" ? (
                    <div key={oidx} className={`pl-4 ${lineColor[o.type]}`}>
                      {o.content}
                    </div>
                  ) : (
                    <div key={oidx} className={`pl-4 ${lineColor[o.type]}`}>
                      {o.content}
                    </div>
                  )
                )}
              </div>
            ))}

            {/* Input row */}
            <div className="mt-3 flex items-center gap-2">
              <span className="text-signal">$</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                autoFocus
                spellCheck={false}
                autoComplete="off"
                aria-label="Terminal command input"
                className="flex-1 bg-transparent text-text caret-signal outline-none placeholder:text-text-faint"
                placeholder={showHint ? "try: whoami" : ""}
              />
              <span className="h-4 w-2 animate-pulse bg-signal" aria-hidden />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
