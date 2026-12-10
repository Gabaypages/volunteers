CREATE TABLE `opportunities` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`call_type` text DEFAULT 'volunteer' NOT NULL,
	`municipality` text NOT NULL,
	`role_tag` text NOT NULL,
	`commitment` text NOT NULL,
	`description` text NOT NULL,
	`skills_json` text DEFAULT '[]' NOT NULL,
	`project_slug` text,
	`contact_email` text,
	`created_by_volunteer_id` text,
	`status` text DEFAULT 'open' NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `opportunity_interests` (
	`id` text PRIMARY KEY NOT NULL,
	`opportunity_id` text NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`municipality` text,
	`note` text NOT NULL,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`opportunity_id`) REFERENCES `opportunities`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `projects` (
	`id` text PRIMARY KEY NOT NULL,
	`slug` text NOT NULL,
	`name` text NOT NULL,
	`category` text DEFAULT 'civic_tool' NOT NULL,
	`municipality` text NOT NULL,
	`url` text NOT NULL,
	`repo_url` text,
	`summary` text NOT NULL,
	`maintainers_json` text DEFAULT '[]' NOT NULL,
	`status` text DEFAULT 'live' NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `projects_slug_unique` ON `projects` (`slug`);--> statement-breakpoint
CREATE TABLE `volunteers` (
	`id` text PRIMARY KEY NOT NULL,
	`clerk_user_id` text,
	`member_code` text NOT NULL,
	`full_name` text NOT NULL,
	`email` text NOT NULL,
	`municipality` text NOT NULL,
	`primary_role` text NOT NULL,
	`secondary_role` text,
	`experience_level` text DEFAULT 'intermediate' NOT NULL,
	`skills_json` text DEFAULT '[]' NOT NULL,
	`bio` text,
	`github_url` text,
	`linkedin_url` text,
	`portfolio_url` text,
	`status` text DEFAULT 'pending' NOT NULL,
	`role` text DEFAULT 'member' NOT NULL,
	`joined_year` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `volunteers_clerk_user_id_unique` ON `volunteers` (`clerk_user_id`);--> statement-breakpoint
CREATE UNIQUE INDEX `volunteers_member_code_unique` ON `volunteers` (`member_code`);