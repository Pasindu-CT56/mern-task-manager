const API_URL = "/api/tasks";

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }
  return data;
}

export const getTasks = () => request(API_URL);

export const createTask = (task) =>
  request(API_URL, {
    method: "POST",
    body: JSON.stringify(task)
  });

export const updateTask = (id, updates) =>
  request(`${API_URL}/${id}`, {
    method: "PUT",
    body: JSON.stringify(updates)
  });

export const deleteTask = (id) =>
  request(`${API_URL}/${id}`, { method: "DELETE" });
