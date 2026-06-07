"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "./navbar";

const HIDE_ON = ["/resume", "/cv"];

export function ConditionalNavbar() {
  const pathname = usePathname();
  if (HIDE_ON.some((p) => pathname === p || pathname.startsWith(p + "/"))) return null;
  return <Navbar />;
}
