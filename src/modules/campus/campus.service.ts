import { Campus } from "../../generated/prisma/client";
import { prisma } from "../../lib/prisma";

const createCampus = async (payload: Campus): Promise<Campus> => {
  const campus = await prisma.campus.create({
    data: payload,
  });

  return campus;
};

export const campusService = {
  createCampus,
};
