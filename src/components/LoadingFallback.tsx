const LoadingFallback = () => {
  return (
    <div className="w-full h-full flex items-center justify-center bg-background">
      <div
        role="status"
        aria-label="Loading"
        className="w-7 h-7 rounded-full border-2 border-border border-t-primary animate-spin"
      />
    </div>
  );
};

export default LoadingFallback;
