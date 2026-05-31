export interface ProjectListItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  status: string;
  featured: boolean;
  location?: string | null;
  endDate?: Date | null;
  coverImage?: { url: string; alt?: string | null; width?: number | null; height?: number | null } | null;
  tags: { tag: { id: string; name: string } }[];
  createdBy: { name: string };
}
