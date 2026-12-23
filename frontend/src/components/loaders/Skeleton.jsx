import React from "react";

const Skeleton = ({ className = "" }) => {
  return (
    <div
      className={`relative overflow-hidden bg-stone-200 ${className}`}
    >
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/70 to-transparent motion-reduce:animate-none" />
    </div>
  );
};

export default Skeleton;