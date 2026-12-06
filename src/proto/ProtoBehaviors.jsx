"use client";
// Page-wide behaviour from the prototype runtime: forms never reload the page,
// and placeholder links (href="#") do nothing until they get real destinations.
import { useEffect } from "react";

export default function ProtoBehaviors() {
  useEffect(() => {
    const onSubmit = (e) => e.preventDefault();
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href="#"]');
      if (a) e.preventDefault();
    };
    document.addEventListener("submit", onSubmit);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("submit", onSubmit);
      document.removeEventListener("click", onClick);
    };
  }, []);
  return null;
}
