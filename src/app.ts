import express, { Request, Response } from "express";
import cors from "cors";
import { prisma } from "./app/lib/prisma";
import { indexRoutes } from "./app/routes";
import { authRoutes } from "./modules/auth/auth.route";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// auth management routes
app.use("/auth", authRoutes);
// modules indexx routes
app.use("/api/v1", indexRoutes);
//basic route
app.get("/", async (req: Request, res: Response) => {
  const campus = await prisma.campus.create({
    data: {
      name: "dhaka university",
      code: "DU",
      address: "Dhaka Central",
    },
  });
  res.status(201).json({
    success: true,
    message: "Api is Working !",
    data: campus,
  });
});

export default app;
