const createJournalEntry = async (req, res) => {
  console.log('Body received:', req.body); // 🐞 Add this line to debug

  const { content } = req.body;

  if (!content) {
    return res.status(400).json({ message: "Text is required" });
  }

  // Save to DB...
};
