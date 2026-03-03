export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  PRODUCT: '/products/:id',
  ABOUT: '/about',
  CONTACT: '/contact',
} as const;

export function productPath(id: string): string {
  return `/products/${id}`;
}
