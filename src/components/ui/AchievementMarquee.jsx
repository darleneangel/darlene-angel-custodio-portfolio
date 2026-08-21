import { marqueeItems } from "../../data/homeData";

function AchievementMarquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div className="relative overflow-hidden border-y border-zinc-200 bg-zinc-950 py-4 text-white dark:border-zinc-800">
      <div className="flex w-max animate-[marquee_25s_linear_infinite]">
        {items.map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="flex items-center"
          >
            <span className="mx-6 text-sm font-bold uppercase tracking-[0.2em] text-zinc-200">
              {item}
            </span>

            <span className="text-fuchsia-400">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AchievementMarquee;