import { authTables } from "@convex-dev/auth/server";
import { defineSchema, defineTable } from "convex/server";
import { Infer, v } from "convex/values";

// default user roles. can add / remove based on the project as needed
export const ROLES = {
  ADMIN: "admin",
  USER: "user",
  MEMBER: "member",
} as const;

export const roleValidator = v.union(
  v.literal(ROLES.ADMIN),
  v.literal(ROLES.USER),
  v.literal(ROLES.MEMBER),
);
export type Role = Infer<typeof roleValidator>;

const schema = defineSchema(
  {
    // default auth tables using convex auth.
    ...authTables, // do not remove or modify

    // the users table is the default users table that is brought in by the authTables
    users: defineTable({
      name: v.optional(v.string()), // name of the user. do not remove
      image: v.optional(v.string()), // image of the user. do not remove
      email: v.optional(v.string()), // email of the user. do not remove
      emailVerificationTime: v.optional(v.number()), // email verification time. do not remove
      isAnonymous: v.optional(v.boolean()), // is the user anonymous. do not remove

      role: v.optional(roleValidator), // role of the user. do not remove
    }).index("email", ["email"]), // index for the email. do not remove or modify

    // contact-form submissions. Only the data needed to reply is stored; the
    // last name is optional and omitted when the visitor leaves it blank.
    messages: defineTable({
      firstName: v.string(),
      lastName: v.optional(v.string()),
      email: v.string(),
      message: v.string(),
      read: v.boolean(),
      createdAt: v.number(),
    }).index("by_created", ["createdAt"]),

    // visitor comments left on project dossiers
    comments: defineTable({
      projectSlug: v.string(),
      name: v.string(),
      message: v.string(),
      createdAt: v.number(),
    }).index("by_project", ["projectSlug"]),
  },
  {
    schemaValidation: false,
  },
);

export default schema;
