export type Customization = {
  wood?: string;
  size?: string;
  finish?: string;
  engraving?: string;
};

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  unitPrice: number;
  qty: number;
  material?: string | null;
  imageUrl?: string | null;
  customization: Customization;
};

export type CartState = {
  items: CartItem[];
  add: (item: CartItem) => void;
  remove: (productId: string, signature: string) => void;
  updateQty: (productId: string, signature: string, qty: number) => void;
  clear: () => void;
};

export function itemSignature(item: Pick<CartItem, "productId" | "customization">): string {
  const c = item.customization;
  return [item.productId, c.wood ?? "", c.size ?? "", c.finish ?? "", c.engraving ?? ""].join("|");
}

export function cartSubtotal(items: CartItem[]): number {
  return items.reduce((s, i) => s + i.unitPrice * i.qty, 0);
}

export function cartItemCount(items: CartItem[]): number {
  return items.reduce((s, i) => s + i.qty, 0);
}
