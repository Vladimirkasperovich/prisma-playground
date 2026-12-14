import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.js";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.$transaction(async (db) => {
    const customers = [
      {
        id: "10000000-0000-4000-8000-000000000001",
        name: "Alex",
        email: "alex@seed.example",
      },
      {
        id: "10000000-0000-4000-8000-000000000002",
        name: "Anna",
        email: "anna@seed.example",
      },
      {
        id: "10000000-0000-4000-8000-000000000003",
        name: "Max",
        email: "max@seed.example",
      },
      {
        id: "10000000-0000-4000-8000-000000000004",
        name: "Kate",
        email: "kate@seed.example",
      },
    ];

    const products = [
      { name: "Keyboard", sku: "SEED-KB", price: 120 },
      { name: "Mouse", sku: "SEED-MS", price: 49.9 },
      { name: "Monitor", sku: "SEED-MN", price: 599 },
      { name: "Headphones", sku: "SEED-HP", price: 150 },
      { name: "Webcam", sku: "SEED-WC", price: 89 },
    ];

    await db.customer.createMany({
      data: customers,
      skipDuplicates: true,
    });

    await db.product.createMany({
      data: products,
      skipDuplicates: true,
    });

    await db.address.createMany({
      data: [
        {
          customerId: customers[0].id,
          city: "Minsk",
          street: "Lenina",
          house: "10",
        },
        {
          customerId: customers[1].id,
          city: "Brest",
          street: "Sovetskaya",
          house: "25",
        },
      ],
      skipDuplicates: true,
    });

    const orders = [
      {
        number: "SEED-001",
        status: "PAID" as const,
        customerId: customers[0].id,
        skus: ["SEED-KB", "SEED-MS"],
      },
      {
        number: "SEED-002",
        status: "PENDING" as const,
        customerId: customers[0].id,
        skus: ["SEED-MN"],
      },
      {
        number: "SEED-003",
        status: "CANCELLED" as const,
        customerId: customers[1].id,
        skus: ["SEED-MS", "SEED-HP"],
      },
      {
        number: "SEED-004",
        status: "PENDING" as const,
        customerId: customers[2].id,
        skus: ["SEED-KB"],
      },
    ];

    for (const { skus, ...order } of orders) {
      const existing = await db.order.findUnique({
        where: { number: order.number },
      });

      if (!existing) {
        await db.order.create({
          data: {
            ...order,
            products: {
              connect: skus.map((sku) => ({ sku })),
            },
          },
        });
      }
    }
  });

  console.log("Seed completed successfully!");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
