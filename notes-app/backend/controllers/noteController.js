const Note = require("../models/Note");

exports.getNotes = async (req, res) => {
  const notes = await Note.find({ userId: req.user.id });
  res.json(notes);
};

exports.addNote = async (req, res) => {
  await Note.create({
    userId: req.user.id,
    title: req.body.title,
    content: req.body.content
  });
  res.json({ message: "Note Added" });
};

exports.deleteNote = async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
