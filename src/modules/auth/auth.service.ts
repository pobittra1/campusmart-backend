import { auth } from "../../app/lib/auth";
import { prisma } from "../../app/lib/prisma";
import { UserRole, UserStatus } from "../../generated/prisma/enums";

interface IRegisterStudentPayload {
  name: string;
  email: string;
  password: string;
  campusId: string;
}

const registerStudent = async (payload: IRegisterStudentPayload) => {
  const { name, email, password, campusId } = payload;

  if (!campusId) {
    throw new Error("Campus ID is required for student registration!");
  }
  // Check whether the selected campus exists and is active.
  const campus = await prisma.campus.findUnique({
    where: { id: campusId },
  });

  if (!campus || !campus.isActive) {
    throw new Error("Invalid or inactive campus!");
  }

  const data = await auth.api.signUpEmail({
    body: {
      name,
      email,
      password,
      campusId,
    },
  });

  if (!data.user) {
    throw new Error("Failed to register student!");
  }

  return data;
};

interface ILogInUser {
  email: string;
  password: string;
}
const logInUser = async (payload: ILogInUser) => {
  const { email, password } = payload;

  const data = await auth.api.signInEmail({
    body: {
      email,
      password,
    },
  });
  if (data.user.status === UserStatus.BLOCKED) {
    throw new Error("You have been blocked !");
  }
  if (data.user.status === UserStatus.DELETED) {
    throw new Error("You account has been deleted !");
  }
  if (data.user.role === UserRole.STUDENT && !data.user.campusId) {
    throw new Error("Please verify your campus");
  }
  return data.user;
};
export const authService = {
  registerStudent,
  logInUser,
};
