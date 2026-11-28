-- Esquema relacional sanitizado de referencia para arquitectura multi-tenant (PostgreSQL / Supabase)

CREATE TABLE IF NOT EXISTS tenants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_name TEXT NOT NULL,
    instagram_account_id TEXT UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS live_orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    buyer_ig_handle TEXT NOT NULL,
    trigger_keyword TEXT,
    raw_comment_id TEXT UNIQUE,
    status TEXT NOT NULL DEFAULT 'pending_payment', -- pending_payment | paid | cancelled
    mp_preference_id TEXT,
    mp_payment_id TEXT,
    amount DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_live_orders_tenant_status
    ON live_orders (tenant_id, status);

ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE live_orders ENABLE ROW LEVEL SECURITY;
