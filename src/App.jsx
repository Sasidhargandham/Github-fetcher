import { useState } from "react";

export default function App() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchGitHubUser = async () => {
    if (!username.trim()) {
      setError("Please enter a username.");
      setUserData(null);
      return;
    }

    setLoading(true);
    setError("");
    setUserData(null);

    try {
      const response = await fetch(`https://api.github.com/users/${username}`);
      if (!response.ok) throw new Error("User not found");

      const data = await response.json();
      setUserData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-white p-6">
      <h1 className="text-3xl font-bold mb-6">🔍 GitHub Profile Fetcher</h1>

      <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md mb-6">
        <input
          type="text"
          placeholder="Enter GitHub username..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="flex-1 px-4 py-2 rounded-lg border border-gray-700 bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <button
          onClick={fetchGitHubUser}
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition"
        >
          {loading ? "Fetching..." : "Fetch"}
        </button>
      </div>

      {error && <p className="text-red-400">{error}</p>}

      {userData && (
        <div className="w-full max-w-md bg-gray-900 p-6 rounded-2xl shadow-lg mt-4">
          <div className="flex items-center gap-4">
            <img
              src={userData.avatar_url}
              alt={userData.login}
              className="w-20 h-20 rounded-full border-2 border-blue-500"
            />
            <div>
              <h2 className="text-xl font-semibold">{userData.name || "No Name"}</h2>
              <p className="text-gray-400">@{userData.login}</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 text-center">
            <div>
              <p className="font-semibold">{userData.public_repos}</p>
              <p className="text-gray-400 text-sm">Repos</p>
            </div>
            <div>
              <p className="font-semibold">{userData.followers}</p>
              <p className="text-gray-400 text-sm">Followers</p>
            </div>
            <div>
              <p className="font-semibold">{userData.following}</p>
              <p className="text-gray-400 text-sm">Following</p>
            </div>
          </div>

          {userData.bio && <p className="mt-4 text-gray-300">{userData.bio}</p>}

          <a
            href={userData.html_url}
            target="_blank"
            rel="noreferrer"
            className="block mt-4 text-blue-400 hover:underline"
          >
            Visit Profile →
          </a>
        </div>
      )}
    </div>
  );
}
