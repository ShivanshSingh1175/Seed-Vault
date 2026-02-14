-- Enable PostGIS extension for geographic queries
CREATE EXTENSION IF NOT EXISTS postgis;

-- Seeds table
CREATE TABLE seeds (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    variety VARCHAR(255),
    gps_lat DECIMAL(10, 8) NOT NULL,
    gps_lng DECIMAL(11, 8) NOT NULL,
    elevation_m INTEGER,
    resilience_traits JSONB NOT NULL,
    oral_history TEXT,
    risk_score DECIMAL(3, 2) DEFAULT 0.0,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Vaults table
CREATE TABLE vaults (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    community_wallet VARCHAR(42),
    gps_lat DECIMAL(10, 8) NOT NULL,
    gps_lng DECIMAL(11, 8) NOT NULL,
    funding_goal DECIMAL(18, 6) DEFAULT 1.0,
    raised DECIMAL(18, 6) DEFAULT 0.0,
    milestone VARCHAR(255),
    contract_vault_id INTEGER,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Events table
CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vault_id UUID REFERENCES vaults(id),
    seed_id UUID REFERENCES seeds(id),
    type VARCHAR(50) NOT NULL,
    details JSONB,
    timestamp TIMESTAMP DEFAULT NOW()
);

-- Create spatial index for geographic queries
CREATE INDEX idx_seeds_location ON seeds USING GIST (
    ST_SetSRID(ST_MakePoint(gps_lng, gps_lat), 4326)
);

CREATE INDEX idx_vaults_location ON vaults USING GIST (
    ST_SetSRID(ST_MakePoint(gps_lng, gps_lat), 4326)
);

-- Create indexes for common queries
CREATE INDEX idx_events_type ON events(type);
CREATE INDEX idx_events_timestamp ON events(timestamp DESC);
CREATE INDEX idx_seeds_risk_score ON seeds(risk_score DESC);
