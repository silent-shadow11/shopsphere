import { useState } from "react";
import { SearchContext } from "./searchContext";

const SearchProvider = ({ children }) => {
  const [search, Setsearch] = useState(null);

  return (
    <SearchContext.Provider value={{ search, Setsearch }}>
      {children}
    </SearchContext.Provider>
  );
};

export default SearchProvider;
