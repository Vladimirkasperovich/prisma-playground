import { Prisma } from "../../generated/prisma/client.js";

export type OrderPublic = Prisma.OrderGetPayload<{ include: { products: true; customer: true } }>;
