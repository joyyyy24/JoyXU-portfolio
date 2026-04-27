import clsx from "clsx";

export function Pill({ text, tone = "default" }: { text: string; tone?: "default" | "orange" | "purple" | "teal" }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border-2 border-black px-3 py-1 text-xs font-extrabold",
        tone === "orange" && "bg-[#ffb38f] text-[#111]",
        tone === "purple" && "bg-[#b8a7ff] text-[#111]",
        tone === "teal" && "bg-[#67b9ff] text-[#111]",
        tone === "default" && "bg-[#ffe27a] text-[#111]"
      )}
    >
      {text}
    </span>
  );
}
