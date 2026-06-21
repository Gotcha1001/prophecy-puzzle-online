// // app/components/PuzzleOptions.tsx
// "use client";
// import { motion } from "framer-motion";
// import { Check, X } from "lucide-react";
// import { cn } from "@/lib/utils";
// import type { PuzzleOption } from "@/lib/puzzles";

// interface PuzzleOptionsProps {
//   options: PuzzleOption[];
//   selectedId: string | null;
//   result: "correct" | "incorrect" | null; // null = not yet submitted
//   disabled: boolean;
//   onSelect: (id: string) => void;
// }

// export function PuzzleOptions({
//   options,
//   selectedId,
//   result,
//   disabled,
//   onSelect,
// }: PuzzleOptionsProps) {
//   return (
//     <div className="grid sm:grid-cols-2 gap-3">
//       {options.map((option, i) => {
//         const isSelected = selectedId === option.id;
//         const showCorrect = isSelected && result === "correct";
//         const showIncorrect = isSelected && result === "incorrect";

//         return (
//           <motion.button
//             key={option.id}
//             type="button"
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: i * 0.06 }}
//             whileHover={!disabled ? { scale: 1.02 } : {}}
//             whileTap={!disabled ? { scale: 0.98 } : {}}
//             disabled={disabled}
//             onClick={() => onSelect(option.id)}
//             className={cn(
//               "mystical-card rounded-xl px-5 py-4 text-left font-body text-sm flex items-center justify-between gap-3 transition-colors duration-200",
//               "border border-purple-700/30",
//               !disabled && "hover:border-fuchsia-500/50 cursor-pointer",
//               disabled && !isSelected && "opacity-50",
//               showCorrect && "border-emerald-400/70 bg-emerald-900/20",
//               showIncorrect && "border-red-400/70 bg-red-900/20",
//             )}
//           >
//             <span className="text-purple-100">{option.text}</span>
//             {showCorrect && <Check className="w-4 h-4 text-emerald-400 shrink-0" />}
//             {showIncorrect && <X className="w-4 h-4 text-red-400 shrink-0" />}
//           </motion.button>
//         );
//       })}
//     </div>
//   );
// }

// app/components/PuzzleOptions.tsx
"use client";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PuzzleOption } from "@/lib/puzzles";

interface PuzzleOptionsProps {
  options: PuzzleOption[];
  selectedId: string | null;
  result: "correct" | "incorrect" | null; // null = not yet submitted
  disabled: boolean;
  onSelect: (id: string) => void;
}

export function PuzzleOptions({
  options,
  selectedId,
  result,
  disabled,
  onSelect,
}: PuzzleOptionsProps) {
  return (
    <div className="grid sm:grid-cols-2 gap-3">
      {options.map((option, i) => {
        const isSelected = selectedId === option.id;
        const showCorrect = isSelected && result === "correct";
        const showIncorrect = isSelected && result === "incorrect";

        return (
          <motion.button
            key={option.id}
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={!disabled ? { scale: 1.02 } : {}}
            whileTap={!disabled ? { scale: 0.98 } : {}}
            disabled={disabled}
            onClick={() => onSelect(option.id)}
            className={cn(
              "mystical-card rounded-xl px-5 py-4 text-left font-body text-sm flex items-center justify-between gap-3 transition-colors duration-200",
              "border border-purple-700/30",
              !disabled && "hover:border-fuchsia-500/50 cursor-pointer",
              disabled && !isSelected && "opacity-50",
              showCorrect && "border-emerald-400/70 bg-emerald-900/20",
              showIncorrect && "border-red-400/70 bg-red-900/20",
            )}
          >
            <span className="text-purple-100">{option.text}</span>
            {showCorrect && (
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            )}
            {showIncorrect && <X className="w-4 h-4 text-red-400 shrink-0" />}
          </motion.button>
        );
      })}
    </div>
  );
}
