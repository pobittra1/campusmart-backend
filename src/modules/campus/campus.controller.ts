import { Request, Response } from "express";
import { campusService } from "./campus.service";

const createCampus = async (req: Request, res: Response) => {
  const payload = req.body;
  const data = await campusService.createCampus(payload);
  return res.status(201).json({
    success: true,
    message: "Campus created successfully !",
    data,
  });
};

export const campusController = {
  createCampus,
};
