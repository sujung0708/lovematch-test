CREATE INDEX `test_results_created_at_idx` ON `test_results` (`created_at`);--> statement-breakpoint
CREATE INDEX `test_results_pair_idx` ON `test_results` (`my_type`,`ideal_type`);