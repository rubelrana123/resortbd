import {
  LuBuilding2,
  LuHeadphones,
  LuUsers,
  LuEye,
} from "react-icons/lu";
import { statsItems } from "./boardData";

const iconMap = {
  visitors: LuEye,
  properties: LuBuilding2,
  customers: LuUsers,
  agents: LuHeadphones,
};

export default function BoardStatsBar() {
  return (
    <section className="bg-[#142844] px-5 py-10 sm:px-8 lg:px-[7vw]">
      <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statsItems.map((stat) => {
          const Icon = iconMap[stat.icon as keyof typeof iconMap] ?? LuEye;

          return (
            <div
              key={stat.label}
              className="
                flex items-center gap-4 rounded-[16px]
                border border-white/10 bg-white/5
                px-5 py-5
              "
            >
              <span
                className="
                  flex h-12 w-12 shrink-0 items-center justify-center
                  rounded-full bg-[#1aa6a7]/20 text-[#1aa6a7]
                "
              >
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-2xl font-black text-white">{stat.value}</p>
                <p className="text-sm text-white/60">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
