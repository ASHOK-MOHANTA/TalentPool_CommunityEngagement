// src/pages/MyProjects.jsx
import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import useAxios from "../hooks/useAxios";
import ProjectCard from "../components/ProjectCard";

export default function MyProjects() {
  const { user } = useContext(AuthContext);
  const [projects, setProjects] = useState([]);
  const axios = useAxios();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        // 🔹 Backend should filter by userId
        const res = await axios.get(`/projects?userId=${user._id}`);
        setProjects(res.data);
      } catch (err) {
        console.error("Error fetching my projects:", err);
      }
    };
    fetchProjects();
  }, [axios, user]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">My Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.length > 0 ? (
          projects.map((p) => (
            <ProjectCard key={p._id} project={p} onSelect={() => {}} />
          ))
        ) : (
          <p className="text-gray-500">No projects found.</p>
        )}
      </div>
    </div>
  );
}
