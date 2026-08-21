CREATE TABLE `test_results` (
	`id` text PRIMARY KEY NOT NULL,
	`my_type` text NOT NULL,
	`ideal_type` text NOT NULL,
	`answers` text NOT NULL,
	`axes` text NOT NULL,
	`created_at` integer NOT NULL
);
