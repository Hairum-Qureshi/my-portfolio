import { useParams } from "react-router-dom";

export default function Project() {
	const { "project-name": projectName } = useParams();

	return (
		<section className="min-h-screen px-5 py-10 text-slate-300 sm:px-8">
			<h1 className="text-4xl font-bold text-center">{projectName}</h1>
		</section>
	);
}
