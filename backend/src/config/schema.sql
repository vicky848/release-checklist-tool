
CREATE TABLE IF NOT EXISTS releases (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    release_date TIMESTAMPTZ NOT NULL,
    additional_info TEXT DEFAULT '',
    completed_steps JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_releases_date
ON releases(release_date);
