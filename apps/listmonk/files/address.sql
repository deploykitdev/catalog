\getenv url URL

UPDATE settings
SET value = to_jsonb(:'url'::text), updated_at = now()
WHERE key = 'app.root_url';
