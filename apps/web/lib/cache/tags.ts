export const CACHE_TAGS = {
  PROJECTS: "projects",
  POSTS: "posts",
  LEADS: "leads",
  CAREERS: "careers",
  SETTINGS: "settings",
  project: (id: string) => `project:${id}`,
  post: (slug: string) => `post:${slug}`,
} as const;
