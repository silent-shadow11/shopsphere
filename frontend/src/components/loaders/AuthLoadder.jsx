const AuthLoader = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAFAF9]">
      
      {/* Brand */}
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-[#064E3B]">
        ShopSphere
      </h1>

      {/* Spinner */}
      <div
        role="status"
        aria-label="Loading"
        className="h-12 w-12 animate-spin rounded-full border-4 border-[#D1FAE5] border-t-[#064E3B]"
      />

      {/* Loading Text */}
      <p className="mt-5 animate-pulse text-sm font-medium text-[#78716C]">
        Verifying your session...
      </p>

    </div>
  );
};

export default AuthLoader;