DROP TABLE modrinth_users;

ALTER TABLE onboarding_checklist DROP COLUMN has_logged_into_modrinth;

ALTER TABLE settings DROP COLUMN telemetry;
ALTER TABLE settings DROP COLUMN discord_rpc;
ALTER TABLE settings DROP COLUMN personalized_ads;
ALTER TABLE settings DROP COLUMN hide_nametag_skins_page;
ALTER TABLE settings DROP COLUMN show_skin_selector_in_sidebar;
ALTER TABLE settings DROP COLUMN sync_theme_across_devices;
ALTER TABLE settings DROP COLUMN sync_behavior_across_devices;
ALTER TABLE settings DROP COLUMN sync_features_across_devices;
ALTER TABLE settings DROP COLUMN friends_active_collapsed;
ALTER TABLE settings DROP COLUMN friends_online_collapsed;
ALTER TABLE settings DROP COLUMN friends_offline_collapsed;
ALTER TABLE settings DROP COLUMN friends_pending_collapsed;
ALTER TABLE settings DROP COLUMN dismissed_photosensitivity_filter_warning;

UPDATE settings
SET feature_flags = jsonb(json_remove(
	feature_flags,
	'$.show_sync_instances_update_modal',
	'$.pride_fundraiser',
	'$.servers_in_app',
	'$.server_project_qa',
	'$.localhost_sign_in'
));

UPDATE onboarding_checklist
SET show_checklist = FALSE
WHERE id = 0
	AND has_created_instance = TRUE
	AND has_logged_into_minecraft = TRUE;
