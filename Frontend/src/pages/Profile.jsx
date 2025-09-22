// src/pages/Profile.jsx
import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import useAxios from "../hooks/useAxios";

export default function Profile() {
  const { user, setUser } = useContext(AuthContext);
  const { id } = useParams(); // if present → viewing another user's profile
  const [profile, setProfile] = useState(null);
  const [newSkill, setNewSkill] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const axios = useAxios();
  const navigate = useNavigate();

  // Fetch profile (self or other user)
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        if (id) {
          // Viewing another user's profile
          const res = await axios.get(`/profile/${id}`);
          setProfile(res.data);
        } else {
          // Own profile
          const res = await axios.get(`/profile/me`);
          setProfile(res.data);
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
        setError("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [id, axios]);

  // Add a skill (only self)
  const handleAddSkill = () => {
    if (newSkill.trim() && !profile.skills.includes(newSkill)) {
      setProfile({ ...profile, skills: [...profile.skills, newSkill] });
      setNewSkill("");
    }
  };

  // Remove a skill (only self)
  const handleRemoveSkill = (skill) => {
    setProfile({
      ...profile,
      skills: profile.skills.filter((s) => s !== skill),
    });
  };

  // Save profile changes (only self)
  const handleSave = async () => {
    try {
      const res = await axios.put(`/profile/me`, profile);
      setUser(res.data.user); // update context
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Error updating profile:", err);
      alert("Failed to update profile.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-600">Loading profile...</p>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen">
        <p className="text-red-500">{error || "Profile not found"}</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
        >
          Go Back
        </button>
      </div>
    );
  }

  const isOwnProfile = !id || id === user?._id;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow mt-10">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
      >
        ⬅ Back
      </button>

      <h2 className="text-2xl font-bold mb-4">
        {isOwnProfile ? "My Profile" : `${profile.user?.name}'s Profile`}
      </h2>

      {/* Name & Email */}
      <div className="mb-4">
        <label className="block text-gray-700 font-semibold">Name</label>
        <input
          type="text"
          className="w-full border rounded p-2"
          value={profile.user?.name || ""}
          onChange={(e) =>
            isOwnProfile &&
            setProfile({ ...profile, user: { ...profile.user, name: e.target.value } })
          }
          disabled={!isOwnProfile}
        />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 font-semibold">Email</label>
        <input
          type="email"
          className="w-full border rounded p-2"
          value={profile.user?.email || ""}
          disabled
        />
      </div>

      {/* Bio */}
      <div className="mb-4">
        <label className="block text-gray-700 font-semibold">Bio</label>
        <textarea
          className="w-full border rounded p-2"
          value={profile.bio || ""}
          onChange={(e) =>
            isOwnProfile && setProfile({ ...profile, bio: e.target.value })
          }
          disabled={!isOwnProfile}
        />
      </div>

      {/* Skills */}
      <div className="mb-4">
        <label className="block text-gray-700 font-semibold">Skills</label>
        {isOwnProfile && (
          <div className="flex mb-2">
            <input
              type="text"
              className="flex-1 border rounded-l p-2"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Add a skill"
            />
            <button
              type="button"
              onClick={handleAddSkill}
              className="bg-blue-600 text-white px-4 rounded-r hover:bg-blue-700"
            >
              Add
            </button>
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          {profile.skills?.map((skill, idx) => (
            <span
              key={idx}
              className="bg-gray-200 text-gray-800 px-2 py-1 rounded-full flex items-center gap-1"
            >
              {skill.name || skill}
              {isOwnProfile && (
                <button onClick={() => handleRemoveSkill(skill)}>x</button>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* Portfolio */}
      <div className="mb-4">
        <label className="block text-gray-700 font-semibold">Portfolio Link</label>
        <input
          type="text"
          className="w-full border rounded p-2"
          value={profile.portfolio?.[0]?.url || ""}
          onChange={(e) =>
            isOwnProfile &&
            setProfile({
              ...profile,
              portfolio: [{ ...profile.portfolio[0], url: e.target.value }],
            })
          }
          disabled={!isOwnProfile}
        />
      </div>

      {isOwnProfile ? (
        <button
          onClick={handleSave}
          className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
        >
          Save Changes
        </button>
      ) : (
        <p className="text-gray-500 italic">Viewing collaborator's profile</p>
      )}
    </div>
  );
}
