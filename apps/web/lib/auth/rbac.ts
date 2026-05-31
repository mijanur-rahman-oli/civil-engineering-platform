import type { Role } from "@prisma/client";

type Action =
  | "projects:create" | "projects:update" | "projects:delete" | "projects:publish"
  | "leads:read" | "leads:update" | "leads:delete" | "leads:assign"
  | "posts:create" | "posts:update" | "posts:delete" | "posts:publish"
  | "careers:create" | "careers:update" | "careers:delete"
  | "users:create" | "users:update" | "users:delete" | "users:roles"
  | "media:upload" | "media:delete"
  | "settings:read" | "settings:update";

const permissions: Record<Role, Action[]> = {
  SUPER_ADMIN: [
    "projects:create", "projects:update", "projects:delete", "projects:publish",
    "leads:read", "leads:update", "leads:delete", "leads:assign",
    "posts:create", "posts:update", "posts:delete", "posts:publish",
    "careers:create", "careers:update", "careers:delete",
    "users:create", "users:update", "users:delete", "users:roles",
    "media:upload", "media:delete",
    "settings:read", "settings:update",
  ],
  ADMIN: [
    "projects:create", "projects:update", "projects:delete", "projects:publish",
    "leads:read", "leads:update", "leads:assign",
    "posts:create", "posts:update", "posts:delete", "posts:publish",
    "careers:create", "careers:update", "careers:delete",
    "users:create", "users:update",
    "media:upload", "media:delete",
    "settings:read",
  ],
  EDITOR: [
    "projects:create", "projects:update",
    "posts:create", "posts:update",
    "careers:create", "careers:update",
    "leads:read",
    "media:upload",
  ],
  VIEWER: ["leads:read", "settings:read"],
};

export function can(role: Role, action: Action): boolean {
  return permissions[role]?.includes(action) ?? false;
}

export function canAll(role: Role, actions: Action[]): boolean {
  return actions.every((a) => can(role, a));
}

export function canAny(role: Role, actions: Action[]): boolean {
  return actions.some((a) => can(role, a));
}
