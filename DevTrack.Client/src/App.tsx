
import { Routes, Route } from "react-router-dom";

import MainLayout from "./components/layout/MainLayout";
import ProtectedRoute from "./components/layout/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import KanbanBoard from "./pages/KanbanBoard";
import Tasks from "./pages/Tasks";
import Landing from "./pages/Landing";

function App() {
    return (
        <Routes>
            {/* Public routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected application routes */}
            <Route element={<ProtectedRoute />}>
                <Route element={<MainLayout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/kanban" element={<KanbanBoard />} />
                    <Route path="/tasks" element={<Tasks/>} />
                    <Route path="/projects/:id" element={<ProjectDetails />} />
                </Route>
            </Route>
        </Routes>
    );
}

export default App;
