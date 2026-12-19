import { useRef } from "react";
import { pickBackground } from "../lib/background";

export default function Background({ current, daily }) {
  const last = useRef(null);
  if (current) last.current = { current, daily };
  const cur = last.current?.current;
  if (!cur) return null;
  const override = new URLSearchParams(window.location.search).get("bg");
  const name = pickBackground(cur, override, last.current.daily);
  return (
    <div
      className="bg"
      style={{
        backgroundImage: `linear-gradient(rgba(6,11,34,.25), rgba(6,11,34,.45)), url(/bg/${name}.jpg)`,
      }}
      aria-hidden="true"
    />
  );
}
