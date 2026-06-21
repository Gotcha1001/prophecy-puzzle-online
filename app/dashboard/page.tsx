// // app/dashboard/page.tsx
// "use client";
// import { motion } from "framer-motion";
// import { useQuery } from "convex/react";
// import { useUser } from "@clerk/nextjs";
// import { api } from "@/convex/_generated/api";

// import { CrystalBall } from "../components/CrystalBall";
// import { ChainCard } from "../components/ChainCard";
// import { chainOrder } from "@/lib/puzzles";

// export default function DashboardPage() {
//   const { user } = useUser();
//   const progress = useQuery(api.puzzles.getProgress);

//   return (
//     <div className="min-h-screen p-8 flex flex-col items-center justify-center">
//       {/* Header */}
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="text-center mb-12 space-y-3"
//       >
//         <div className="flex justify-center mb-6 animate-float">
//           <CrystalBall size="sm" glowing />
//         </div>
//         <p className="text-fuchsia-400 font-serif text-xs tracking-[0.5em] uppercase">
//           ✦ Welcome back ✦
//         </p>
//         <h1 className="font-serif text-4xl md:text-5xl text-white glow-text">
//           {user?.firstName ? `${user.firstName}'s Sanctuary` : "Your Sanctuary"}
//         </h1>
//         <p className="text-purple-300/70 font-body text-base max-w-md mx-auto">
//           Five paths lie before you. Each riddle solved reveals the next reading in its chain.
//         </p>
//         <div className="mystical-divider max-w-xs mx-auto" />
//       </motion.div>

//       {/* Chain cards */}
//       <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
//         {chainOrder.map((chain, i) => {
//           const entry = progress?.find((p) => p.chain === chain);
//           return (
//             <ChainCard
//               key={chain}
//               chain={chain}
//               solvedCount={entry?.solvedCount ?? 0}
//               total={entry?.total ?? 5}
//               completed={!!entry?.completedAt}
//               delay={i * 0.1 + 0.2}
//             />
//           );
//         })}
//       </div>

//       <motion.p
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.8 }}
//         className="mt-12 text-purple-700 text-xs font-body italic text-center"
//       >
//         To know the answer is to know thyself
//       </motion.p>
//     </div>
//   );
// }

// app/dashboard/page.tsx
"use client";
import { motion } from "framer-motion";
import { useQuery } from "convex/react";
import { useUser } from "@clerk/nextjs";
import { api } from "@/convex/_generated/api";

import { CrystalBall } from "../components/CrystalBall";
import { ChainCard } from "../components/ChainCard";
import { chainOrder } from "@/lib/puzzles";

export default function DashboardPage() {
  const { user } = useUser();
  const progress = useQuery(api.puzzles.getProgress);

  return (
    <div className="min-h-screen p-8 flex flex-col items-center justify-center">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12 space-y-3"
      >
        <div className="flex justify-center mb-6 animate-float">
          <CrystalBall size="sm" glowing />
        </div>
        <p className="text-fuchsia-400 font-serif text-xs tracking-[0.5em] uppercase">
          ✦ Welcome back ✦
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-white glow-text">
          {user?.firstName ? `${user.firstName}'s Sanctuary` : "Your Sanctuary"}
        </h1>
        <p className="text-purple-300/70 font-body text-base max-w-md mx-auto">
          Five paths lie before you. Each riddle solved reveals the next reading
          in its chain.
        </p>
        <div className="mystical-divider max-w-xs mx-auto" />
      </motion.div>

      {/* Chain cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        {chainOrder.map((chain, i) => {
          const entry = progress?.find((p) => p.chain === chain);
          return (
            <ChainCard
              key={chain}
              chain={chain}
              solvedCount={entry?.solvedCount ?? 0}
              total={entry?.total ?? 5}
              completed={!!entry?.completedAt}
              delay={i * 0.1 + 0.2}
            />
          );
        })}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-12 text-purple-700 text-xs font-body italic text-center"
      >
        To know the answer is to know thyself
      </motion.p>
    </div>
  );
}
