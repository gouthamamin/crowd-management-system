
import { IoCloseSharp } from "react-icons/io5";

interface iAlertModalProps {
  submitCallback?: () => void;
  closeCallback?: () => void;
};

const AlertModal = (props: iAlertModalProps) => {
  const { closeCallback } = props;

  return (
    <div className="w-full h-full flex justify-end">
      <div
        className="w-full max-w-sm h-full bg-white p-4 overflow-y-auto shadow-xl md:rounded-l-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center">
          <span className="text-md font-medium">Alerts</span>
          <IoCloseSharp className="w-5 h-5 text-error cursor-pointer" onClick={closeCallback} />
        </div>
      </div>
    </div>
  );
};

export default AlertModal