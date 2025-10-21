const API_URL = "http://localhost:3000/auth";

export async function signup(data) {
  const res = await fetch(`${API_URL}/signup`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return res.json();
}

export async function signin(data) {
  const res = await fetch(`${API_URL}/signin`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return res.json();
}

export async function signout() {
  const res = await fetch(`${API_URL}/signout`, {
    method: "POST",
    credentials: "include",
  });

  return res.json();
}
