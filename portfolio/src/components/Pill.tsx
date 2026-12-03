import type { JSX } from "react/jsx-runtime";

export default function Pill({
	tailwindColor,
	icon,
	skillData
}: {
	tailwindColor: string;
	icon: JSX.Element;
	skillData: string;
}) {
	return (
		<div
			className="
        group inline-flex items-center gap-3
        rounded-full
        border border-slate-700/60
        bg-slate-800/50
        px-6 py-2.5
        text-sm font-medium text-slate-300 sm:text-base
        shadow-sm
        transition-all duration-200
        hover:border-slate-600
        hover:bg-slate-800
        hover:text-white
        hover:shadow-md
      "
		>
			<span
				className={`
          flex items-center justify-center
          text-base sm:text-lg
          transition-transform duration-200
          group-hover:scale-110
          ${tailwindColor}
        `}
			>
				{icon}
			</span>

			<span className="font-pangolin">{skillData}</span>
		</div>
	);
}
