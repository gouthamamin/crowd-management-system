interface iOverviewProps {
  siteId: string;
};

const Overview = (props: iOverviewProps) => {
  const { siteId } = props;
  return (
    <div>
      <h1>Overview</h1>
    </div>
  );
};

export default Overview;