import { Prisma } from "../../generated/prisma/client.js";

export type UserPublic = Prisma.UserGetPayload<{ include: { profile: true } }>;
