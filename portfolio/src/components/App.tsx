import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./Home";
import Project from "./pages/Project";
import MobileNavigation from "./navigation/MobileNavigation";

export default function App() {
	return (
		<>
			<MobileNavigation />
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/projects/:project-name" element={<Project />} />
				<Route path="*" element={<Navigate to="/" replace />} />
			</Routes>
		</>
	);
}
