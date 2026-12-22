"use client";
import { useEffect, useState } from "react";
import { StoreProvider } from "../lib/store";
import Landing from "./Landing";
import Demo from "./Demo";
import Presentation from "./Presentation";
import Config from "./Config";

/** Enrutado por hash: funciona en cualquier hosting estático y también como archivo local. */
function useHash() {
  const [hash, setHash] = useState("");
  useEffect(() => {
    const on = () => {
      const h = window.location.hash;
      setHash((prev) => {
        if (h.startsWith("#/") && h !== prev) window.scrollTo({ top: 0, behavior: "instant" });
        return h;
      });
    };
    on();
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return hash;
}

export default function App() {
  const hash = useHash();
  return (
    <StoreProvider>
      {hash.startsWith("#/demo") ? <Demo /> : hash.startsWith("#/presentacion") ? <Presentation /> : hash.startsWith("#/config") ? <Config /> : <Landing />}
    </StoreProvider>
  );
}
