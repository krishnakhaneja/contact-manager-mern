import { useEffect, useState } from "react";
import axios from "axios";

const API = "https://contact-manager-mern-i707.onrender.com";


const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #f0f2f5;
    min-height: 100vh;
  }

  :root {
    --blue: #2563eb;
    --blue-dark: #1d4ed8;
    --blue-light: #eff6ff;
    --blue-glow: rgba(37,99,235,0.15);
    --red: #ef4444;
    --red-light: #fef2f2;
    --amber: #f59e0b;
    --amber-light: #fffbeb;
    --text: #0f172a;
    --text-muted: #64748b;
    --border: #e2e8f0;
    --white: #ffffff;
    --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
    --shadow-md: 0 4px 16px rgba(0,0,0,0.08), 0 2px 6px rgba(0,0,0,0.04);
    --shadow-lg: 0 10px 40px rgba(0,0,0,0.1), 0 4px 12px rgba(0,0,0,0.05);
    --radius: 14px;
    --radius-sm: 8px;
  }

  .navbar {
    background: rgba(255,255,255,0.85);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
    position: sticky;
    top: 0;
    z-index: 100;
    padding: 0 40px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .navbar-brand {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .navbar-logo {
    width: 34px;
    height: 34px;
    background: var(--blue);
    border-radius: 9px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 8px var(--blue-glow);
  }

  .navbar-logo svg {
    width: 18px;
    height: 18px;
    fill: white;
  }

  .navbar-name {
    font-family: 'Sora', sans-serif;
    font-weight: 700;
    font-size: 17px;
    color: var(--text);
    letter-spacing: -0.3px;
  }

  .navbar-badge {
    font-size: 11px;
    font-weight: 600;
    background: var(--blue-light);
    color: var(--blue);
    padding: 3px 9px;
    border-radius: 20px;
    letter-spacing: 0.3px;
  }

  .page-wrapper {
    max-width: 780px;
    margin: 0 auto;
    padding: 48px 24px 80px;
  }

  .hero {
    text-align: center;
    margin-bottom: 40px;
    animation: fadeUp 0.5s ease both;
  }

  .hero h1 {
    font-family: 'Sora', sans-serif;
    font-size: 36px;
    font-weight: 700;
    color: var(--text);
    letter-spacing: -1px;
    line-height: 1.2;
  }

  .hero h1 span {
    color: var(--blue);
  }

  .hero p {
    margin-top: 10px;
    color: var(--text-muted);
    font-size: 15.5px;
    font-weight: 400;
  }

  .form-card {
    background: var(--white);
    border-radius: var(--radius);
    box-shadow: var(--shadow-md);
    padding: 32px;
    margin-bottom: 32px;
    border: 1px solid var(--border);
    animation: fadeUp 0.5s 0.1s ease both;
    transition: box-shadow 0.2s ease;
  }

  .form-card:hover {
    box-shadow: var(--shadow-lg);
  }

  .form-card-header {
    margin-bottom: 22px;
  }

  .form-card-header h2 {
    font-family: 'Sora', sans-serif;
    font-size: 16px;
    font-weight: 600;
    color: var(--text);
    letter-spacing: -0.2px;
  }

  .form-card-header p {
    font-size: 13.5px;
    color: var(--text-muted);
    margin-top: 3px;
  }

  .form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    margin-bottom: 14px;
  }

  .form-grid .full-width {
    grid-column: 1 / -1;
  }

  .input-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .input-label {
    font-size: 12.5px;
    font-weight: 600;
    color: var(--text);
    letter-spacing: 0.2px;
    text-transform: uppercase;
  }

  .input-field {
    padding: 11px 14px;
    border-radius: var(--radius-sm);
    border: 1.5px solid var(--border);
    font-size: 14px;
    font-family: 'DM Sans', sans-serif;
    color: var(--text);
    background: #fafbfc;
    transition: all 0.18s ease;
    outline: none;
    width: 100%;
  }

  .input-field::placeholder {
    color: #94a3b8;
  }

  .input-field:focus {
    border-color: var(--blue);
    background: var(--white);
    box-shadow: 0 0 0 3px var(--blue-glow);
  }

  .form-actions {
    display: flex;
    gap: 10px;
    justify-content: flex-end;
    margin-top: 18px;
  }

  .btn {
    padding: 10px 22px;
    border: none;
    border-radius: var(--radius-sm);
    font-size: 14px;
    font-weight: 600;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all 0.18s ease;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    letter-spacing: 0.1px;
  }

  .btn-primary {
    background: var(--blue);
    color: white;
    box-shadow: 0 2px 10px var(--blue-glow);
  }

  .btn-primary:hover {
    background: var(--blue-dark);
    box-shadow: 0 4px 18px rgba(37,99,235,0.3);
    transform: translateY(-1px);
  }

  .btn-primary:active { transform: translateY(0); }

  .btn-ghost {
    background: transparent;
    color: var(--text-muted);
    border: 1.5px solid var(--border);
  }

  .btn-ghost:hover {
    background: #f8fafc;
    color: var(--text);
    border-color: #cbd5e1;
  }

  .btn-edit {
    padding: 6px 14px;
    background: var(--amber-light);
    color: #92400e;
    border: 1.5px solid #fde68a;
    border-radius: 6px;
    font-size: 12.5px;
    font-weight: 600;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all 0.16s ease;
  }

  .btn-edit:hover {
    background: #fef3c7;
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(245,158,11,0.2);
  }

  .btn-delete {
    padding: 6px 14px;
    background: var(--red-light);
    color: #991b1b;
    border: 1.5px solid #fecaca;
    border-radius: 6px;
    font-size: 12.5px;
    font-weight: 600;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all 0.16s ease;
  }

  .btn-delete:hover {
    background: #fee2e2;
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(239,68,68,0.2);
  }

  .contacts-card {
    background: var(--white);
    border-radius: var(--radius);
    box-shadow: var(--shadow-md);
    border: 1px solid var(--border);
    overflow: hidden;
    animation: fadeUp 0.5s 0.2s ease both;
  }

  .contacts-header {
    padding: 20px 28px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .contacts-header h2 {
    font-family: 'Sora', sans-serif;
    font-size: 15.5px;
    font-weight: 600;
    color: var(--text);
    letter-spacing: -0.2px;
  }

  .count-chip {
    font-size: 12px;
    font-weight: 700;
    background: var(--blue-light);
    color: var(--blue);
    padding: 3px 10px;
    border-radius: 20px;
  }

  .contact-row {
    display: flex;
    align-items: center;
    padding: 16px 28px;
    border-bottom: 1px solid #f1f5f9;
    transition: background 0.15s ease;
    animation: fadeIn 0.3s ease both;
  }

  .contact-row:last-child { border-bottom: none; }

  .contact-row:hover { background: #fafcff; }

  .contact-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: var(--blue-light);
    color: var(--blue);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Sora', sans-serif;
    font-weight: 700;
    font-size: 15px;
    flex-shrink: 0;
    margin-right: 16px;
    letter-spacing: -0.5px;
  }

  .contact-info { flex: 1; min-width: 0; }

  .contact-name {
    font-family: 'Sora', sans-serif;
    font-weight: 600;
    font-size: 14.5px;
    color: var(--text);
    letter-spacing: -0.2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .contact-meta {
    display: flex;
    gap: 16px;
    margin-top: 3px;
    flex-wrap: wrap;
  }

  .contact-meta span {
    font-size: 13px;
    color: var(--text-muted);
    display: flex;
    align-items: center;
    gap: 5px;
  }

  .contact-meta svg {
    width: 12px;
    height: 12px;
    opacity: 0.6;
  }

  .contact-actions {
    display: flex;
    gap: 8px;
    flex-shrink: 0;
    margin-left: 16px;
  }

  .empty-state {
    text-align: center;
    padding: 64px 24px;
  }

  .empty-icon {
    width: 64px;
    height: 64px;
    background: var(--blue-light);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 16px;
  }

  .empty-icon svg {
    width: 28px;
    height: 28px;
    stroke: var(--blue);
    fill: none;
    stroke-width: 1.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .empty-state h3 {
    font-family: 'Sora', sans-serif;
    font-size: 16px;
    font-weight: 600;
    color: var(--text);
    margin-bottom: 6px;
  }

  .empty-state p {
    font-size: 14px;
    color: var(--text-muted);
    max-width: 260px;
    margin: 0 auto;
    line-height: 1.6;
  }

  .editing-banner {
    background: linear-gradient(135deg, #eff6ff, #dbeafe);
    border: 1.5px solid #bfdbfe;
    border-radius: var(--radius-sm);
    padding: 10px 16px;
    margin-bottom: 18px;
    font-size: 13.5px;
    color: #1d4ed8;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
`;

function App() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchContacts = async () => {
    const res = await axios.get(API + "/contacts");
    setContacts(res.data);
  };

  useEffect(() => { fetchContacts(); }, []);

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.phone) {
      alert("Please fill all fields");
      return;
    }
    if (editingId) {
      await axios.put(API + "/contacts/" + editingId, form);
      setEditingId(null);
    } else {
      await axios.post(API + "/contacts", form);
    }
    setForm({ name: "", email: "", phone: "" });
    fetchContacts();
  };

  const deleteContact = async (id) => {
    await axios.delete(API + "/contacts/" + id);
    fetchContacts();
  };

  const editContact = (c) => {
    setForm(c);
    setEditingId(c._id);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({ name: "", email: "", phone: "" });
  };

  const getInitials = (name) =>
    name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();

  const avatarColors = [
    { bg: "#eff6ff", color: "#2563eb" },
    { bg: "#f0fdf4", color: "#16a34a" },
    { bg: "#fdf4ff", color: "#9333ea" },
    { bg: "#fff7ed", color: "#ea580c" },
    { bg: "#f0fdfa", color: "#0d9488" },
  ];

  const getAvatarColor = (name) =>
    avatarColors[(name.charCodeAt(0) || 0) % avatarColors.length];

  return (
    <>
      <style>{globalStyles}</style>

      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-brand">
          <div className="navbar-logo">
            <svg viewBox="0 0 20 20"><path d="M10 10a4 4 0 100-8 4 4 0 000 8zm-7 8a7 7 0 1114 0H3z"/></svg>
          </div>
          <span className="navbar-name">ContactVault</span>
        </div>
        <span className="navbar-badge">MERN Stack</span>
      </nav>

      <div className="page-wrapper">

        {/* Hero */}
        <div className="hero">
          <h1>Manage Your <span>Contacts</span><br/>Effortlessly</h1>
          <p>Store, edit, and organize all your contacts in one clean place.</p>
        </div>

        {/* Form Card */}
        <div className="form-card">
          <div className="form-card-header">
            <h2>{editingId ? "Edit Contact" : "Add New Contact"}</h2>
            <p>{editingId ? "Update the details below and save." : "Fill in the details to add a new contact."}</p>
          </div>

          {editingId && (
            <div className="editing-banner">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              Editing mode — changes will update the existing contact.
            </div>
          )}

          <div className="form-grid">
            <div className="input-group full-width">
              <label className="input-label">Full Name</label>
              <input
                className="input-field"
                placeholder="e.g. Riya Sharma"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="input-group">
              <label className="input-label">Email Address</label>
              <input
                className="input-field"
                placeholder="e.g. riya@email.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="input-group">
              <label className="input-label">Phone Number</label>
              <input
                className="input-field"
                placeholder="e.g. +91 98765 43210"
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
              />
            </div>
          </div>

          <div className="form-actions">
            {editingId && (
              <button className="btn btn-ghost" onClick={cancelEdit}>Cancel</button>
            )}
            <button className="btn btn-primary" onClick={handleSubmit}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                {editingId
                  ? <><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></>
                  : <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>
                }
              </svg>
              {editingId ? "Save Changes" : "Add Contact"}
            </button>
          </div>
        </div>

        {/* Contacts List */}
        <div className="contacts-card">
          <div className="contacts-header">
            <h2>Saved Contacts</h2>
            <span className="count-chip">{contacts.length} {contacts.length === 1 ? "contact" : "contacts"}</span>
          </div>

          {contacts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
              </div>
              <h3>No contacts yet</h3>
              <p>Add your first contact using the form above to get started.</p>
            </div>
          ) : (
            contacts.map(c => {
              const av = getAvatarColor(c.name || "?");
              return (
                <div key={c._id} className="contact-row">
                  <div className="contact-avatar" style={{ background: av.bg, color: av.color }}>
                    {getInitials(c.name)}
                  </div>
                  <div className="contact-info">
                    <div className="contact-name">{c.name}</div>
                    <div className="contact-meta">
                      <span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                        {c.email}
                      </span>
                      <span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.06 11.5 19.79 19.79 0 011 2.96 2 2 0 012.96 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                        {c.phone}
                      </span>
                    </div>
                  </div>
                  <div className="contact-actions">
                    <button className="btn-edit" onClick={() => editContact(c)}>Edit</button>
                    <button className="btn-delete" onClick={() => deleteContact(c._id)}>Delete</button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </>
  );
}

export default App;