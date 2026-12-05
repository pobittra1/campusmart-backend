import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import {
  SellerStatus,
  UserRole,
  UserStatus,
} from "../../generated/prisma/enums";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql", // or "mysql", "sqlite", ...etc
  }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
  },

  user: {
    additionalFields: {
      phone: {
        type: "string",
        required: false,
        input: true,
      },
      role: {
        type: "string",
        required: true,
        defaultValue: UserRole.STUDENT,
        input: false,
      },
      sellerStatus: {
        type: "string",
        required: true,
        defaultValue: SellerStatus.NOT_REQUESTED,
        input: false,
      },
      status: {
        type: "string",
        required: true,
        defaultValue: UserStatus.ACTIVE,
        input: false,
      },
      campusId: {
        type: "string",
        required: true,
        input: true,
      },
      needPasswordChange: {
        type: "boolean",
        required: true,
        defaultValue: false,
        input: false,
      },
      isDeleted: {
        type: "boolean",
        required: true,
        defaultValue: false,
        input: false,
      },
      deletedAt: {
        type: "date",
        required: false,
        input: false,
      },
    },
  },
});
