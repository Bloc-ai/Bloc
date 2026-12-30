"use client";

import React, { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FaqItem[] = [
    {
      "question": "Is Bloc v2 an upgrade to the existing CLI?",
      "answer": "We’re rebuilding Bloc from the ground up. V1 focused on sharing recipes. V2 starts with a different question. How can an organization run a reliable AI service for everyone on its own hardware?"
    },
    {
      "question": "Can I try Bloc v2 today?",
      "answer": "V2 is in development. The installation guide and documentation currently cover the original V1 CLI for local deployments."
    },
    {
      "question": "Do I need dedicated Bloc hardware?",
      "answer": "Our first goal is to support compatible machines you already own. A dedicated appliance for offices and homes is part of the longer-term vision."
    },
    {
      "question": "Will adding a machine make every answer faster?",
      "answer": "We’re aiming to serve more people at once by running another copy of a model. That can reduce waiting when the service is busy. The speed of a single response still depends on the model and hardware."
    },
    {
      "question": "What stays on our network?",
      "answer": "We’re designing V2 for inference on your own infrastructure. Connecting external clients or tools can change where data goes. In V1, model downloads, Hub sign-in and optional benchmark reporting use external services."
    },
    {
      "question": "Will we have to publish our setup?",
      "answer": "No. We’re designing V2 so teams can save a working configuration privately and reuse it on another machine. V1 also supports local recipe files."
    }
  ];

  return (
    <div className="w-full flex flex-col gap-4 font-switzer">
      {faqs.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div
            key={index}
            className={`relative w-full border rounded-none transition-colors duration-300 ease-in-out ${
              isOpen
                ? "border-zinc-300 dark:border-zinc-800 bg-[#f6f6f3] dark:bg-[#171616] shadow-xs"
                : "border-transparent bg-transparent border-b border-b-zinc-300 dark:border-b-zinc-800/80"
            }`}
          >
            {/* Corner L-brackets (Fade and scale in when open) */}
            <svg
              viewBox="0 0 12 12"
              className={`absolute -top-[1px] -left-[1px] w-3 h-3 fill-black dark:fill-white pointer-events-none transition-[opacity,scale] motion-reduce:transition-none duration-300 ease-in-out ${
                isOpen ? "opacity-100 scale-100" : "opacity-0 scale-90"
              }`}
            >
              <path d="M 0,12 L 0,0 L 12,0 L 12,1 L 4,1 Q 1,1 1,4 L 1,12 Z" />
            </svg>
            <svg
              viewBox="0 0 12 12"
              className={`absolute -top-[1px] -right-[1px] w-3 h-3 fill-black dark:fill-white scale-x-[-1] pointer-events-none transition-[opacity,scale] motion-reduce:transition-none duration-300 ease-in-out ${
                isOpen ? "opacity-100 scale-100" : "opacity-0 scale-90"
              }`}
            >
              <path d="M 0,12 L 0,0 L 12,0 L 12,1 L 4,1 Q 1,1 1,4 L 1,12 Z" />
            </svg>
            <svg
              viewBox="0 0 12 12"
              className={`absolute -bottom-[1px] -left-[1px] w-3 h-3 fill-black dark:fill-white scale-y-[-1] pointer-events-none transition-[opacity,scale] motion-reduce:transition-none duration-300 ease-in-out ${
                isOpen ? "opacity-100 scale-100" : "opacity-0 scale-90"
              }`}
            >
              <path d="M 0,12 L 0,0 L 12,0 L 12,1 L 4,1 Q 1,1 1,4 L 1,12 Z" />
            </svg>
            <svg
              viewBox="0 0 12 12"
              className={`absolute -bottom-[1px] -right-[1px] w-3 h-3 fill-black dark:fill-white scale-x-[-1] scale-y-[-1] pointer-events-none transition-[opacity,scale] motion-reduce:transition-none duration-300 ease-in-out ${
                isOpen ? "opacity-100 scale-100" : "opacity-0 scale-90"
              }`}
            >
              <path d="M 0,12 L 0,0 L 12,0 L 12,1 L 4,1 Q 1,1 1,4 L 1,12 Z" />
            </svg>

            {/* Section 1: Question (Always visible header) */}
            <button
              type="button"
              aria-expanded={isOpen}
              className={`w-full text-left flex items-center justify-between py-4 px-4 md:px-6 cursor-pointer select-none transition-colors duration-200 ${
                isOpen
                  ? "text-black dark:text-white"
                  : "text-zinc-800 dark:text-zinc-200 hover:text-[#2563EB] dark:hover:text-[#2563EB]"
              }`}
              onClick={() => setOpenIndex(isOpen ? null : index)}
            >
              <span className="font-switzer font-medium text-base md:text-lg">
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className={`text-xl text-zinc-400 font-light flex items-center justify-center w-6 h-6 transition-[color,rotate,scale] motion-reduce:transition-none duration-300 ${
                  isOpen ? "rotate-45 text-zinc-800 dark:text-zinc-200 scale-110" : "rotate-0"
                }`}
              >
                &#43;
              </span>
            </button>

            {/* Section 2: Answer (Collapsible with smooth grid template rows height transition) */}
            <div
              aria-hidden={!isOpen}
              className="grid transition-[grid-template-rows,opacity] motion-reduce:transition-none duration-300 ease-in-out"
              style={{
                gridTemplateRows: isOpen ? "1fr" : "0fr",
                opacity: isOpen ? 1 : 0,
              }}
            >
              <div className="overflow-hidden">
                {/* Horizontal Divider with T-brackets */}
                <div
                  className={`border-t border-zinc-300 dark:border-zinc-800 relative transition-opacity duration-300 ${
                    isOpen ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <svg
                    viewBox="0 0 12 16"
                    className="absolute -left-[1px] top-0 -translate-y-1/2 w-3 h-4 fill-black dark:fill-white pointer-events-none"
                  >
                    <path d="M 0,0 L 1,0 L 1,4 Q 1,7 4,7 L 12,7 L 12,8 L 4,8 Q 1,8 1,11 L 1,16 L 0,16 Z" />
                  </svg>
                  <svg
                    viewBox="0 0 12 16"
                    className="absolute -right-[1px] top-0 -translate-y-1/2 w-3 h-4 fill-black dark:fill-white scale-x-[-1] pointer-events-none"
                  >
                    <path d="M 0,0 L 1,0 L 1,4 Q 1,7 4,7 L 12,7 L 12,8 L 4,8 Q 1,8 1,11 L 1,16 L 0,16 Z" />
                  </svg>
                </div>

                <div className="w-full py-4 px-6 text-zinc-500 dark:text-zinc-400 font-switzer font-medium text-sm md:text-base leading-relaxed bg-[#fbfbfa] dark:bg-[#1a1a1a]">
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
