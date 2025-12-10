const API_URL = "http://localhost:3000";

export const getUsers = async () => 
  fetch(`${API_URL}/users`).then(res => res.json());

export const createUser = async (user) =>
  fetch(`${API_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  }).then(res => res.json());

export const updateUser = async (id, user) =>
  fetch(`${API_URL}/users/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  }).then(res => res.json());

export const deleteUser = async (id) =>
  fetch(`${API_URL}/users/${id}`, { method: "DELETE" }).then(res => res.json());
