import type { JSX } from "react/jsx-runtime";

export default function Squircle({
	text,
	icon
}: {
	text: string;
	icon: JSX.Element;
}) {
	return (
		<div
			className="
                group flex flex-col items-center justify-center gap-2
                w-24 h-24 p-3 rounded-xl
                bg-gradient-to-b from-slate-800/80 to-slate-900/80
                border border-sky-500/20
                shadow-[0_0_15px_rgba(6,182,212,0.08)]
                backdrop-blur-sm
                transition-all duration-300 ease-out
                hover:-translate-y-1
                hover:border-sky-400/60
                hover:shadow-[0_0_20px_rgba(6,182,212,0.25)]
            "
		>
			<div className="text-3xl transition-transform duration-300 group-hover:scale-110">
				{icon}
			</div>

			<p className="font-pangolin text-sm text-center text-slate-300 group-hover:text-white transition-colors">
				{text}
			</p>
		</div>
	);
}
