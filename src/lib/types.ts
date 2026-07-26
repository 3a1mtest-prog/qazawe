export type ServiceDTO = {
  id: number;
  name: string;
  description: string;
  price: number;
  unit: string;
  badge: string;
  popular: boolean;
};

export type CategoryDTO = {
  id: number;
  slug: string;
  name: string;
  icon: string;
  services: ServiceDTO[];
};

export type TestimonialDTO = {
  id: number;
  name: string;
  text: string;
  rating: number;
};

export function formatPrice(price: number, currency: string): string {
  const rounded = Number.isInteger(price) ? price.toString() : price.toFixed(2).replace(/0$/, "");
  return `${rounded}${currency}`;
}
