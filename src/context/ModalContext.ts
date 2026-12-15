import { createContext, type ReactNode } from "react";

interface iModalContext {
  showModal: (compoent: ReactNode) => void;
  hideModal: () => void;
};

export const ModalContext = createContext<iModalContext | null>(null);