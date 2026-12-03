export default function TimelineSection({
	title,
	body
}: {
	title: string;
	body: string;
}) {
	return (
		<div>
			<h4 className="text-lg font-semibold text-white font-pangolin">
				{title}
			</h4>
			<p className="text-base font-normal text-gray-500 dark:text-gray-400 font-pangolin">
				{body}
			</p>
		</div>
	);
}
