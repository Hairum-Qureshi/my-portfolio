import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./Home";
import Project from "./pages/Project";

export default function App() {
	return (
		<Routes>
			<Route path="/" element={<Home />} />
			<Route path="/projects/:project-name" element={<Project />} />
			<Route path="*" element={<Navigate to="/" replace />} />
		</Routes>
	);
}
