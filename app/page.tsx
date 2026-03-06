"use client";
import { useState } from "react";
type Show = {
  id: number;
  name: string;
};
type SearchResult = {
  score: number;
  show: Show;
};

export default function Home() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<SearchResult[]>([]);

  const handleSearch = async () => {
    if (!query) return;
    const res = await fetch(`https://api.tvmaze.com/search/shows?q=${query}`);
    const data = await res.json();
    setResult(data);
  };

  return (
    <div className="min-h-screen p-2 ">
      <h1 className="text-white font-2 shadow-amber-150 ml-12 py-3">
        Search Inputs
      </h1>
      <input
        className="text-white font-2 shadow-amber-150 ml-12"
        type="text"
        onChange={(e) => setQuery(e.target.value)}
        value={query}
        placeholder="search query"
      />

      <button
        onClick={handleSearch}
        className="bg-indigo-500 text-white px-4 py-2 rounded"
      >
        Search
      </button>

      {result.map((item) => (
        <div key={item.show.id} className="border p-3 mb-2">
          {item.show.name}
        </div>
      ))}
    </div>
  );
}
