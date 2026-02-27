const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ============================================================
// DATA
// ============================================================

const cardioWarmups = [
  { id: 1, name: "Jumping Jacks", intensity: "Medium", bodyPart: "Full Body", duration: 5, calories: 50 },
  { id: 2, name: "High Knees", intensity: "High", bodyPart: "Lower Body", duration: 3, calories: 40 },
  { id: 3, name: "Butt Kicks", intensity: "Medium", bodyPart: "Lower Body", duration: 3, calories: 35 },
  { id: 4, name: "Mountain Climbers", intensity: "High", bodyPart: "Full Body", duration: 4, calories: 55 },
  { id: 5, name: "Burpees", intensity: "High", bodyPart: "Full Body", duration: 5, calories: 70 },
  { id: 6, name: "Jump Rope", intensity: "Medium", bodyPart: "Full Body", duration: 5, calories: 60 },
  { id: 7, name: "Marching in Place", intensity: "Low", bodyPart: "Lower Body", duration: 3, calories: 15 },
  { id: 8, name: "Side Shuffles", intensity: "Medium", bodyPart: "Lower Body", duration: 3, calories: 30 },
  { id: 9, name: "Box Jumps", intensity: "High", bodyPart: "Lower Body", duration: 4, calories: 50 },
  { id: 10, name: "Skater Jumps", intensity: "High", bodyPart: "Lower Body", duration: 4, calories: 45 },
  { id: 11, name: "Jogging in Place", intensity: "Low", bodyPart: "Full Body", duration: 5, calories: 25 },
  { id: 12, name: "Arm Circles with Steps", intensity: "Low", bodyPart: "Full Body", duration: 3, calories: 15 },
  { id: 13, name: "Star Jumps", intensity: "High", bodyPart: "Full Body", duration: 3, calories: 45 },
  { id: 14, name: "Speed Skips", intensity: "Medium", bodyPart: "Lower Body", duration: 4, calories: 35 },
  { id: 15, name: "Lateral Hops", intensity: "Medium", bodyPart: "Lower Body", duration: 3, calories: 30 },
  { id: 16, name: "Tuck Jumps", intensity: "High", bodyPart: "Full Body", duration: 3, calories: 55 },
  { id: 17, name: "Walking Lunges", intensity: "Medium", bodyPart: "Lower Body", duration: 5, calories: 40 },
  { id: 18, name: "Power Steps", intensity: "Low", bodyPart: "Lower Body", duration: 4, calories: 20 },
];

const stretchingWarmups = [
  { id: 1, name: "Hamstring Stretch", bodyPart: "Lower Body", duration: 3, calories: 10 },
  { id: 2, name: "Quad Stretch", bodyPart: "Lower Body", duration: 3, calories: 10 },
  { id: 3, name: "Shoulder Rolls", bodyPart: "Upper Body", duration: 2, calories: 5 },
  { id: 4, name: "Neck Stretch", bodyPart: "Upper Body", duration: 2, calories: 5 },
  { id: 5, name: "Tricep Stretch", bodyPart: "Upper Body", duration: 2, calories: 5 },
  { id: 6, name: "Chest Opener", bodyPart: "Upper Body", duration: 3, calories: 8 },
  { id: 7, name: "Hip Circles", bodyPart: "Lower Body", duration: 3, calories: 10 },
  { id: 8, name: "Cat-Cow Stretch", bodyPart: "Full Body", duration: 4, calories: 12 },
  { id: 9, name: "Child's Pose", bodyPart: "Full Body", duration: 3, calories: 8 },
  { id: 10, name: "Calf Raises", bodyPart: "Lower Body", duration: 3, calories: 10 },
  { id: 11, name: "Spinal Twist", bodyPart: "Full Body", duration: 3, calories: 8 },
  { id: 12, name: "Ankle Circles", bodyPart: "Lower Body", duration: 2, calories: 5 },
  { id: 13, name: "Wrist Rotations", bodyPart: "Upper Body", duration: 2, calories: 3 },
  { id: 14, name: "Butterfly Stretch", bodyPart: "Lower Body", duration: 4, calories: 10 },
  { id: 15, name: "Side Bend Stretch", bodyPart: "Full Body", duration: 3, calories: 8 },
  { id: 16, name: "Pigeon Pose", bodyPart: "Lower Body", duration: 4, calories: 10 },
  { id: 17, name: "Doorway Chest Stretch", bodyPart: "Upper Body", duration: 3, calories: 5 },
  { id: 18, name: "Standing Toe Touch", bodyPart: "Full Body", duration: 3, calories: 8 },
  { id: 19, name: "Arm Cross Stretch", bodyPart: "Upper Body", duration: 2, calories: 5 },
  { id: 20, name: "Lunge with Twist", bodyPart: "Full Body", duration: 4, calories: 12 },
];

// ============================================================
// ENDPOINTS
// ============================================================

// GET /cardio-warmups
// Query params:
//   intensity (optional): filter by "Low", "Medium", or "High"
//   sort (optional): "name" (ascending) or "duration" (descending)
app.get("/cardio-warmups", (req, res) => {
  let results = [...cardioWarmups];
  const { intensity, sort } = req.query;

  if (intensity) {
    results = results.filter(
      (w) => w.intensity.toLowerCase() === intensity.toLowerCase()
    );
  }

  if (sort === "name") {
    results.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" }));
  } else if (sort === "duration") {
    results.sort((a, b) => b.duration - a.duration);
  }

  res.json(results);
});

// GET /stretching-warmups
// Query params:
//   search (optional): matches name or bodyPart (case-insensitive)
//   page (optional): page number, default 1
//   limit (optional): items per page, default 5
app.get("/stretching-warmups", (req, res) => {
  let results = [...stretchingWarmups];
  const { search, page, limit } = req.query;

  if (search) {
    const searchLower = search.toLowerCase();
    results = results.filter(
      (w) =>
        w.name.toLowerCase().includes(searchLower) ||
        w.bodyPart.toLowerCase().includes(searchLower)
    );
  }

  const pageNum = parseInt(page) || 1;
  const limitNum = parseInt(limit) || 5;
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;
  results = results.slice(startIndex, endIndex);

  res.json(results);
});

// ============================================================
// START SERVER
// ============================================================

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Set B API (Warm-up Exercises) running on port ${PORT}`);
});
