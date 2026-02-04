"use client";

import Link from "next/link";
import AnimatedNumber from "./AnimatedNumber";

export default function StatCard({ title, value, href }) {
  const content = (
    <div className="bg-white rounded-xl border p-6 hover:shadow-md transition cursor-pointer">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-semibold mt-2">{value}</p>
    </div>


  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }
  <AnimatedNumber value={value} />

  return content;
}
