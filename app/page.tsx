// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import useDebounceSearch from "./hooks/useDebounce";

// type Show = {
//   id: number;
//   name: string;
//   image?: {
//     medium: string;
//   };
// };

// type SearchResult = {
//   score: number;
//   show: Show;
// };

// export default function Page() {
//   const [query, setQuery] = useState("");
//   const [results, setResults] = useState<SearchResult[]>([]);

//   const debouncedQuery = useDebounceSearch(query, 500);

//   useEffect(() => {
//     const fetchShows = async () => {
//       if (!debouncedQuery) {
//         setResults([]);
//         return;
//       }

//       const res = await fetch(
//         `https://api.tvmaze.com/search/shows?q=${debouncedQuery}`,
//       );

//       const data = await res.json();
//       setResults(data);
//     };

//     fetchShows();
//   }, [debouncedQuery]);

//   return (
//     <div className="max-w-xl mx-auto p-6">
//       <h1 className="text-2xl font-bold mb-4">Search TV Shows</h1>

//       <input
//         type="text"
//         placeholder="Search show..."
//         value={query}
//         onChange={(e) => setQuery(e.target.value)}
//         className="border px-3 py-2 rounded w-full"
//       />

//       <div className="mt-6 space-y-3">
//         {results.map((item) => (
//           <Link key={item.show.id} href={`/shows/${item.show.id}`}>
//             {/* const res = await fetch(`https://api.tvmaze.com/shows/${id}`, { */}

//             <div className="border p-3 hover:bg-gray-100 cursor-pointer flex gap-4">
//               {item.show.image && (
//                 <img
//                   src={item.show.image.medium}
//                   alt={item.show.name}
//                   className="w-16 rounded"
//                 />
//               )}

//               <div>
//                 <p className="font-semibold">{item.show.name}</p>
//                 <p className="text-sm text-gray-500">Show ID: {item.show.id}</p>
//               </div>
//             </div>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import useDebounceSearch from "./hooks/useDebounce";

type Show = {
  id: number;
  name: string;
  image?: {
    medium: string;
  };
};

type SearchResult = {
  score: number;
  show: Show;
};

export default function Page() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);

  const debouncedQuery = useDebounceSearch(query, 500);

  useEffect(() => {
    const fetchShows = async () => {
      if (!debouncedQuery) {
        setResults([]);
        return;
      }

      const res = await fetch(
        `https://api.tvmaze.com/search/shows?q=${debouncedQuery}`,
      );

      const data = await res.json();
      setResults(data);
    };

    fetchShows();
  }, [debouncedQuery]);

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Search TV Shows</h1>

      <input
        type="text"
        placeholder="Search show..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border px-3 py-2 rounded w-full"
      />

      <div className="mt-6 space-y-3">
        {results.map((item) => (
          <Link key={item.show.id} href={`/shows/${item.show.id}`}>
            <div className="border p-3 hover:bg-gray-100 cursor-pointer flex gap-4">
              {item.show.image && (
                <img
                  src={item.show.image.medium}
                  alt={item.show.name}
                  className="w-16 rounded"
                />
              )}

              <div>
                <p className="font-semibold">{item.show.name}</p>

                <p className="text-sm text-gray-500">Show ID: {item.show.id}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
