import { Router } from "express";
import { campusController } from "./campus.controller";

const router = Router();

router.post("/", campusController.createCampus);

export const campusRoutes = router;
