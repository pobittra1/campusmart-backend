import { Router } from "express";
import { campusRoutes } from "../../modules/campus/campus.route";

const router = Router();

router.use("/campuses", campusRoutes);

export const indexRoutes = router;
