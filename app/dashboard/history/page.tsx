// // app/dashboard/history/page.tsx
// "use client";

// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useQuery, useMutation } from "convex/react";
// import { api } from "@/convex/_generated/api";
// import { Id } from "@/convex/_generated/dataModel";
// import { Clock, ChevronDown, ChevronUp, Trash2 } from "lucide-react";
// import { cn } from "@/lib/utils";
// import { chainMeta, chainOrder, type ChainCategory } from "@/lib/puzzles";

// type FilterType = "all" | ChainCategory;

// export default function HistoryPage() {
//   const [filter, setFilter] = useState<FilterType>("all");
//   const [expandedId, setExpandedId] = useState<string | null>(null);
//   const [deletingId, setDeletingId] = useState<string | null>(null);

//   const history = useQuery(
//     api.puzzles.getHistory,
//     filter === "all" ? {} : { chain: filter },
//   );

//   const deleteAttempt = useMutation(api.puzzles.deleteAttempt);

//   const handleDelete = async (e: React.MouseEvent, id: Id<"attempts">) => {
//     e.stopPropagation();
//     setDeletingId(id);
//     try {
//       await deleteAttempt({ id });
//     } catch (err) {
//       console.error("Failed to delete entry", err);
//     } finally {
//       setDeletingId(null);
//     }
//   };

//   const formatDate = (timestamp: number) => {
//     return new Intl.DateTimeFormat("en-GB", {
//       day: "numeric",
//       month: "short",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     }).format(new Date(timestamp));
//   };

//   const filters: { value: FilterType; label: string }[] = [
//     { value: "all", label: "All" },
//     ...chainOrder.map((c) => ({ value: c, label: chainMeta[c].label })),
//   ];

//   return (
//     <div className="min-h-screen p-6 md:p-10">
//       <motion.div
//         initial={{ opacity: 0, y: -15 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="text-center mb-10 space-y-2"
//       >
//         <p className="text-purple-400 font-serif text-xs tracking-[0.5em] uppercase">
//           ✦ Sacred Archive ✦
//         </p>
//         <h1 className="font-serif text-4xl text-white glow-text">Ancient Scrolls</h1>
//         <p className="text-purple-300/60 font-body text-sm max-w-md mx-auto">
//           Every riddle you&apos;ve solved, and the reading it revealed, preserved here.
//         </p>
//         <div className="mystical-divider max-w-48 mx-auto" />
//       </motion.div>

//       {/* Filter tabs */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.2 }}
//         className="flex flex-wrap justify-center gap-2 mb-8"
//       >
//         {filters.map(({ value, label }) => (
//           <button
//             key={value}
//             onClick={() => setFilter(value)}
//             className={cn(
//               "flex items-center gap-2 px-5 py-2 rounded-full font-serif text-sm transition-all duration-300",
//               filter === value
//                 ? "bg-purple-700/60 text-fuchsia-200 border border-purple-500/50 shadow-mystical"
//                 : "text-purple-400 border border-purple-800/30 hover:border-purple-600/50 hover:text-purple-200",
//             )}
//           >
//             {value === "all" ? <Clock className="w-4 h-4" /> : <span>{chainMeta[value as ChainCategory].symbol}</span>}
//             {label}
//           </button>
//         ))}
//       </motion.div>

//       {/* History list */}
//       <div className="max-w-2xl mx-auto space-y-3">
//         {history === undefined && (
//           <div className="text-center py-20">
//             <motion.div
//               animate={{ rotate: 360 }}
//               transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
//               className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full mx-auto mb-4"
//             />
//             <p className="text-purple-400 font-serif text-sm">Consulting the archives...</p>
//           </div>
//         )}

//         {history?.length === 0 && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             className="text-center py-20 mystical-card rounded-2xl p-10"
//           >
//             <div className="text-4xl mb-4">🔮</div>
//             <p className="text-purple-300 font-serif text-lg mb-2">The scrolls are empty</p>
//             <p className="text-purple-500 font-body text-sm">
//               Solve your first riddle and its reading will be preserved here.
//             </p>
//           </motion.div>
//         )}

//         <AnimatePresence>
//           {history?.map((entry, i: number) => {
//             const isExpanded = expandedId === entry._id;
//             const isBeingDeleted = deletingId === entry._id;
//             const meta = chainMeta[entry.chain as ChainCategory];

