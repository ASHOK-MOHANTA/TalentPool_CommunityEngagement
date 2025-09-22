// src/pages/Dashboard.jsx
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import ProjectCard from "../components/ProjectCard";
import ProjectChat from "../components/ProjectChat";
import useAxios from "../hooks/useAxios";
import ProjectDetails from "../components/ProjectDetails";

export default function Dashboard() {
  const { user, setUser } = useContext(AuthContext);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [skillFilter, setSkillFilter] = useState("");
  const [projectModalId, setProjectModalId] = useState(null);

  const navigate = useNavigate();
  const axios = useAxios();

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    navigate("/");
  };

  // Fetch projects
  const fetchProjects = async () => {
    try {
      const res = await axios.get("/projects");
      setProjects(res.data);
      if (res.data.length > 0 && !selectedProject) {
        setSelectedProject(res.data[0]);
      }
    } catch (err) {
      console.error("Error fetching projects:", err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Role badge
  const getRoleBadge = (role) => {
    if (!role) return null;
    let color = "bg-gray-200 text-gray-800";
    if (role === "project_owner") color = "bg-blue-200 text-blue-800";
    if (role === "admin") color = "bg-red-200 text-red-800";

    return (
      <span
        className={`ml-2 px-2 py-1 rounded-full text-xs font-semibold ${color}`}
      >
        {role.replace("_", " ")}
      </span>
    );
  };

  // ✅ Improved filtering
  const filteredProjects = projects.filter((p) => {
    // Search by title or description
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      if (
        !(p.title?.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q))
      ) {
        return false;
      }
    }

    // Multi-skill filter
    if (skillFilter.trim()) {
      const filters = skillFilter
        .toLowerCase()
        .split(/[\s,]+/) // split by comma or space
        .filter(Boolean);

      if (filters.length > 0) {
        const skills = Array.isArray(p.requiredSkills)
          ? p.requiredSkills.map((s) => s.toLowerCase())
          : (p.requiredSkills || "")
              .split(",")
              .map((s) => s.trim().toLowerCase());

        // Must match ALL filters
        return filters.every((f) => skills.some((s) => s.includes(f)));
      }
    }

    return true;
  });

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`bg-white shadow-md transition-all duration-300 ${
          sidebarOpen ? "w-64" : "w-16"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <span className={`font-bold text-lg ${!sidebarOpen && "hidden"}`}>
            TalentPool
          </span>
          <button
            className="text-gray-600 hover:text-gray-900"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? "⬅️" : "➡️"}
          </button>
        </div>

        <nav className="mt-6">
          <ul>
            <li
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => navigate("/dashboard")}
            >
              Dashboard
            </li>
            <li
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => navigate("/profile")}
            >
              Profile
            </li>

            {user?.role === "project_owner" && (
              <li
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => navigate("/create-project")}
              >
                Create Project
              </li>
            )}

            {(user?.role === "user" || user?.role === "project_owner") && (
              <>
                <li
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => navigate("/my-projects")}
                >
                  My Projects
                </li>
                <li
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => navigate("/team-members")}
                >
                  Team Members
                </li>
              </>
            )}

            {user?.role === "admin" && (
              <li
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-red-600 font-semibold"
                onClick={() => navigate("/admin")}
              >
                Admin Panel
              </li>
            )}

            <li
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => navigate("/settings")}
            >
              Settings
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        {/* Navbar */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-700 flex items-center">
            Welcome, {user?.name || "User"}
            {getRoleBadge(user?.role)}
          </h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md"
          >
            Logout
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white shadow-md rounded-xl p-6 flex flex-col items-center">
            <h2 className="text-gray-400 text-sm mb-2">Total Projects</h2>
            <p className="text-3xl font-bold text-gray-700">
              {projects.length}
            </p>
          </div>
          <div className="bg-white shadow-md rounded-xl p-6 flex flex-col items-center">
            <h2 className="text-gray-400 text-sm mb-2">
              Active Collaborations
            </h2>
            <p className="text-3xl font-bold text-gray-700">
              {projects.filter((p) => p.status === "Active").length}
            </p>
          </div>
          <div className="bg-white shadow-md rounded-xl p-6 flex flex-col items-center">
            <h2 className="text-gray-400 text-sm mb-2">Pending Requests</h2>
            <p className="text-3xl font-bold text-gray-700">
              {projects.filter((p) => p.status === "Pending").length}
            </p>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="mb-4 flex flex-col md:flex-row gap-3 items-center">
          <input
            type="search"
            placeholder="Search projects by title or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 border rounded-lg p-2"
          />
          <input
            type="text"
            placeholder="Filter by skills (e.g. React, Node)"
            value={skillFilter}
            onChange={(e) => setSkillFilter(e.target.value)}
            className="w-64 border rounded-lg p-2"
          />
          <button
            onClick={() => fetchProjects()}
            className="bg-gray-200 px-3 py-2 rounded hover:bg-gray-300"
          >
            Refresh
          </button>
        </div>

        {/* Projects Grid + Chat */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Projects Grid */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project._id || project.id}
                project={project}
                onSelect={() => {
                  setSelectedProject(project);
                  setProjectModalId(project._id || project.id);
                }}
                selected={selectedProject?._id === project._id}
                onUpdated={() => fetchProjects()}
              />
            ))}
          </div>

          {/* Chat Sidebar */}
          <div className="hidden lg:block w-96">
            {selectedProject ? (
              <ProjectChat
                projectId={selectedProject._id}
                projectName={selectedProject.title}
              />
            ) : (
              <div className="p-4 text-gray-400">
                Select a project to start chatting
              </div>
            )}
          </div>
        </div>

        {/* Project Details Modal */}
        {projectModalId && (
          <ProjectDetails
            projectId={projectModalId}
            onClose={() => setProjectModalId(null)}
            onUpdated={(updatedProject) => {
              fetchProjects();
              setSelectedProject(updatedProject);
              setProjectModalId(null);
            }}
          />
        )}
      </main>
    </div>
  );
}
