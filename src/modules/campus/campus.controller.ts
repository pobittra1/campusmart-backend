/* eslint-disable @typescript-eslint/no-explicit-any */
import { Request, Response } from "express";
import { campusService } from "./campus.service";

const createCampus = async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    const data = await campusService.createCampus(payload);
    return res.status(201).json({
      success: true,
      message: "Campus created successfully !",
      data,
    });
  } catch (err: any) {
    console.log(err);
    res.status(401).json({
      success: false,
      message: "Campus creating failed !",
      error: err.message,
    });
  }
};

const getAllCampuses = async (rq: Request, res: Response) => {
  try {
    const campuses = await campusService.getAllCampuses();
    res.status(200).json({
      success: true,
      message: "Get All Campuses successfully !",
      data: campuses,
    });
  } catch (err: any) {
    console.log(err);
    res.status(401).json({
      success: false,
      message: "Campus Fetch failed !",
      error: err.message,
    });
  }
};
const deleteCampus = async (req: Request, res: Response) => {
  try {
    const { campusId } = req.params;
    const campus = await campusService.deleteCampus(campusId as string);
    res.status(200).json({
      success: true,
      message: "Campus deleted successfully !",
      data: campus,
    });
  } catch (err: any) {
    console.log(err);
    res.status(401).json({
      success: false,
      message: "Campus delete failed !",
      error: err.message,
    });
  }
};
const updateCampus = async (req: Request, res: Response) => {
  try {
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
  } catch (err: any) {
    console.log(err);
    res.status(401).json({
      success: false,
      message: "Campus update failed !",
      error: err.message,
    });
  }
};

export const campusController = {
  createCampus,
  getAllCampuses,
  deleteCampus,
  updateCampus,
};
