
import { IoCloseSharp } from "react-icons/io5";
import AlertNotificationCard from "../AlertNotificationCard";
import type { AlertEventPayload } from "../../types";

interface iAlertModalProps {
  data?: AlertEventPayload[];
  submitCallback?: () => void;
  closeCallback?: () => void;
};

const AlertModal = (props: iAlertModalProps) => {
  const { data, closeCallback } = props;

  return (
    <div className="w-full h-full flex justify-end">
      <div
        className="w-full max-w-sm h-full bg-white p-4 shadow-xl md:rounded-l-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center">
          <span className="text-md font-medium">Alerts</span>
          <IoCloseSharp className="w-5 h-5 text-error cursor-pointer" onClick={closeCallback} />
        </div>

        <div className="mt-4 flex-1 min-h-0 flex flex-col gap-2 overflow-y-auto">
          {data && data.length > 0 ? (
            data.map((alert) => (
              <AlertNotificationCard
                key={alert.eventId}
                ts={alert.ts}
                personName={alert.personName}
                direction={alert.direction}
                zoneName={alert.zoneName}
                severity={alert.severity}
              />
            ))
          ) : (
            <p className="text-sm text-text-secondary text-center py-6">No alerts</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AlertModal