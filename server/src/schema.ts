import { z } from 'zod';

// User-related schemas
export const userSchema = z.object({
  id: z.number(),
  email: z.string().email(),
  password_hash: z.string(),
  first_name: z.string(),
  last_name: z.string(),
  phone: z.string().nullable(),
  is_admin: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type User = z.infer<typeof userSchema>;

export const createUserInputSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  first_name: z.string().min(1),
  last_name: z.string().min(1),
  phone: z.string().nullable()
});

export type CreateUserInput = z.infer<typeof createUserInputSchema>;

export const loginInputSchema = z.object({
  email: z.string().email(),
  password: z.string()
});

export type LoginInput = z.infer<typeof loginInputSchema>;

// Shoe/Product related schemas
export const shoeSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  brand: z.string(),
  category: z.enum(['sneakers', 'boots', 'sandals', 'dress', 'athletic', 'casual']),
  price: z.number(),
  color: z.string(),
  material: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Shoe = z.infer<typeof shoeSchema>;

export const createShoeInputSchema = z.object({
  name: z.string().min(1),
  description: z.string().nullable(),
  brand: z.string().min(1),
  category: z.enum(['sneakers', 'boots', 'sandals', 'dress', 'athletic', 'casual']),
  price: z.number().positive(),
  color: z.string().min(1),
  material: z.string().nullable()
});

export type CreateShoeInput = z.infer<typeof createShoeInputSchema>;

export const updateShoeInputSchema = z.object({
  id: z.number(),
  name: z.string().min(1).optional(),
  description: z.string().nullable().optional(),
  brand: z.string().min(1).optional(),
  category: z.enum(['sneakers', 'boots', 'sandals', 'dress', 'athletic', 'casual']).optional(),
  price: z.number().positive().optional(),
  color: z.string().min(1).optional(),
  material: z.string().nullable().optional()
});

export type UpdateShoeInput = z.infer<typeof updateShoeInputSchema>;

// Shoe inventory/stock schemas
export const shoeStockSchema = z.object({
  id: z.number(),
  shoe_id: z.number(),
  size: z.string(),
  stock_quantity: z.number().int().nonnegative(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type ShoeStock = z.infer<typeof shoeStockSchema>;

export const createShoeStockInputSchema = z.object({
  shoe_id: z.number(),
  size: z.string(),
  stock_quantity: z.number().int().nonnegative()
});

export type CreateShoeStockInput = z.infer<typeof createShoeStockInputSchema>;

export const updateShoeStockInputSchema = z.object({
  id: z.number(),
  stock_quantity: z.number().int().nonnegative()
});

export type UpdateShoeStockInput = z.infer<typeof updateShoeStockInputSchema>;

// Shopping cart schemas
export const cartItemSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  shoe_id: z.number(),
  size: z.string(),
  quantity: z.number().int().positive(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type CartItem = z.infer<typeof cartItemSchema>;

export const addToCartInputSchema = z.object({
  user_id: z.number(),
  shoe_id: z.number(),
  size: z.string(),
  quantity: z.number().int().positive()
});

export type AddToCartInput = z.infer<typeof addToCartInputSchema>;

export const updateCartItemInputSchema = z.object({
  id: z.number(),
  quantity: z.number().int().positive()
});

export type UpdateCartItemInput = z.infer<typeof updateCartItemInputSchema>;

// Order schemas
export const orderSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  total_amount: z.number(),
  status: z.enum(['pending', 'processing', 'shipped', 'delivered', 'cancelled']),
  shipping_address: z.string(),
  billing_address: z.string(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Order = z.infer<typeof orderSchema>;

export const createOrderInputSchema = z.object({
  user_id: z.number(),
  shipping_address: z.string().min(1),
  billing_address: z.string().min(1)
});

export type CreateOrderInput = z.infer<typeof createOrderInputSchema>;

export const updateOrderStatusInputSchema = z.object({
  id: z.number(),
  status: z.enum(['pending', 'processing', 'shipped', 'delivered', 'cancelled'])
});

export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusInputSchema>;

// Order item schemas
export const orderItemSchema = z.object({
  id: z.number(),
  order_id: z.number(),
  shoe_id: z.number(),
  size: z.string(),
  quantity: z.number().int().positive(),
  unit_price: z.number(),
  created_at: z.coerce.date()
});

export type OrderItem = z.infer<typeof orderItemSchema>;

export const createOrderItemInputSchema = z.object({
  order_id: z.number(),
  shoe_id: z.number(),
  size: z.string(),
  quantity: z.number().int().positive(),
  unit_price: z.number().positive()
});

export type CreateOrderItemInput = z.infer<typeof createOrderItemInputSchema>;

// Search and filter schemas
export const searchShoesInputSchema = z.object({
  query: z.string().optional(),
  brand: z.string().optional(),
  category: z.enum(['sneakers', 'boots', 'sandals', 'dress', 'athletic', 'casual']).optional(),
  color: z.string().optional(),
  min_price: z.number().nonnegative().optional(),
  max_price: z.number().nonnegative().optional(),
  size: z.string().optional(),
  limit: z.number().int().positive().optional(),
  offset: z.number().int().nonnegative().optional()
});

export type SearchShoesInput = z.infer<typeof searchShoesInputSchema>;

// Combined shoe with stock info for detailed view
export const shoeWithStockSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  brand: z.string(),
  category: z.enum(['sneakers', 'boots', 'sandals', 'dress', 'athletic', 'casual']),
  price: z.number(),
  color: z.string(),
  material: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date(),
  stock: z.array(shoeStockSchema)
});

export type ShoeWithStock = z.infer<typeof shoeWithStockSchema>;

// Combined order with items for detailed view
export const orderWithItemsSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  total_amount: z.number(),
  status: z.enum(['pending', 'processing', 'shipped', 'delivered', 'cancelled']),
  shipping_address: z.string(),
  billing_address: z.string(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date(),
  items: z.array(orderItemSchema)
});

export type OrderWithItems = z.infer<typeof orderWithItemsSchema>;