"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { MotionConfig } from "framer-motion";

type Mode = "recruiter" | "developer";

interface ModeContextType {
  mode: Mode;
  setMode: (mode: Mode) => void;
  toggleMode: () => void;
  terminalOpen: boolean;
  setTerminalOpen: (open: boolean) => void;
}

const ModeContext = createContext<ModeContextType | undefined>(undefined);

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>("recruiter");
  const [terminalOpen, setTerminalOpen] = useState(false);

  const toggleMode = () => {
    setMode((prev) => (prev === "recruiter" ? "developer" : "recruiter"));
  };

  return (
    <MotionConfig reducedMotion="user">
      <ModeContext.Provider value={{ mode, setMode, toggleMode, terminalOpen, setTerminalOpen }}>
        {children}
      </ModeContext.Provider>
    </MotionConfig>
  );
}

export function useMode() {
  const context = useContext(ModeContext);
  if (context === undefined) {
    throw new Error("useMode must be used within a ModeProvider");
  }
  return context;
}
