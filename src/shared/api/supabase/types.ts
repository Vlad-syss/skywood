export type Database = {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string;
          slug: string;
          name: string;
          sort: number;
        };
        Insert: { id?: string; slug: string; name: string; sort?: number };
        Update: Partial<{ slug: string; name: string; sort: number }>;
      };
      products: {
        Row: {
          id: string;
          slug: string;
          name: string;
          description: string | null;
          category_id: string | null;
          price_usd: number;
          material: string | null;
          badge: string | null;
          stock: number;
          model_url: string | null;
          image_url: string | null;
          swatches: string[];
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["products"]["Row"], "id" | "created_at"> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["products"]["Insert"]>;
      };
      profiles: {
        Row: {
          user_id: string;
          full_name: string | null;
          phone: string | null;
          joined_at: string;
        };
        Insert: { user_id: string; full_name?: string | null; phone?: string | null; joined_at?: string };
        Update: Partial<{ full_name: string | null; phone: string | null }>;
      };
      orders: {
        Row: {
          id: string;
          user_id: string | null;
          contact_email: string;
          contact_phone: string | null;
          shipping: Record<string, unknown>;
          payment_method: string;
          status: string;
          subtotal: number;
          discount: number;
          shipping_cost: number;
          total: number;
          notes: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["orders"]["Row"], "id" | "created_at" | "status"> & {
          id?: string;
          created_at?: string;
          status?: string;
        };
        Update: Partial<Database["public"]["Tables"]["orders"]["Insert"]>;
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          product_id: string | null;
          product_name: string;
          unit_price: number;
          qty: number;
          customization: Record<string, unknown>;
        };
        Insert: Omit<Database["public"]["Tables"]["order_items"]["Row"], "id"> & { id?: string };
        Update: Partial<Database["public"]["Tables"]["order_items"]["Insert"]>;
      };
    };
  };
};
