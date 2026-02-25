import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";

const App = () => {
  const [input, setInput] = useState("");
  const [data, setData] = useState(null);

  const fetchData = async () => {
    if (!input.trim()) return;

    const res = await fetch(
      `https://imdb.iamidiotareyoutoo.com/search?q=${input}`
    );
    const result = await res.json();
    setData(result);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] flex flex-col items-center py-16 px-4 text-white">
      
      <div className="flex gap-3 mb-10">
        <input
          placeholder="Enter Movie Name"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          type="text"
          className="px-4 py-2 w-64 rounded-full bg-gray-800 border border-slate-700"
        />

        <button
          onClick={fetchData}
          className="flex items-center gap-2 px-5 py-2 bg-gray-800 hover:opacity-70 rounded-3xl transition"
        >
          <FaSearch />
          Search
        </button>
      </div>

      {data?.description && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-6xl">
          {data.description.map((movie) => (
            <div
              key={movie["#IMDB_ID"]}
              className="bg-[#1E293B] rounded-xl overflow-hidden shadow-lg hover:scale-105 transition"
            >
              <img
                src={movie["#IMG_POSTER"]}
                alt={movie["#TITLE"]}
                className="w-full h-80 object-cover"
              />

              <div className="p-4">
                <h2 className="text-lg font-semibold">
                  {movie["#TITLE"]}
                </h2>
                <p className="text-sm text-gray-400">
                  Year: {movie["#YEAR"]}
                </p>
                <p className="text-sm text-gray-400">
                  Rank: {movie["#RANK"]}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default App;