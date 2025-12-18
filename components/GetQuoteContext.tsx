"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { GetQuoteForm } from "./GetQuoteForm";

interface GetQuoteContextType {
  openForm: () => void;
  closeForm: () => void;
  isOpen: boolean;
}

const GetQuoteContext = createContext<GetQuoteContextType | undefined>(undefined);

export function GetQuoteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openForm = () => setIsOpen(true);
  const closeForm = () => setIsOpen(false);

  return (
    <GetQuoteContext.Provider value={{ openForm, closeForm, isOpen }}>
      {children}
      <GetQuoteForm isOpen={isOpen} onClose={closeForm} />
    </GetQuoteContext.Provider>
  );
}

export function useGetQuote() {
  const context = useContext(GetQuoteContext);
  if (context === undefined) {
    throw new Error("useGetQuote must be used within a GetQuoteProvider");
  }
  return context;
}


