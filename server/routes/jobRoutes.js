const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const {
  addJob,
  getJobs,
  updateJob,
  deleteJob,
} = require("../controllers/jobController");

router.post("/", auth, addJob);
router.get("/", auth, getJobs);
router.put("/:id", auth, updateJob);
router.delete("/:id", auth, deleteJob);

module.exports = router;
