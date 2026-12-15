import { IoLocationOutline } from "react-icons/io5";
import type { iSiteSelectorProps } from "../types";

const SiteSelector = (props: iSiteSelectorProps) => {
  const { sites, selectedSiteId, onSiteChange } = props;

  return (
    <div className="flex items-center gap-1.5 border border-border rounded-lg px-2 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm w-fit">
      <IoLocationOutline className="w-4 h-4 shrink-0" />
      <select
        value={selectedSiteId}
        onChange={(e) => onSiteChange(e.target.value)}
        className="bg-transparent focus:outline-none cursor-pointer truncate max-w-30"
      >
        {sites.map((site) => (
          <option key={site.siteId} value={site.siteId}>
            {site.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SiteSelector;
