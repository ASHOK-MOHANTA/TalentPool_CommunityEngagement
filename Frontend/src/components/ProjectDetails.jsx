// src/components/ProjectDetails.jsx
import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import useAxios from "../hooks/useAxios";

export default function ProjectDetails({ projectId, onClose, onUpdated }) {
  const { user } = useContext(AuthContext);
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const axios = useAxios();
  const navigate = useNavigate();

  // Fetch project details
  const fetchProject = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`/projects/${projectId}`);
      setProject(res.data);
    } catch (err) {
      console.error("Error fetching project:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (projectId) fetchProject();
  }, [projectId]);

  // Join project
  const handleJoin = async () => {
    setActionLoading(true);
    try {
      await axios.post(`/projects/${projectId}/join`);
      const res = await axios.get(`/projects/${projectId}`);
      setProject(res.data);
      onUpdated?.(res.data);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to join");
    } finally {
      setActionLoading(false);
    }
  };

  // Leave project
  const handleLeave = async () => {
    setActionLoading(true);
    try {
      await axios.post(`/projects/${projectId}/leave`);
      const res = await axios.get(`/projects/${projectId}`);
      setProject(res.data);
      onUpdated?.(res.data);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to leave");
    } finally {
      setActionLoading(false);
    }
  };

  // Remove collaborator (for project owner)
  const handleRemoveCollaborator = async (collabId) => {
    setActionLoading(true);
    try {
      await axios.post(`/projects/${projectId}/leave`, { userId: collabId });
      const res = await axios.get(`/projects/${projectId}`);
      setProject(res.data);
      onUpdated?.(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to remove collaborator");
    } finally {
      setActionLoading(false);
    }
  };

  if (loading || !project) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
        <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-2xl text-center">
          <p className="text-gray-600">Loading project details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-2xl relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-gray-900"
        >
          ✖
        </button>

        {/* Project Info */}
        <h2 className="text-2xl font-bold mb-2">{project.name}</h2>
        <p className="text-gray-600 mb-4">{project.description}</p>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <h3 className="font-semibold">Required Skills:</h3>
            <div className="flex flex-wrap gap-2 mt-1">
              {(project.requiredSkills || []).map((skill, idx) => (
                <span
                  key={idx}
                  className="bg-gray-200 text-gray-800 px-2 py-1 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold">Deadline:</h3>
            <p className="text-gray-600">
              {new Date(project.deadline).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="mb-4">
          <h3 className="font-semibold">Status:</h3>
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${
              project.status === "Active"
                ? "bg-green-200 text-green-800"
                : project.status === "Pending"
                ? "bg-yellow-200 text-yellow-800"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            {project.status}
          </span>
        </div>

        {/* Collaborators */}
        <div className="mb-4">
          <h3 className="font-semibold">Collaborators:</h3>
          <div className="space-y-2 mt-2">
            {project.collaborators?.length > 0 ? (
              project.collaborators.map((c, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center bg-gray-100 p-2 rounded"
                >
                  <div
                    className="cursor-pointer hover:underline text-blue-600"
                    onClick={() => navigate(`/profile/${c.user?._id}`)} // ✅ clickable profile
                  >
                    <span className="font-semibold">
                      {c.user?.name || "Unknown User"}
                    </span>
                    <span className="text-xs text-gray-500 ml-2">
                      Joined {new Date(c.joinedAt).toLocaleDateString()}
                    </span>
                  </div>

                  {user?.role === "project_owner" &&
                    user?._id !== c.user?._id && (
                      <button
                        onClick={() => handleRemoveCollaborator(c.user?._id)}
                        className="bg-red-500 text-white px-2 py-1 rounded text-xs hover:bg-red-600"
                      >
                        Remove
                      </button>
                    )}
                </div>
              ))
            ) : (
              <p className="text-gray-500">No collaborators yet.</p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          {project.collaborators?.some((c) => c.user?._id === user?._id) ? (
            <button
              onClick={handleLeave}
              disabled={actionLoading}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              {actionLoading ? "Leaving..." : "Leave Project"}
            </button>
          ) : (
            <button
              onClick={handleJoin}
              disabled={actionLoading}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              {actionLoading ? "Joining..." : "Join Project"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
