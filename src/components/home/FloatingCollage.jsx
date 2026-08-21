import { motion } from "framer-motion";

import portrait from "../../assets/profile/portrait.jpg";


function FloatingCollage() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-xl">

      {/* Background blob */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-[40%] bg-gradient-to-br from-violet-300/50 via-fuchsia-300/40 to-pink-300/50 blur-3xl dark:from-violet-600/20 dark:via-fuchsia-600/20 dark:to-pink-600/20"
      />

      {/* Main portrait placeholder */}
      <motion.div
        whileHover={{
          scale: 1.03,
          rotate: -1,
        }}
        className="absolute left-[18%] top-[12%] z-20 h-[62%] w-[64%] overflow-hidden rounded-[2.5rem] border-8 border-white bg-zinc-200 shadow-2xl shadow-zinc-900/20 dark:border-zinc-900 dark:bg-zinc-800"
      >
        <img
          src={portrait}
          alt="Darlene Angel Custodio"
          className="h-full w-full object-cover"
        />

        {/* Placeholder if image doesn't exist */}
        <div className="absolute inset-0 -z-10 flex items-center justify-center bg-gradient-to-br from-zinc-200 to-zinc-100 dark:from-zinc-800 dark:to-zinc-900">
          <span className="text-6xl font-black text-zinc-300 dark:text-zinc-700">
            DC
          </span>
        </div>
      </motion.div>

      {/* Chibi card */}
      <motion.div
        animate={{
          y: [0, -12, 0],
          rotate: [-5, -2, -5],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{
          scale: 1.08,
          rotate: 0,
        }}
        className="absolute bottom-[7%] left-[2%] z-30 h-36 w-28 rotate-[-5deg] overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-900 sm:h-44 sm:w-36"
      >
        <img
          src="/profile/chibi.png"
          alt="Darlene chibi artwork"
          className="h-full w-full object-cover"
        />

        <div className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2 py-1 text-[10px] font-bold text-zinc-900 backdrop-blur">
          THAT'S ME!
        </div>
      </motion.div>

      {/* Leadership photo */}
      <motion.div
        animate={{
          y: [0, 10, 0],
          rotate: [4, 7, 4],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{
          scale: 1.08,
          rotate: 0,
        }}
        className="absolute right-[0%] top-[5%] z-30 h-32 w-40 rotate-[4deg] overflow-hidden rounded-2xl border-4 border-white bg-zinc-200 shadow-xl dark:border-zinc-800 dark:bg-zinc-800 sm:h-40 sm:w-48"
      >
        <img
          src="/profile/leadership.jpg"
          alt="Leadership experience"
          className="h-full w-full object-cover"
        />

        <div className="absolute bottom-2 left-2 rounded-full bg-zinc-950/80 px-2 py-1 text-[10px] font-bold text-white backdrop-blur">
          SSG • LEADERSHIP
        </div>
      </motion.div>

      {/* Sticker */}
      <motion.div
        animate={{
          rotate: [8, 12, 8],
          y: [0, -6, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
        className="absolute right-[3%] bottom-[10%] z-40 flex h-24 w-24 rotate-[8deg] items-center justify-center rounded-full border-4 border-zinc-950 bg-yellow-300 p-3 text-center text-xs font-black uppercase leading-tight text-zinc-950 shadow-xl"
      >
        LET'S
        <br />
        BUILD
        <br />
        SOMETHING!
      </motion.div>

      {/* Tiny decorative stickers */}
      <div className="absolute left-[7%] top-[5%] text-4xl text-fuchsia-400">
        ✦
      </div>

      <div className="absolute bottom-[3%] right-[30%] text-3xl text-violet-400">
        +
      </div>

      <div className="absolute right-[20%] top-[42%] text-2xl text-pink-400">
        ●
      </div>
    </div>
  );
}

export default FloatingCollage;