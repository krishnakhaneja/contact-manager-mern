const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://test:test123@cluster0.xkiyux0.mongodb.net/contacts?retryWrites=true&w=majority");


const ContactSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String
});

const Contact = mongoose.model("Contact", ContactSchema);

// GET all contacts
app.get("/contacts", async (req, res) => {
  const contacts = await Contact.find();
  res.json(contacts);
});

// ADD contact
app.post("/contacts", async (req, res) => {
  const contact = new Contact(req.body);
  await contact.save();
  res.json(contact);
});

// DELETE contact
app.delete("/contacts/:id", async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// UPDATE contact
app.put("/contacts/:id", async (req, res) => {
  const updated = await Contact.findByIdAndUpdate(req.params.id, req.body);
  res.json(updated);
});

app.listen(5000, () => console.log("Server running"));
