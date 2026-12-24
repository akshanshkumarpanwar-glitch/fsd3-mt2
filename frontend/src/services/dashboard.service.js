const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function getDashboard() {
  const response = await fetch(`${API_URL}/dashboard`);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Unable to load dashboard");
  return data;
}
