import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import eventRoutes from "./routes/events.js";
import userRoutes from "./routes/users.js";

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MongoDB Connection
mongoose.connect("mongodb://localhost:27017/dynamicEventScheduler", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));

// ✅ Default Route
app.get("/", (req, res) => {
  res.send("Welcome to Dynamic Event Scheduler API");
});

// ✅ Routes
app.use("/api/events", eventRoutes);
app.use("/api/users", userRoutes);

// ✅ Start Server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
