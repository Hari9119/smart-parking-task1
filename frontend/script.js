const API = "http://localhost:4000/api/auth";

async function register() {
  const name = rname.value;
  const email = remail.value;
  const password = rpassword.value;

  const res = await fetch(`${API}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  });

  const data = await res.json();
  msg.innerText = data.message;
}

async function login() {
  const email = lemail.value;
  const password = lpassword.value;

  const res = await fetch(`${API}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();
  msg.innerText = data.message;

  if (data.token) {
    localStorage.setItem("token", data.token);
  }
}
