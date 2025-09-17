import React, { useState } from "react";
import { BiSearch } from "react-icons/bi";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState();
  const handleSubmit = () => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center w-full max-w-sm mx-auto bg-white rounded-full shadow-md "
    >
      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1 outline-none px-4 font-mono text-gray-700 bg-transparent p-2"
      />
      <button
        type="submit"
        className="p-2  bg-gray-500 shadow-md rounded-r-full hover:bg-gray-900 text-gray-900 hover:text-white  transition  border-2"
      >
        <BiSearch className="w-6 h-6 " />
      </button>
    </form>
  );
};

export default SearchBar;

