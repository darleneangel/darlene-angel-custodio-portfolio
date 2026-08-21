import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function AnimatedStat({ value, suffix = "", label }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1000;
    const increment = value / (duration / 30);

    const timer = setInterval(() => {
      start += increment;

      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 30);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group rounded-3xl border border-zinc-200 bg-white p-6 transition-all hover:shadow-xl hover:shadow-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:shadow-black/20"
    >
      <div className="text-4xl font-black tracking-tight text-zinc-950 dark:text-white">
        {count}
        {suffix}
      </div>

      <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
        {label}
      </p>

      <div className="mt-5 h-1 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "75%" }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="h-full rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400"
        />
      </div>
    </motion.div>
  );
}

export default AnimatedStat;