//             return (
//               <motion.div
//                 key={entry._id}
//                 initial={{ opacity: 0, y: 15 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, x: -30, transition: { duration: 0.25 } }}
//                 transition={{ delay: i * 0.06 }}
//                 className="mystical-card rounded-xl border border-purple-800/20 overflow-hidden"
//               >
//                 <button
//                   className="w-full p-4 flex items-center gap-4 text-left hover:bg-purple-900/20 transition-colors"
//                   onClick={() => setExpandedId(isExpanded ? null : entry._id)}
//                 >
//                   <div
//                     className="w-10 h-10 rounded-full shrink-0 flex items-center justify-center font-serif"
//                     style={{
//                       backgroundColor: `${meta.color}22`,
//                       border: `2px solid ${meta.color}80`,
//                       boxShadow: `0 0 12px ${meta.color}60`,
//                       color: meta.color,
//                     }}
//                   >
//                     {meta.symbol}
//                   </div>

//                   <div className="flex-1 min-w-0">
//                     <div className="flex items-center gap-2 mb-0.5">
//                       <span
//                         className="text-xs font-serif px-2 py-0.5 rounded-full border"
//                         style={{ color: meta.color, borderColor: `${meta.color}50` }}
//                       >
//                         {meta.label}
//                       </span>
//                     </div>
//                     <p className="text-white font-serif text-sm font-medium truncate">
//                       {entry.title}
//                     </p>
//                     <p className="text-purple-400 text-xs font-body mt-0.5">
//                       {formatDate(entry.createdAt)}
//                     </p>
//                   </div>

//                   <motion.button
//                     onClick={(e) => handleDelete(e, entry._id as Id<"attempts">)}
//                     whileHover={{ scale: 1.1 }}
//                     whileTap={{ scale: 0.9 }}
//                     disabled={isBeingDeleted}
//                     className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full text-purple-600 hover:text-red-400 hover:bg-red-900/20 border border-transparent hover:border-red-800/30 transition-all duration-200 disabled:opacity-40"
//                     title="Banish this scroll"
//                   >
//                     {isBeingDeleted ? (
//                       <motion.div
//                         animate={{ rotate: 360 }}
//                         transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
//                         className="w-3 h-3 border border-red-400 border-t-transparent rounded-full"
//                       />
//                     ) : (
//                       <Trash2 className="w-3.5 h-3.5" />
//                     )}
//                   </motion.button>

//                   {isExpanded ? (
//                     <ChevronUp className="w-4 h-4 text-purple-400 shrink-0" />
//                   ) : (
//                     <ChevronDown className="w-4 h-4 text-purple-400 shrink-0" />
//                   )}
//                 </button>

//                 <AnimatePresence>
//                   {isExpanded && (
//                     <motion.div
//                       initial={{ height: 0, opacity: 0 }}
//                       animate={{ height: "auto", opacity: 1 }}
//                       exit={{ height: 0, opacity: 0 }}
//                       transition={{ duration: 0.3 }}
//                       className="overflow-hidden"
//                     >
//                       <div className="px-4 pb-4 border-t border-purple-800/20 pt-4 space-y-3">
//                         <p className="text-purple-200/80 font-body text-sm leading-7 italic">
//                           {entry.successText}
//                         </p>
//                         <div className="bg-purple-900/30 rounded-lg p-3 border border-purple-800/20">
//                           <p className="text-xs text-fuchsia-400 font-serif tracking-widest uppercase mb-1">
//                             ✦ Omen
//                           </p>
//                           <p className="text-purple-300/80 font-body text-xs italic">
//                             {entry.omen}
//                           </p>
//                         </div>
//                       </div>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </motion.div>
//             );
//           })}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }

// app/dashboard/history/page.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { Clock, ChevronDown, ChevronUp, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { chainMeta, chainOrder, type ChainCategory } from "@/lib/puzzles";

type FilterType = "all" | ChainCategory;

