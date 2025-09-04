const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

// MongoDB connection (placeholder URI)
mongoose
  .connect(
    "mongodb+srv://siddhant0722_db_user:l2bGhfbrBvrYSpI7@websheetcl.cfyxwoj.mongodb.net/dsawebsheet?retryWrites=true&w=majority&appName=WebsheetCL",
    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }
  )
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

app.get("/", (req, res) => {
  res.send("DSA Websheet API Running");
});

// API routes
app.use("/api/chapters", require("./routes/chapterRoutes"));
app.use("/api/topics", require("./routes/topicRoutes"));
app.use("/api/problems", require("./routes/problemRoutes"));
app.use("/api/users", require("./routes/userRoutes"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
