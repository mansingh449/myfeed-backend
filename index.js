import express from "express";
import cors from "cors";
import postsRoutes from "./src/routes/postsRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/posts", postsRoutes);

const PORT = 4000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
