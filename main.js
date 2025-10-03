document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  const contactList = document.getElementById("contactList");
  const searchInput = document.getElementById("search");

  let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

  function saveContacts() {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }

  function renderContacts(filter = "") {
    contactList.innerHTML = "";
    contacts
      .filter(contact => contact.name.toLowerCase().includes(filter.toLowerCase()))
      .forEach((contact, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
          <div>
            <strong>${contact.name}</strong><br>
            ${contact.phone} | ${contact.email}
          </div>
          <button class="delete" data-index="${index}">Eliminar</button>
        `;
        contactList.appendChild(li);
      });
  }

  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();

    if (name && phone && email) {
      contacts.push({ name, phone, email });
      saveContacts();
      renderContacts();
      contactForm.reset();
    }
  });

  contactList.addEventListener("click", e => {
    if (e.target.classList.contains("delete")) {
      const index = e.target.dataset.index;
      contacts.splice(index, 1);
      saveContacts();
      renderContacts();
    }
  });

  searchInput.addEventListener("input", () => {
    renderContacts(searchInput.value);
  });

  // Render inicial
  renderContacts();
});
