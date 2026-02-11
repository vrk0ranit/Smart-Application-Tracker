const router = require("express").Router();
const multer = require("multer");
const auth = require("../middleware/authMiddleware");
const {
  uploadResume,
  getResumes,
  deleteResume,
} = require("../controllers/resumeController");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => cb(null, Date.now() + "_" + file.originalname),
});

const upload = multer({ storage });

router.post("/", auth, upload.single("resume"), uploadResume);
router.get("/", auth, getResumes);
router.delete("/:id", auth, deleteResume);

module.exports = router;
