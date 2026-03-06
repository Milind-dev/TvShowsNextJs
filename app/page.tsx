"use client";
import { useEffect, useState } from "react";
import useDebounceSearch from "./hooks/useDebounce";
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
  const debouncedQuery = useDebounceSearch(query, 500);

  useEffect(() => {
    const fetchShows = async () => {
      if (!debouncedQuery) {
        setResult([]);
        return;
      }

      const res = await fetch(
        `https://api.tvmaze.com/search/shows?q=${debouncedQuery}`,
      );

      const data = await res.json();
      setResult(data);
    };

    fetchShows();
  }, [debouncedQuery]);

  /*  const handleSearch = async () => {
    if (!query) return;
    const res = await fetch(`https://api.tvmaze.com/search/shows?q=${query}`);
    const data = await res.json();
    setResult(data);
  }; */

  /* export default function useDebounceSearch<T>(value:T,delay:number):T{} */

  /*   useEffect(() => {
    const timer = setTimeout(async () => {
      if (!query) {
        setResult([]);
        return;
      }

      const res = await fetch(`https://api.tvmaze.com/search/shows?q=${query}`);

      const data = await res.json();
      setResult(data);
    }, 500); // debounce delay

    return () => clearTimeout(timer);
  }, [query]); */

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

      {/* <button
        onClick={handleSearch}
        className="bg-indigo-500 text-white px-4 py-2 rounded"
      >
        Search
      </button> */}

      {result.map((item) => (
        <div key={item.show.id} className="border p-3 mb-2">
          {item.show.name}
        </div>
      ))}
    </div>
  );
}
