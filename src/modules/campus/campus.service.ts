import { Campus } from "../../generated/prisma/client";
import { prisma } from "../../app/lib/prisma";

const createCampus = async (payload: Campus): Promise<Campus> => {
  const campus = await prisma.campus.create({
    data: payload,
  });

  return campus;
};

const getAllCampuses = async () => {
  const campuses = await prisma.campus.findMany();
  return campuses;
};

const deleteCampus = async (campusId: string) => {
  return await prisma.campus.delete({
    where: {
      id: campusId,
    },
  });
};
const updateCampus = async (campusId: string, updatedData: Partial<Campus>) => {
  return await prisma.campus.update({
    where: {
      id: campusId,
    },
    data: updatedData,
  });
};
export const campusService = {
  createCampus,
  getAllCampuses,
  deleteCampus,
  updateCampus,
};
