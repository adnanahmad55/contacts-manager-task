const API = "http://127.0.0.1:8000/api/contacts";

async function loadContacts() {
  const res = await fetch(API);
  const data = await res.json();
  const list = document.getElementById("contactList");
  list.innerHTML = "";

  data.forEach(c => {
    list.innerHTML += `
      <tr>
        <td>${c.name}</td>
        <td>${c.email}</td>
        <td>${c.phone}</td>
        <td>
          <button onclick="deleteContact(${c.id})">Delete</button>
        </td>
      </tr>
    `;
  });
}

document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();


  const nameVal  = document.getElementById("name").value.trim();
  const emailVal = document.getElementById("email").value.trim();
  const phoneVal = document.getElementById("phone").value.trim();

  if (!nameVal || !emailVal || !phoneVal) {
    alert("All fields are required");
    return;
  }

  if (phoneVal.length < 10) {
    alert("Phone must be at least 10 digits");
    return;
  }

  const contact = {
    name: nameVal,
    email: emailVal,
    phone: phoneVal
  };

  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(contact)
  });

  const data = await res.json();

  if (!res.ok) {
    alert(data.detail || "Error adding contact");
    return;
  }

  e.target.reset();
  loadContacts();
});

async function deleteContact(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  loadContacts();
}

loadContacts();
