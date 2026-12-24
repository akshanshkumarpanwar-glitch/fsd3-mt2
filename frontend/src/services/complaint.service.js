const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(url, options = {}) {
  const response = await fetch(`${API_URL}${url}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

export const getComplaints = (filters = {}) => {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.append(key, value);
  });
  return request(`/complaints${params.toString() ? `?${params}` : ""}`);
};

export const getComplaint = (id) => request(`/complaints/${id}`);

export const createComplaint = (body) => request("/complaints", {
  method: "POST",
  body: JSON.stringify(body)
});

export const updateComplaint = (id, body) => request(`/complaints/${id}`, {
  method: "PUT",
  body: JSON.stringify(body)
});

export const deleteComplaint = (id) => request(`/complaints/${id}`, {
  method: "DELETE"
});
