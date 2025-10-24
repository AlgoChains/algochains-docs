# Database Schema

Complete database schema for AlgoChains platform.

---

## Tables

### users

User accounts and profiles.

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(50) UNIQUE,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  last_login TIMESTAMP,
  is_creator BOOLEAN DEFAULT FALSE,
  is_verified BOOLEAN DEFAULT FALSE
);
```

### strategies

Trading strategies.

```sql
CREATE TABLE strategies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  creator_id UUID REFERENCES users(id),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  code TEXT,
  price_monthly DECIMAL(10,2),
  price_annual DECIMAL(10,2),
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  total_subscribers INTEGER DEFAULT 0,
  total_revenue DECIMAL(15,2) DEFAULT 0
);
```

### subscriptions

User strategy subscriptions.

```sql
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  strategy_id UUID REFERENCES strategies(id),
  status VARCHAR(20) DEFAULT 'active',
  billing_cycle VARCHAR(20),
  price DECIMAL(10,2),
  started_at TIMESTAMP DEFAULT NOW(),
  expires_at TIMESTAMP,
  cancelled_at TIMESTAMP,
  auto_renew BOOLEAN DEFAULT TRUE
);
```

### trades

Trade execution history.

```sql
CREATE TABLE trades (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  strategy_id UUID REFERENCES strategies(id),
  symbol VARCHAR(20) NOT NULL,
  side VARCHAR(10) NOT NULL,
  quantity DECIMAL(15,4),
  price DECIMAL(15,4),
  executed_at TIMESTAMP DEFAULT NOW(),
  pnl DECIMAL(15,2),
  is_paper BOOLEAN DEFAULT FALSE
);
```

### positions

Current open positions.

```sql
CREATE TABLE positions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  strategy_id UUID REFERENCES strategies(id),
  symbol VARCHAR(20) NOT NULL,
  quantity DECIMAL(15,4),
  avg_entry_price DECIMAL(15,4),
  current_price DECIMAL(15,4),
  unrealized_pnl DECIMAL(15,2),
  opened_at TIMESTAMP DEFAULT NOW(),
  is_paper BOOLEAN DEFAULT FALSE
);
```

### brokers

Broker connections.

```sql
CREATE TABLE brokers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  broker_name VARCHAR(50) NOT NULL,
  api_key_encrypted TEXT,
  api_secret_encrypted TEXT,
  environment VARCHAR(20),
  status VARCHAR(20) DEFAULT 'active',
  connected_at TIMESTAMP DEFAULT NOW()
);
```

### paper_trading_accounts

Virtual trading accounts.

```sql
CREATE TABLE paper_trading_accounts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  balance DECIMAL(15,2) DEFAULT 10000.00,
  buying_power DECIMAL(15,2) DEFAULT 10000.00,
  total_pnl DECIMAL(15,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## Relationships

```
users
  ├── strategies (1:many)
  ├── subscriptions (1:many)
  ├── trades (1:many)
  ├── positions (1:many)
  ├── brokers (1:many)
  └── paper_trading_accounts (1:1)

strategies
  ├── subscriptions (1:many)
  ├── trades (1:many)
  └── positions (1:many)
```

---

## Indexes

```sql
-- Performance indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_strategies_creator ON strategies(creator_id);
CREATE INDEX idx_subscriptions_user ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_strategy ON subscriptions(strategy_id);
CREATE INDEX idx_trades_user ON trades(user_id);
CREATE INDEX idx_trades_strategy ON trades(strategy_id);
CREATE INDEX idx_trades_executed ON trades(executed_at);
CREATE INDEX idx_positions_user ON positions(user_id);
CREATE INDEX idx_positions_strategy ON positions(strategy_id);
```

---

## Views

### strategy_performance

Aggregated strategy performance metrics.

```sql
CREATE VIEW strategy_performance AS
SELECT 
  s.id,
  s.name,
  COUNT(DISTINCT sub.user_id) as total_subscribers,
  SUM(t.pnl) as total_pnl,
  AVG(t.pnl) as avg_pnl,
  COUNT(t.id) as total_trades
FROM strategies s
LEFT JOIN subscriptions sub ON s.id = sub.strategy_id
LEFT JOIN trades t ON s.id = t.strategy_id
GROUP BY s.id, s.name;
```

---

## Stored Procedures

### calculate_portfolio_value

Calculate total portfolio value.

```sql
CREATE FUNCTION calculate_portfolio_value(
  p_user_id UUID,
  p_is_paper BOOLEAN
) RETURNS DECIMAL(15,2) AS $$
DECLARE
  total_value DECIMAL(15,2);
BEGIN
  SELECT 
    COALESCE(SUM(quantity * current_price), 0)
  INTO total_value
  FROM positions
  WHERE user_id = p_user_id
    AND is_paper = p_is_paper;
  
  RETURN total_value;
END;
$$ LANGUAGE plpgsql;
```

---

## Triggers

### update_strategy_subscribers

Auto-update subscriber count.

```sql
CREATE TRIGGER update_strategy_subscribers
AFTER INSERT OR UPDATE OR DELETE ON subscriptions
FOR EACH ROW
EXECUTE FUNCTION update_strategy_subscriber_count();
```

---

## Security

### Row Level Security (RLS)

```sql
-- Users can only see their own data
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY user_subscriptions ON subscriptions
  FOR ALL
  USING (user_id = auth.uid());

-- Creators can see their strategy data
CREATE POLICY creator_strategies ON strategies
  FOR ALL
  USING (creator_id = auth.uid());
```

---

## Migrations

All schema changes are version controlled using Supabase migrations.

**Location:** `/supabase/migrations/`

**Run migrations:**
```bash
supabase db push
```

---

## Backup & Recovery

- **Automated backups:** Daily at 2 AM UTC
- **Retention:** 30 days
- **Point-in-time recovery:** Available
- **Manual backup:** Via Supabase dashboard

---

## Need Help?

- 📖 [API Documentation](./api-reference.md)
- 📧 [Contact Support](../troubleshooting/contact-support.md)

---

**View live schema:** [Supabase Dashboard →](https://supabase.com/dashboard/project/nlarqskxvmgfxlkutxpy/database/tables)
