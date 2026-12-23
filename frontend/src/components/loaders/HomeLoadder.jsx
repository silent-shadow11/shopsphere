import React from "react";
import Skeleton from "./Skeleton";

const HomeLoader = () => {
  return (
    <main
      className="min-h-screen bg-[#F7F6F2]"
      role="status"
      aria-label="Loading homepage"
    >
      {/* Hero Section */}
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-2 md:items-center md:py-16 lg:gap-16">
        <div className="py-6 md:py-12">
          <Skeleton className="h-3 w-44 rounded-full" />

          <div className="mt-6 space-y-4">
            <Skeleton className="h-12 w-full rounded-xl sm:h-16 lg:h-20" />
            <Skeleton className="h-12 w-4/5 rounded-xl sm:h-16 lg:h-20" />
          </div>

          <div className="mt-6 space-y-3">
            <Skeleton className="h-4 w-full rounded-full" />
            <Skeleton className="h-4 w-3/4 rounded-full" />
          </div>

          <Skeleton className="mt-8 h-12 w-56 rounded-full" />

          <Skeleton className="mt-6 h-3 w-52 rounded-full" />
        </div>

        {/* Hero Image */}
        <div className="relative">
          <Skeleton className="min-h-[360px] w-full rounded-[2rem] sm:min-h-[500px]" />

          <div className="absolute bottom-5 left-5 rounded-2xl bg-white/80 px-5 py-4 sm:bottom-7 sm:left-7">
            <Skeleton className="h-3 w-24 rounded-full" />
            <Skeleton className="mt-3 h-5 w-36 rounded-full" />
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section className="border-y border-[#E7E5E4] px-5 py-14 sm:px-8 sm:py-16 lg:px-11 lg:py-20">
        <div className="mx-auto w-full max-w-[1600px]">
          <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 sm:flex-row sm:items-end lg:mb-12">
            <div>
              <Skeleton className="h-3 w-44 rounded-full" />
              <Skeleton className="mt-5 h-10 w-64 rounded-xl sm:h-14 sm:w-96" />
            </div>

            <Skeleton className="h-5 w-40 rounded-full" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-7">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="relative"
              >
                <Skeleton className="aspect-[1.45] w-full sm:aspect-[1.35]" />

                <div className="absolute left-5 top-5 h-3 w-16 rounded-full bg-white/60" />

                <div className="absolute right-5 top-5 size-9 rounded-full bg-white/60" />

                <div className="absolute bottom-5 left-5 h-9 w-1/2 rounded-lg bg-white/60" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <Skeleton className="h-3 w-32 rounded-full" />
            <Skeleton className="mt-4 h-10 w-64 rounded-xl" />
          </div>

          <Skeleton className="h-4 w-32 rounded-full" />
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index}>
              <Skeleton className="aspect-[4/5] w-full rounded-2xl" />

              <div className="flex justify-between gap-2 pt-3">
                <div className="w-2/3">
                  <Skeleton className="h-4 w-full rounded-full" />
                  <Skeleton className="mt-2 h-3 w-2/3 rounded-full" />
                </div>

                <Skeleton className="h-4 w-14 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default HomeLoader;
