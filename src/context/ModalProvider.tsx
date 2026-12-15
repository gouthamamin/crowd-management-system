import { useState, type ReactNode } from "react";
import { ModalContext } from "./ModalContext";

const ModalProvider = ({ children }: { children: ReactNode }) => {
  const [modalComponent, setModalComponent] = useState<ReactNode | null>(null);

  const showModal = (component: ReactNode) => {
    setModalComponent(component);
  };

  const hideModal = () => {
    setModalComponent(null)
  };

  return (
    <ModalContext.Provider value={{ showModal, hideModal }}>
      {children}
      {modalComponent && (
        <div className="fixed inset-0 bg-black/30">
          {modalComponent}
        </div>
      )}
    </ModalContext.Provider>
  );
};

export default ModalProvider;