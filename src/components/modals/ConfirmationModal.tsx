import type { iConfirmationModalProps } from "../../types";

const ConfirmationModal = (props: iConfirmationModalProps) => {
  const { title = "Confirm", description, confirmText = "Yes", cancelText = "No", submitCallback, closeCallback, } = props;

  return (
    <div className="w-[90vw] max-w-150 flex flex-col bg-surface rounded border border-border shadow-lg overflow-hidden">
      {title && (
        <h3 className="font-bold border-b border-border p-4 text-lg text-text">{title}</h3>
      )}

      {/* message description */}
      <div className="p-6 text-sm text-text">
        {description}
      </div>

      {/* action buttons */}
      <div className="flex gap-2 justify-end items-center px-6 py-3">
        <button type="button" className="btn-primary" onClick={submitCallback}>{confirmText}</button>
        <button type="button" className="btn-secondary" onClick={closeCallback}>{cancelText}</button>
      </div>
    </div>
  );
};

export default ConfirmationModal;