export default function About() {
	return (
		<div
			id="about"
			className="flex h-auto overflow-hidden from-gray-800 to-black"
		>
			<div className="flex w-full min-h-0 flex-col p-5 text-slate-300">
				<div className="flex items-center w-full justify-center">
					<h2 className="text-4xl font-semibold uppercase my-4 font-bayon text-shadow-[0_0_10px_#06b6d4,0_0_25px_#06b6d4]">
						About
					</h2>
					<div className="h-1 bg-sky-200 w-full mx-3 items-center border border-sky-200 shadow-[0_0_10px_#06b6d4,0_0_25px_#06b6d4]" />
				</div>
				<div className="relative min-h-0 flex-1">
					<div className="h-full overflow-y-auto custom-scrollbar pr-4">
						<div>
							<p className="text-lg font-pangolin font-semibold">
								Hi, I'm Hairum, a full-stack developer and computer science
								graduate student who enjoys building applications and
								understanding how the pieces behind them fit together.
								<br />
								<br />
								When I'm not busy with school, work, or life's other
								responsibilities, you'll probably find me in my bedroom well
								past midnight, working on a personal project I told myself I'd
								stop working on hours ago. When it comes to programming,
								curiosity has a funny way of turning into determination.
								<br />
								<br />I enjoy challenging myself and exploring unfamiliar
								technologies, whether that means learning a new programming
								language, experimenting with a backend framework, or figuring
								out why something that
								<em> should</em> work refuses to cooperate. Sometimes, all it
								takes is one interesting idea to turn an ordinary evening into
								an unexpectedly long night of programming.
								<br />
								<br />
								I graduated from the University of Delaware with a B.S. in
								Computer Science as a first-generation college student, and I'm
								currently pursuing my graduate studies at UD in Computer and
								Information Sciences, focusing on software engineering.
								<br />
								<br />
								While I enjoy full-stack development, I've developed a
								particular interest in backend engineering — designing APIs,
								working with databases, and exploring application architecture.
								I primarily work with TypeScript, React, NestJS, MongoDB, and
								PostgreSQL. There's something satisfying about building the
								parts of an application that users might never see but depend on
								every time they use it.
								<br />
								<br />
								Outside of programming, I enjoy reading, writing, practicing
								Urdu, collecting foreign currency, and occasionally revisiting
								hobbies like astrophotography and badminton. And, of course,
								sometimes I actually remember to get some sleep.
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
