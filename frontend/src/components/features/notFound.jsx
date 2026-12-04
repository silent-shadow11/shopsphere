import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 px-6">
      <div className="max-w-xl w-full text-center">

        {/* 404 */}
        <h1 className="text-[120px] sm:text-[180px] font-black leading-none text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
          404
        </h1>

        {/* Content */}
        <h2 className="mt-6 text-3xl sm:text-4xl font-bold text-white">
          Page Not Found
        </h2>

        <p className="mt-4 text-gray-400 text-base sm:text-lg leading-relaxed">
          Oops! The page you're looking for doesn't exist
          or may have been moved.
        </p>

        {/* Button */}
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/"
            className="rounded-xl bg-indigo-600 px-7 py-3 font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-500 hover:-translate-y-1"
          >
            Back to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="rounded-xl border border-gray-700 px-7 py-3 font-semibold text-gray-300 transition hover:bg-gray-800 hover:text-white"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;