export default function HistoryPage() {
  const [filter, setFilter] = useState<FilterType>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const history = useQuery(
    api.puzzles.getHistory,
    filter === "all" ? {} : { chain: filter },
  );

  const deleteAttempt = useMutation(api.puzzles.deleteAttempt);

  const handleDelete = async (e: React.MouseEvent, id: Id<"attempts">) => {
    e.stopPropagation();
    setDeletingId(id);
    try {
      await deleteAttempt({ id });
    } catch (err) {
      console.error("Failed to delete entry", err);
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (timestamp: number) => {
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(timestamp));
  };

  const filters: { value: FilterType; label: string }[] = [
    { value: "all", label: "All" },
    ...chainOrder.map((c) => ({ value: c, label: chainMeta[c].label })),
  ];

  return (
    <div className="min-h-screen p-6 md:p-10">
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10 space-y-2"
      >
        <p className="text-purple-400 font-serif text-xs tracking-[0.5em] uppercase">
          ✦ Sacred Archive ✦
        </p>
        <h1 className="font-serif text-4xl text-white glow-text">
          Ancient Scrolls
        </h1>
        <p className="text-purple-300/60 font-body text-sm max-w-md mx-auto">
          Every riddle you&apos;ve solved, and the reading it revealed,
          preserved here.
        </p>
        <div className="mystical-divider max-w-48 mx-auto" />
      </motion.div>

      {/* Filter tabs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap justify-center gap-2 mb-8"
      >
        {filters.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className={cn(
              "flex items-center gap-2 px-5 py-2 rounded-full font-serif text-sm transition-all duration-300",
              filter === value
                ? "bg-purple-700/60 text-fuchsia-200 border border-purple-500/50 shadow-mystical"
                : "text-purple-400 border border-purple-800/30 hover:border-purple-600/50 hover:text-purple-200",
            )}
          >
            {value === "all" ? (
              <Clock className="w-4 h-4" />
            ) : (
              <span>{chainMeta[value as ChainCategory].symbol}</span>
            )}
            {label}
          </button>
        ))}
      </motion.div>

      {/* History list */}
      <div className="max-w-2xl mx-auto space-y-3">
        {history === undefined && (
          <div className="text-center py-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full mx-auto mb-4"
            />
            <p className="text-purple-400 font-serif text-sm">
              Consulting the archives...
            </p>
          </div>
        )}

        {history?.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 mystical-card rounded-2xl p-10"
          >
            <div className="text-4xl mb-4">🔮</div>
            <p className="text-purple-300 font-serif text-lg mb-2">
              The scrolls are empty
            </p>
            <p className="text-purple-500 font-body text-sm">
              Solve your first riddle and its reading will be preserved here.
            </p>
          </motion.div>
        )}

        <AnimatePresence>
          {history?.map((entry, i: number) => {
            const isExpanded = expandedId === entry._id;
            const isBeingDeleted = deletingId === entry._id;
            const meta = chainMeta[entry.chain as ChainCategory];

            return (
              <motion.div
                key={entry._id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -30, transition: { duration: 0.25 } }}
                transition={{ delay: i * 0.06 }}
                className="mystical-card rounded-xl border border-purple-800/20 overflow-hidden"
              >
                <button
                  className="w-full p-4 flex items-center gap-4 text-left hover:bg-purple-900/20 transition-colors"
                  onClick={() => setExpandedId(isExpanded ? null : entry._id)}
                >
                  <div
                    className="w-10 h-10 rounded-full shrink-0 flex items-center justify-center font-serif"
                    style={{
                      backgroundColor: `${meta.color}22`,
                      border: `2px solid ${meta.color}80`,
                      boxShadow: `0 0 12px ${meta.color}60`,
                      color: meta.color,
                    }}
                  >
                    {meta.symbol}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span
                        className="text-xs font-serif px-2 py-0.5 rounded-full border"
                        style={{
                          color: meta.color,
                          borderColor: `${meta.color}50`,
                        }}
                      >
                        {meta.label}
                      </span>
                    </div>
                    <p className="text-white font-serif text-sm font-medium truncate">
                      {entry.title}
                    </p>
                    <p className="text-purple-400 text-xs font-body mt-0.5">
                      {formatDate(entry.createdAt)}
                    </p>
                  </div>

                  <motion.button
                    onClick={(e) =>
                      handleDelete(e, entry._id as Id<"attempts">)
                    }
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    disabled={isBeingDeleted}
                    className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full text-purple-600 hover:text-red-400 hover:bg-red-900/20 border border-transparent hover:border-red-800/30 transition-all duration-200 disabled:opacity-40"
                    title="Banish this scroll"
                  >
                    {isBeingDeleted ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="w-3 h-3 border border-red-400 border-t-transparent rounded-full"
                      />
                    ) : (
                      <Trash2 className="w-3.5 h-3.5" />
                    )}
                  </motion.button>

                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-purple-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-purple-400 shrink-0" />
                  )}
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 border-t border-purple-800/20 pt-4 space-y-3">
                        <p className="text-purple-200/80 font-body text-sm leading-7 italic">
                          {entry.successText}
                        </p>
                        <div className="bg-purple-900/30 rounded-lg p-3 border border-purple-800/20">
                          <p className="text-xs text-fuchsia-400 font-serif tracking-widest uppercase mb-1">
                            ✦ Omen
                          </p>
                          <p className="text-purple-300/80 font-body text-xs italic">
                            {entry.omen}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
