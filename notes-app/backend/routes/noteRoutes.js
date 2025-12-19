const router = require("express").Router();
const auth = require("../middleware/auth");
const { getNotes, addNote, deleteNote } = require("../controllers/noteController");

router.get("/", auth, getNotes);
router.post("/", auth, addNote);
router.delete("/:id", auth, deleteNote);

module.exports = router;
