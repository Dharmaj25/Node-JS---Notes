// 🧾 FILE UPLOAD WITH VALIDATION USING MULTER

// In Express, file uploads cannot be handled by default.
// When a form uses "multipart/form-data", we need a middleware like Multer to process the uploaded file.

// Steps:
// 1️⃣ Install multer (npm install multer)
// 2️⃣ Configure disk storage (to define where & how files are saved)
// 3️⃣ Add validation (like file type or size) using fileFilter and limits
// 4️⃣ Initialize multer with that configuration
// 5️⃣ Use it as a middleware in your route

// -----------------------------------------------------

const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();

// -----------------------------------------------------
// 🗂️ Step 2: Configure disk storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // folder where files will be saved
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + " - " + file.originalname); // unique file name
  }
});

// -----------------------------------------------------
// 🧩 Step 3: Add validation for file type and size
const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2 MB size limit
  fileFilter: (req, file, cb) => {
    const allowedExtensions = /jpg|jpeg|png|gif/;
    const ext = path.extname(file.originalname).toLowerCase();

    if (!allowedExtensions.test(ext)) {
      return cb(new Error("Only image files (jpg, jpeg, png, gif) are allowed!"));
    }

    cb(null, true); // accept file
  }
});

// -----------------------------------------------------
// 🏠 Route to show HTML upload form
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

// -----------------------------------------------------
// 📸 Step 5: File upload route
app.post("/addimage", (req, res, next) => {
  upload.single("profilepic")(req, res, (err) => {
    if (err) {
      // Validation or Multer error
      return res.status(400).json({
        success: false,
        message: err.message, // descriptive error message
      });
    }

    if (!req.file) {
      // No file uploaded
      return res.status(400).json({
        success: false,
        message: "Please upload an image file.",
      });
    }

    // Success response
    res.status(200).json({
      success: true,
      message: "File uploaded successfully!",
      file: req.file, // info about uploaded file
    });
  });
});

// -----------------------------------------------------
app.listen(5000, () => {
  console.log("✅ App listening on port 5000");
});

// -----------------------------------------------------
// 🧠 Notes:
// - req.file → Single uploaded file info (name, path, mimetype, size, etc.)
// - Multer handles all parsing of multipart data automatically
// - fileFilter allows us to reject unwanted file types before saving
// - limits ensures that file size doesn’t exceed the specified value
// - Always handle errors properly to give user a clean response
