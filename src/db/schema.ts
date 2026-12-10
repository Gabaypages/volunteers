import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const volunteers = sqliteTable("volunteers", {
  id: text("id").primaryKey(),
  clerkUserId: text("clerk_user_id").unique(),
  memberCode: text("member_code").unique().notNull(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  municipality: text("municipality").notNull(),
  primaryRole: text("primary_role").notNull(),
  secondaryRole: text("secondary_role"),
  experienceLevel: text("experience_level").notNull().default("intermediate"),
  skillsJson: text("skills_json").notNull().default("[]"),
  bio: text("bio"),
  githubUrl: text("github_url"),
  linkedinUrl: text("linkedin_url"),
  portfolioUrl: text("portfolio_url"),
  status: text("status", { enum: ["pending", "approved", "rejected"] })
    .notNull()
    .default("pending"),
  role: text("role", { enum: ["admin", "member"] }).notNull().default("member"),
  joinedYear: integer("joined_year").notNull(),
  createdAt: integer("created_at").notNull(),
  updatedAt: integer("updated_at").notNull(),
});

export const opportunities = sqliteTable("opportunities", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  callType: text("call_type", {
    enum: ["volunteer", "venue_resource", "good_first_task"],
  })
    .notNull()
    .default("volunteer"),
  municipality: text("municipality").notNull(),
  roleTag: text("role_tag").notNull(),
  commitment: text("commitment").notNull(),
  description: text("description").notNull(),
  skillsJson: text("skills_json").notNull().default("[]"),
  projectSlug: text("project_slug"),
  contactEmail: text("contact_email"),
  createdByVolunteerId: text("created_by_volunteer_id"),
  status: text("status", { enum: ["open", "closed"] }).notNull().default("open"),
  createdAt: integer("created_at").notNull(),
});

export const opportunityInterests = sqliteTable("opportunity_interests", {
  id: text("id").primaryKey(),
  opportunityId: text("opportunity_id")
    .notNull()
    .references(() => opportunities.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  municipality: text("municipality"),
  note: text("note").notNull(),
  createdAt: integer("created_at").notNull(),
});

export const projects = sqliteTable("projects", {
  id: text("id").primaryKey(),
  slug: text("slug").unique().notNull(),
  name: text("name").notNull(),
  category: text("category", { enum: ["lgu_portal", "civic_tool", "research"] })
    .notNull()
    .default("civic_tool"),
  municipality: text("municipality").notNull(),
  url: text("url").notNull(),
  repoUrl: text("repo_url"),
  summary: text("summary").notNull(),
  maintainersJson: text("maintainers_json").notNull().default("[]"),
  status: text("status", { enum: ["live", "in_progress", "needs_maintainer"] })
    .notNull()
    .default("live"),
  createdAt: integer("created_at").notNull(),
});
