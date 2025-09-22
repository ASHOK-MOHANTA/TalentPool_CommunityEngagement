// src/components/ProjectCard.jsx
import React, { useState, useContext } from "react";
import useAxios from "../hooks/useAxios";
import { AuthContext } from "../context/AuthContext";

export default function ProjectCard({ project, onSelect, selected, onUpdated }) {
  const axios = useAxios();
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  // ✅ Check if current user is a collaborator
  const isMember = () => {
    if (!project?.collaborators) return false;
    return project.collaborators.some((c) => {
      if (typeof c === "string" || typeof c === "number")
        return String(c) === String(user?._id);
      return String(c._id || c.id) === String(user?._id);
    });
  };

  const handleJoin = async (e) => {
    e.stopPropagation();
    if (!user) {
      alert("Please login to join projects.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`/projects/${project._id}/join`);
      onUpdated?.();
    } catch (err) {
      console.error("Join error:", err);
      alert(err.response?.data?.message || "Failed to join project");
    } finally {
      setLoading(false);
    }
  };

  const handleLeave = async (e) => {
    e.stopPropagation();
    if (!user) {
      alert("Please login to leave projects.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`/projects/${project._id}/leave`);
      onUpdated?.();
    } catch (err) {
      console.error("Leave error:", err);
      alert(err.response?.data?.message || "Failed to leave project");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={() => onSelect?.(project)}
      className={`cursor-pointer p-4 rounded-xl shadow hover:shadow-lg transition flex flex-col justify-between ${
        selected ? "ring-2 ring-blue-300" : ""
      } bg-white dark:bg-gray-800 dark:text-white`}
    >
      <div>
        <h3 className="text-lg font-semibold">{project.title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-300 mt-1 line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mt-3 text-sm">
          <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full">
            {project.status || "Active"}
          </span>
          <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full">
            {Array.isArray(project.requiredSkills)
              ? project.requiredSkills.join(", ")
              : project.requiredSkills}
          </span>
          <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full">
            {project.deadline
              ? new Date(project.deadline).toLocaleDateString()
              : "No deadline"}
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-gray-600 dark:text-gray-300">
          <strong>{project.collaborators?.length ?? 0}</strong> collaborators
        </div>

        <div className="flex items-center gap-2">
          {isMember() ? (
            <button
              onClick={handleLeave}
              disabled={loading}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-md text-sm"
            >
              {loading ? "Processing..." : "Leave"}
            </button>
          ) : (
            <button
              onClick={handleJoin}
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-sm"
            >
              {loading ? "Processing..." : "Join"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
