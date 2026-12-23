import React from "react";
import Skeleton from "./Skeleton";

const ProductLoader = ({ count = 10 }) => {
  return (
    <div
      role="status"
      aria-label="Loading products"
      className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="relative">
          {/* Product Image */}
          <div className="relative">
            <Skeleton className="aspect-[4/5] w-full" />

            {/* Add to cart button */}
            <div className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full bg-white/80 shadow-sm sm:bottom-4 sm:right-4">
              <Skeleton className="size-4 rounded-full" />
            </div>
          </div>

          {/* Product Details */}
          <div className="flex justify-between gap-3 pt-3">
            <div className="w-2/3">
              <Skeleton className="h-4 w-full rounded-full" />

              <Skeleton className="mt-2 h-3 w-2/3 rounded-full" />
            </div>

            {/* Price */}
            <Skeleton className="h-4 w-12 rounded-full sm:w-16" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductLoader;