require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Kết nối MongoDB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ Kết nối MongoDB thành công"))
  .catch((err) => console.error("❌ Lỗi MongoDB:", err));

// Import models
const User = require("./src/models/user");
const Project = require("./src/models/Project");

// Tạo user test
app.get("/create-user", async (req, res) => {
  try {
    const user = new User({
      name: "Nguyen Van A",
      email: "a@example.com",
      password: "123456",
      role: "leader",
      status: "active",
    });
    await user.save();
    res.send(user);
  } catch (err) {
    res.status(500).send(err);
  }
});

// Tạo project test
app.get("/create-project", async (req, res) => {
  try {
    const leader = await User.findOne({ role: "leader" });
    if (!leader) return res.send("Chưa có leader");

    const project = new Project({
      project_name: "Website Cho Thuê Xe",
      description: "Dự án báo cáo môn CSDL tiên tiến",
      start_date: new Date(),
      end_date: new Date("2025-12-31"),
      status: "open",
      leader_id: leader._id,
      members: [leader._id],
    });

    await project.save();
    res.send(project);
  } catch (err) {
    res.status(500).send(err);
  }
});

app.listen(3000, () => {
  console.log("🚀 Server chạy tại http://localhost:3000");
});
