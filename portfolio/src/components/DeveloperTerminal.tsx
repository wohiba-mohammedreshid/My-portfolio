import { useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { FiTerminal } from "react-icons/fi";

type TerminalLine = {
  id: number;
  type: "command" | "output" | "error";
  text: string;
};

const commands: Record<string, string> = {
  help: `Available commands:
  help       Show available commands
  about      Learn about Wohiba
  skills     View technical skills
  projects   Explore projects
  education  View education
  contact    Get contact information
  github     Open GitHub profile
  clear      Clear terminal`,
  about:
    "Wohiba Mohammedreshid is a Software Engineering student and Full-Stack Developer based in Ethiopia.",
  skills:
    "React, JavaScript, TypeScript, Node.js, Express, HTML, CSS, Git, GitHub",
  projects:
    "01. E-Commerce Platform\n02. Employee Management System\n03. Student Management System (In Development)",
  education: "BSc Software Engineering | Haramaya University",
  contact: "Email: abihowhadri@gmail.com",
  github: "Opening GitHub profile in a new tab.",
};

function DeveloperTerminal() {
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 0,
      type: "output",
      text: "Welcome to Wohiba Terminal v1.0\nType 'help' to get started.",
    },
  ]);
  const [input, setInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const nextId = useRef(1);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    outputRef.current?.scrollTo({
      top: outputRef.current.scrollHeight,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }, [lines]);

  const executeCommand = (rawCommand: string) => {
    const command = rawCommand.trim().toLowerCase();
    if (!command) return;

    if (command === "clear") {
      setLines([]);
      return;
    }

    const nextLines: TerminalLine[] = [
      {
        id: nextId.current++,
        type: "command",
        text: `visitor@wohiba:~$ ${rawCommand}`,
      },
    ];

    if (Object.prototype.hasOwnProperty.call(commands, command)) {
      nextLines.push({
        id: nextId.current++,
        type: "output",
        text: commands[command],
      });

      if (command === "github") {
        window.open(
          "https://github.com/wohiba-mohammedreshid",
          "_blank",
          "noopener,noreferrer",
        );
      }
    } else {
      nextLines.push({
        id: nextId.current++,
        type: "error",
        text: `Command not found: ${command}\nType 'help' for available commands.`,
      });
    }

    setLines((previous) => [...previous, ...nextLines].slice(-100));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!input.trim()) return;

    executeCommand(input);
    setCommandHistory((previous) => [...previous, input].slice(-50));
    setHistoryIndex(-1);
    setInput("");
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      const nextIndex = Math.min(historyIndex + 1, commandHistory.length - 1);
      if (nextIndex >= 0) {
        setHistoryIndex(nextIndex);
        setInput(commandHistory[commandHistory.length - 1 - nextIndex]);
      }
      return;
    }

    if (event.key === "ArrowDown" && historyIndex >= 0) {
      event.preventDefault();
      const nextIndex = historyIndex - 1;
      setHistoryIndex(nextIndex);
      setInput(
        nextIndex < 0
          ? ""
          : commandHistory[commandHistory.length - 1 - nextIndex],
      );
    }
  };

  return (
    <div className="developer-terminal">
      <div className="terminal-titlebar">
        <div className="terminal-window-controls" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="terminal-title">
          <FiTerminal aria-hidden="true" />
          wohiba@portfolio
        </div>
        <span className="terminal-shell-label">interactive</span>
      </div>

      <div
        ref={outputRef}
        className="terminal-output"
        role="log"
        aria-label="Terminal output"
        aria-live="polite"
        onClick={() => inputRef.current?.focus()}
      >
        {lines.map((line) => (
          <pre className={`terminal-line terminal-line--${line.type}`} key={line.id}>
            {line.text}
          </pre>
        ))}
        <div aria-hidden="true" />
      </div>

      <form className="terminal-form" onSubmit={handleSubmit}>
        <label className="terminal-prompt" htmlFor="terminal-input">
          visitor@wohiba:~$
        </label>
        <input
          ref={inputRef}
          id="terminal-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a command..."
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          maxLength={100}
          aria-label="Terminal command"
        />
        <button type="submit" className="terminal-submit">
          Run
        </button>
      </form>
    </div>
  );
}

export default DeveloperTerminal;
