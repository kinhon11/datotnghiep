const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: {
    type: String,
    enum: ["admin", "leader", "member"],
    default: "member",
  },
  status: { type: String, enum: ["active", "locked"], default: "active" },
  team_id: { type: mongoose.Schema.Types.ObjectId, ref: "Team" },
});

module.exports = mongoose.model("User", userSchema);
