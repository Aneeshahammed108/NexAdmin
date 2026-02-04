"use client";

import { useEffect, useState } from "react";

export default function AnimatedNumber({ value }) {
  const [num, setNum] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = Number(value);
    const step = Math.max(end / 30, 1);

    const i = setInterval(() => {
      start += step;
      if (start >= end) {
        setNum(end);
        clearInterval(i);
      } else {
        setNum(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(i);
  }, [value]);

  return <span>{num.toLocaleString()}</span>;
}
