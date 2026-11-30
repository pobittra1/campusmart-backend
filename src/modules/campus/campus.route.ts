import { Router } from "express";
import { campusController } from "./campus.controller";

const router = Router();

router.get("/", campusController.getAllCampuses);
router.post("/", campusController.createCampus);
router.delete("/:campusId", campusController.deleteCampus);

export const campusRoutes = router;
