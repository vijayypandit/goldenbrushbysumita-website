export type SiteProfileRow = {
  id: string;
  bio: string;
  portrait_url: string;
  phone_display: string;
  phone_raw: string;
  email: string;
  hours: string;
  instagram_handle: string;
  instagram_url: string;
  youtube_handle: string;
  youtube_url: string;
  facebook_url: string;
  updated_at: string;
}

export type PortfolioRow = {
  id: string;
  title: string;
  category: "Bridal" | "Party" | "Engagement" | "Traditional" | "Model";
  image_url: string;
  caption: string;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

type TableShape<Row, Insert, Update> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

export type Database = {
  public: {
    Tables: {
      site_profile: TableShape<
        SiteProfileRow,
        Omit<SiteProfileRow, "id" | "updated_at"> & {
          id?: string;
          updated_at?: string;
        },
        Partial<SiteProfileRow>
      >;
      portfolio_items: TableShape<
        PortfolioRow,
        Omit<PortfolioRow, "id" | "created_at" | "updated_at"> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        },
        Partial<PortfolioRow>
      >;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
