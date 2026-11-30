
import { useState } from "react";

function App() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const addContact = (e) => {
    e.preventDefault();

    const newContact = {
      id: Date.now(),
      name,
      email,
      phone,
      favorite: false,
    };

    setContacts([...contacts, newContact]);

    setName("");
    setEmail("");
    setPhone("");
  };

  const deleteContact = (id) => {
    setContacts(contacts.filter((contact) => contact.id !== id));
  };

  const toggleFavorite = (id) => {
    setContacts(
      contacts.map((contact) =>
        contact.id === id
          ? { ...contact, favorite: !contact.favorite }
          : contact
      )
    );
  };

  const editContact = (contact) => {
    const newName = prompt("Enter new name:", contact.name);
    if (newName === null || !newName.trim()) return;

    const newEmail = prompt("Enter new email:", contact.email);
    if (newEmail === null) return;

    const newPhone = prompt("Enter new phone:", contact.phone);
    if (newPhone === null) return;

    setContacts(
      contacts.map((item) =>
        item.id === contact.id
          ? {
              ...item,
              name: newName,
              email: newEmail,
              phone: newPhone,
            }
          : item
      )
    );
  };

  return (
    <div>
      <h1>Contact Management App</h1>

      <h2>Add New Contact</h2>

      <form onSubmit={addContact}>
        <label>Name:</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <br />

        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br />

        <label>Phone:</label>
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
        <br />

        <button type="submit">Add</button>
      </form>

      <h2>Contacts</h2>

      <ul>
        {contacts.map((contact) => (
          <li key={contact.id}>
            <h3>
              {contact.name} {contact.favorite && "⭐"}
            </h3>

            <p>Email: {contact.email}</p>
            <p>Phone: {contact.phone}</p>

            <button onClick={() => toggleFavorite(contact.id)}>
              {contact.favorite ? "Unfavorite" : "Favorite"}
            </button>

            <button onClick={() => editContact(contact)}>
              Edit
            </button>

            <button onClick={() => deleteContact(contact.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
