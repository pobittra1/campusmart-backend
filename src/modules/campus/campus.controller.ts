/* eslint-disable @typescript-eslint/no-explicit-any */
import { Request, Response } from "express";
import { campusService } from "./campus.service";
import { catchAsync } from "../../shared/catchAsync";
import { sendResponse } from "../../shared/sendResponse";

const createCampus = catchAsync(async (req: Request, res: Response) => {
  const payload = req.body;
  const data = await campusService.createCampus(payload);
  sendResponse(res, {
    httpStatusCode: 201,
    success: true,
    message: "Campus Created successfully !",
    data,
  });
});

const getAllCampuses = catchAsync(async (rq: Request, res: Response) => {
  const campuses = await campusService.getAllCampuses();
  sendResponse(res, {
    httpStatusCode: 201,
    success: true,
    message: "All Campus Retrive successfully !",
    data: campuses,
  });
});
const deleteCampus = catchAsync(async (req: Request, res: Response) => {
  const { campusId } = req.params;
  const campus = await campusService.deleteCampus(campusId as string);
  sendResponse(res, {
    httpStatusCode: 201,
    success: true,
    message: "Campus Delted successfully !",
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
  sendResponse(res, {
    httpStatusCode: 201,
    success: true,
    message: "Campus Updated successfully !",
    data: campus,
  });
});

export const campusController = {
  createCampus,
  getAllCampuses,
  deleteCampus,
  updateCampus,
};
