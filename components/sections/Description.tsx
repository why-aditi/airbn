"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function Description({ text }: { text: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <AnimatePresence initial={false} mode="wait">
        {open ? (
          <motion.p
            key="full"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden whitespace-pre-line text-base leading-relaxed"
          >
            {text}
          </motion.p>
        ) : (
          <p
            key="clamped"
            className="line-clamp-4 text-base leading-relaxed"
            style={{
              WebkitMaskImage: "linear-gradient(to bottom, #000 68%, transparent)",
              maskImage: "linear-gradient(to bottom, #000 68%, transparent)",
            }}
          >
            {text}
          </p>
        )}
      </AnimatePresence>
      <button
        onClick={() => setOpen((o) => !o)}
        className="mt-2 inline-flex items-center gap-1 font-semibold underline"
      >
        {open ? "Show less" : "Show more"}
        <ChevronRight size={16} className={open ? "-rotate-90" : "rotate-90"} />
      </button>
    </div>
  );
}
