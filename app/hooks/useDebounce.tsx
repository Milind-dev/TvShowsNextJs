"use client";

import { useEffect, useState } from "react";

export default function useDebounceSearch<T>(value: T, delay: number): T {
  const [debounceValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => clearInterval(timer);
  }, [value, delay]);

  return debounceValue;
}
