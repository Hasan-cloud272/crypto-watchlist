import { useState } from "react";

export function usePriceFlash(price) {
  const [prevPrice, setPrevPrice] = useState(price);
  const [flash, setFlash] = useState(null);

  if (price !== prevPrice) {
    setPrevPrice(price);
    setFlash((current) => ({
      direction: price > prevPrice ? "up" : "down",
      count: (current?.count ?? 0) + 1,
    }));
  }

  return flash;
}