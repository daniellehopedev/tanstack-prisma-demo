import { prisma } from './db';
import { createServerFn } from '@tanstack/react-start';

// Server Functions
// this code will only run on the server
export const getProducts = createServerFn().handler(async () => {
  const products = await prisma.product.findMany({
    orderBy: { name: 'asc' },
  });

  return products;
});

export const getProductById = createServerFn().handler(async ({ data }) => {
  const { id } = data;
  return prisma.product.findUnique({
    where: { id },
  });
});

// export const getProducts = async () => {
//   return prisma.product.findMany({
//     orderBy: { name: 'asc' },
//   });
// };

// export async function getProductById(id: number) {
//   return prisma.product.findUnique({
//     where: { id },
//   });
//}
