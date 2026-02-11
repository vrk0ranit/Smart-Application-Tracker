const Resume = require("../models/Resume");

exports.uploadResume = async (req, res) => {
  const resume = await Resume.create({
    userId: req.userId,
    fileName: req.file.originalname,
    filePath: req.file.path,
  });
  res.json(resume);
};

exports.getResumes = async (req, res) => {
  const resumes = await Resume.find({ userId: req.userId });
  res.json(resumes);
};

exports.deleteResume = async (req, res) => {
  await Resume.findByIdAndDelete(req.params.id);
  res.json({ message: "Resume deleted" });
};
