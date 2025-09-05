import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import { 
  createUserInputSchema,
  loginInputSchema,
  createShoeInputSchema,
  updateShoeInputSchema,
  searchShoesInputSchema,
  createShoeStockInputSchema,
  updateShoeStockInputSchema,
  addToCartInputSchema,
  updateCartItemInputSchema,
  createOrderInputSchema,
  updateOrderStatusInputSchema
} from './schema';

// Import handlers
import { createUser } from './handlers/create_user';
import { loginUser } from './handlers/login_user';
import { getUserProfile } from './handlers/get_user_profile';
import { createShoe } from './handlers/create_shoe';
import { updateShoe } from './handlers/update_shoe';
import { deleteShoe } from './handlers/delete_shoe';
import { getShoes } from './handlers/get_shoes';
import { getShoeById } from './handlers/get_shoe_by_id';
import { searchShoes } from './handlers/search_shoes';
import { createShoeStock, updateShoeStock, getShoeStock } from './handlers/manage_shoe_stock';
import { addToCart, updateCartItem, removeFromCart, getCartItems, clearCart } from './handlers/manage_cart';
import { createOrder, updateOrderStatus, getUserOrders, getOrderById, getAllOrders } from './handlers/manage_orders';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  // Health check
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // User authentication and profile
  createUser: publicProcedure
    .input(createUserInputSchema)
    .mutation(({ input }) => createUser(input)),

  loginUser: publicProcedure
    .input(loginInputSchema)
    .mutation(({ input }) => loginUser(input)),

  getUserProfile: publicProcedure
    .input(z.number())
    .query(({ input }) => getUserProfile(input)),

  // Product catalog management
  createShoe: publicProcedure
    .input(createShoeInputSchema)
    .mutation(({ input }) => createShoe(input)),

  updateShoe: publicProcedure
    .input(updateShoeInputSchema)
    .mutation(({ input }) => updateShoe(input)),

  deleteShoe: publicProcedure
    .input(z.number())
    .mutation(({ input }) => deleteShoe(input)),

  getShoes: publicProcedure
    .query(() => getShoes()),

  getShoeById: publicProcedure
    .input(z.number())
    .query(({ input }) => getShoeById(input)),

  searchShoes: publicProcedure
    .input(searchShoesInputSchema)
    .query(({ input }) => searchShoes(input)),

  // Stock management
  createShoeStock: publicProcedure
    .input(createShoeStockInputSchema)
    .mutation(({ input }) => createShoeStock(input)),

  updateShoeStock: publicProcedure
    .input(updateShoeStockInputSchema)
    .mutation(({ input }) => updateShoeStock(input)),

  getShoeStock: publicProcedure
    .input(z.number())
    .query(({ input }) => getShoeStock(input)),

  // Shopping cart management
  addToCart: publicProcedure
    .input(addToCartInputSchema)
    .mutation(({ input }) => addToCart(input)),

  updateCartItem: publicProcedure
    .input(updateCartItemInputSchema)
    .mutation(({ input }) => updateCartItem(input)),

  removeFromCart: publicProcedure
    .input(z.number())
    .mutation(({ input }) => removeFromCart(input)),

  getCartItems: publicProcedure
    .input(z.number())
    .query(({ input }) => getCartItems(input)),

  clearCart: publicProcedure
    .input(z.number())
    .mutation(({ input }) => clearCart(input)),

  // Order management
  createOrder: publicProcedure
    .input(createOrderInputSchema)
    .mutation(({ input }) => createOrder(input)),

  updateOrderStatus: publicProcedure
    .input(updateOrderStatusInputSchema)
    .mutation(({ input }) => updateOrderStatus(input)),

  getUserOrders: publicProcedure
    .input(z.number())
    .query(({ input }) => getUserOrders(input)),

  getOrderById: publicProcedure
    .input(z.number())
    .query(({ input }) => getOrderById(input)),

  getAllOrders: publicProcedure
    .query(() => getAllOrders())
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();