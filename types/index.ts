// ─── Product Types ────────────────────────────────────────────────────────────

export interface Rating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: Rating;
}

export type SortOrder = "asc" | "desc";

export interface ProductsResponse {
  products: Product[];
  total: number;
}

// ─── Cart Types ───────────────────────────────────────────────────────────────

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

// ─── Auth Types ───────────────────────────────────────────────────────────────

export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
}

export interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

// ─── API Types ────────────────────────────────────────────────────────────────

export interface ApiError {
  message: string;
  status?: number;
}

export interface ApiResponse<T> {
  data: T | null;
  error: ApiError | null;
}

// ─── Filter Types ─────────────────────────────────────────────────────────────

export interface ProductFilters {
  category: string;
  minPrice: number;
  maxPrice: number;
  search: string;
  sort: SortOrder;
  page: number;
}

export interface FilterState {
  filters: ProductFilters;
  setCategory: (category: string) => void;
  setPriceRange: (min: number, max: number) => void;
  setSearch: (search: string) => void;
  setSort: (sort: SortOrder) => void;
  setPage: (page: number) => void;
  resetFilters: () => void;
}

// ─── Page Props ───────────────────────────────────────────────────────────────

export type SearchParamsValue = string | string[] | undefined;

export interface RawSearchParams {
  sort?: SearchParamsValue;
  category?: SearchParamsValue;
  search?: SearchParamsValue;
  page?: SearchParamsValue;
  minPrice?: SearchParamsValue;
  maxPrice?: SearchParamsValue;
}

// Next.js 15: searchParams and params are Promises
export interface ProductsPageProps {
  searchParams: Promise<RawSearchParams>;
}

export interface ProductPageProps {
  params: Promise<{ id: string }>;
}
