import React, { useEffect, useMemo } from "react";
import debounce from "../func/debounce";

export function useDebounce<F extends (...args: any[]) => any>(
  callback: F,
  wait: number,
) {
  const debounced = useMemo(() => {
    return debounce(callback, wait);
  }, [callback, wait]);

  useEffect(() => {
    return () => {};
  }, [debounced]);

  return debounced;
}
