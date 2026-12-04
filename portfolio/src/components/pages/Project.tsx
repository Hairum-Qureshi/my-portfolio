import { Navigate, useParams } from "react-router-dom";
import type { MDXContent } from "mdx/types";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { HashLink } from "react-router-hash-link";
import { useEffect } from "react";

const projects = import.meta.glob<MDXContent>("../projects/*.mdx", {
	eager: true,
	import: "default"
});

export default function Project() {
	const { "project-name": projectName } = useParams();
	
	useEffect(() => {
		window.scrollTo(0, 0);
	}, [projectName]);

	const MDX_PROJECT_FILES = [
		"anonymous-notes",
		"career-helpi",
		"case-by-case",
		"developer-showcase",
		"diary-app",
		"discord-bot",
		"divvy-up",
		"freelance-dev",
		"halalsters",
		"novice-ink-writers-club",
		"sa-accounting-and-tax-solutions",
		"taleweaver"
	];

	if (projectName && !MDX_PROJECT_FILES.includes(projectName))
		return <Navigate to="/" replace />;

	const Project = projects[`../projects/${projectName}.mdx`];

	return (
		<section className="relative min-h-screen overflow-hidden bg-gray-950 px-5 py-8 text-slate-300 sm:px-8 sm:py-12">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_top,rgba(14,165,233,0.12),transparent_65%)]"
			/>
			<div className="relative mx-auto max-w-6xl">
				<HashLink
					to="/#projects"
					className="group inline-flex items-center gap-2 rounded-md font-mono text-sm text-slate-400 transition-colors hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
				>
					<ArrowLeft
						className="size-4 transition-transform group-hover:-translate-x-1"
						aria-hidden="true"
					/>
					Back to projects
				</HashLink>

				<div className="mt-10 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 shadow-[0_24px_80px_-32px_rgba(0,0,0,0.8)] sm:mt-14">
					<div className="flex items-center justify-between border-b border-slate-800 px-6 py-4 sm:px-8">
						<span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-sky-400">
							Project showcase
						</span>
						<ArrowUpRight
							className="size-4 text-slate-600"
							aria-hidden="true"
						/>
					</div>
					<article
						className="prose prose-invert w-full max-w-none px-6 py-8 sm:px-8 sm:py-12
						prose-headings:font-bayon prose-headings:font-normal prose-headings:tracking-wide prose-headings:text-slate-100
						prose-h1:mb-3 prose-h1:text-5xl prose-h1:leading-none prose-h1:text-sky-300 sm:prose-h1:text-6xl
						prose-h2:mt-14 prose-h2:border-b prose-h2:border-slate-800 prose-h2:pb-3 prose-h2:text-3xl
						prose-h3:mt-9 prose-h3:text-2xl prose-h3:text-sky-200
						prose-p:font-pangolin prose-p:text-base prose-p:leading-8 prose-p:text-slate-300 sm:prose-p:text-lg
						prose-a:font-medium prose-a:text-sky-400 prose-a:decoration-sky-500/40 prose-a:underline-offset-4 hover:prose-a:text-sky-300
						prose-strong:text-slate-100
						prose-li:font-pangolin prose-li:leading-8 prose-li:text-slate-300 prose-li:marker:text-sky-500
						prose-hr:border-slate-800 prose-img:rounded-xl
						prose-pre:overflow-x-auto prose-pre:rounded-xl prose-pre:border prose-pre:border-slate-800 prose-pre:bg-slate-950 prose-pre:text-sm
						prose-code:text-sky-200
						prose-blockquote:border-sky-500 prose-blockquote:text-slate-400
						prose-table:my-0 prose-table:min-w-full prose-table:text-left prose-table:text-sm
						prose-thead:border-slate-700 prose-th:whitespace-nowrap prose-th:px-4 prose-th:py-3 prose-th:font-mono prose-th:text-xs prose-th:uppercase prose-th:tracking-wider prose-th:text-sky-300
						prose-tr:border-slate-800 prose-td:px-4 prose-td:py-3 prose-td:align-top prose-td:text-slate-300"
					>
						{Project && (
							<Project
								components={{
									table: props => (
										<div className="my-8 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/60">
											<table {...props} />
										</div>
									)
								}}
							/>
						)}
					</article>
				</div>
			</div>
		</section>
	);
}
