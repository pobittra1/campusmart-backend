import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { authService } from "./auth.service";
import { sendResponse } from "../../shared/sendResponse";

const registerStudent = catchAsync(async (req: Request, res: Response) => {
  const payload = req.body;
  const result = await authService.registerStudent(payload);
  sendResponse(res, {
    httpStatusCode: 201,
    success: true,
    message: "Register student successfully !",
    data: result,
  });
});

const logInUser = catchAsync(async (req: Request, res: Response) => {
  const payload = req.body;
  const data = await authService.logInUser(payload);
  sendResponse(res, {
    httpStatusCode: 201,
    success: true,
    message: "User logged in successfully !",
    data,
  });
});

export const authController = {
  registerStudent,
  logInUser,
};
