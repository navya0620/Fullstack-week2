const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    // Every note belongs to one user: this is what keeps notes private
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: [true, "Title is required"], trim: true, maxlength: 100 },
    content: { type: String, trim: true, default: "" },
    pinned: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Note", noteSchema);