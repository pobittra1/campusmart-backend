/* eslint-disable @typescript-eslint/no-explicit-any */
import { Request, Response } from "express";
import { campusService } from "./campus.service";
import { catchAsync } from "../../shared/catchAsync";

const createCampus = catchAsync(async (req: Request, res: Response) => {
  const payload = req.body;
  const data = await campusService.createCampus(payload);
  return res.status(201).json({
    success: true,
    message: "Campus created successfully !",
    data,
  });
});

const getAllCampuses = catchAsync(async (rq: Request, res: Response) => {
  const campuses = await campusService.getAllCampuses();
  res.status(200).json({
    success: true,
    message: "Get All Campuses successfully !",
    data: campuses,
  });
});
const deleteCampus = catchAsync(async (req: Request, res: Response) => {
  const { campusId } = req.params;
  const campus = await campusService.deleteCampus(campusId as string);
  res.status(200).json({
    success: true,
    message: "Campus deleted successfully !",
    data: campus,
  });
});
const updateCampus = catchAsync(async (req: Request, res: Response) => {
  const { campusId } = req.params;
  const updateData = req.body;
  const campus = await campusService.updateCampus(
    campusId as string,
    updateData,
  );
  res.status(200).json({
    success: true,
    message: "Campus updated successfully !",
    data: campus,
  });
});

export const campusController = {
  createCampus,
  getAllCampuses,
  deleteCampus,
  updateCampus,
};
