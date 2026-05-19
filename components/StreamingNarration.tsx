"use client";

import { motion } from "framer-motion";

type StreamingNarrationProps = {
  text: string;
  isStreaming: boolean;
  error?: string | null;
};

export function StreamingNarration({ text, isStreaming, error }: StreamingNarrationProps) {
  if (error) {
    return <p className="rounded-md bg-red-50 p-4 text-sm leading-6 text-red-700">{error}</p>;
  }

  if (!text && isStreaming) {
    return <p className="font-serifDisplay text-lg leading-8 text-slate-500">Abriendo el archivo invisible de este lugar...</p>;
  }

  return (
    <div className="font-serifDisplay text-[1.05rem] leading-8 text-slate-800">
      {text}
      {isStreaming ? (
        <motion.span
          className="ml-1 inline-block h-5 w-2 translate-y-1 bg-slate-900"
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.9, repeat: Infinity }}
        />
      ) : null}
    </div>
  );
}
