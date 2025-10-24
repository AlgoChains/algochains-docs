# Strategies API Reference

**Last Updated:** October 21, 2025  
**Base URL:** `https://api.algobots.io/v1`

---

## 🎯 Overview

The Strategies API allows you to list, search, subscribe to, and manage trading strategies programmatically.

---

## 🔐 Authentication

All endpoints require authentication. See [Authentication Guide](/docs/api-reference/authentication).

```bash
Authorization: Bearer YOUR_API_KEY
```

---

## 📋 Endpoints

### **List Strategies**

Get paginated list of all strategies in marketplace.

**Endpoint:** `GET /strategies`

**Query Parameters:**
```typescript
{
  page?: number;        // Page number (default: 1)
  limit?: number;       // Results per page (default: 20, max: 100)
  category?: string;    // Filter by category
  sort?: string;        // Sort by: 'sharpe' | 'return' | 'subscribers' | 'newest'
  min_sharpe?: number;  // Minimum Sharpe ratio
  max_drawdown?: number; // Maximum drawdown %
  search?: string;      // Search query
}
```

**Example Request:**
```bash
curl -X GET "https://api.algobots.io/v1/strategies?category=equities&min_sharpe=1.5&limit=10" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

**Response:**
```json
{
  "data": [
    {
      "id": "strat_abc123",
      "name": "Momentum Master",
      "description": "High-performance momentum strategy",
      "creator": {
        "id": "user_xyz789",
        "username": "quant_trader",
        "verified": true
      },
      "category": "equities",
      "price": 79.00,
      "currency": "USD",
      "metrics": {
        "total_return": 0.245,
        "sharpe_ratio": 1.85,
        "max_drawdown": -0.12,
        "win_rate": 0.62,
        "total_trades": 147
      },
      "subscribers": 45,
      "rating": 4.7,
      "reviews_count": 23,
      "created_at": "2024-06-15T10:30:00Z",
      "updated_at": "2025-10-20T14:22:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 156,
    "pages": 16
  }
}
```

---

### **Get Strategy Details**

Get detailed information about a specific strategy.

**Endpoint:** `GET /strategies/:id`

**Example Request:**
```bash
curl -X GET "https://api.algobots.io/v1/strategies/strat_abc123" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

**Response:**
```json
{
  "id": "strat_abc123",
  "name": "Momentum Master",
  "description": "High-performance momentum strategy for trending markets",
  "long_description": "This strategy uses...",
  "creator": {
    "id": "user_xyz789",
    "username": "quant_trader",
    "verified": true,
    "total_strategies": 5,
    "total_subscribers": 234
  },
  "category": "equities",
  "subcategory": "momentum",
  "price": 79.00,
  "currency": "USD",
  "metrics": {
    "total_return": 0.245,
    "annual_return": 0.122,
    "sharpe_ratio": 1.85,
    "sortino_ratio": 2.31,
    "max_drawdown": -0.12,
    "avg_drawdown": -0.045,
    "win_rate": 0.62,
    "profit_factor": 2.1,
    "total_trades": 147,
    "avg_trade": 0.015,
    "volatility": 0.18
  },
  "backtest": {
    "start_date": "2023-01-01",
    "end_date": "2025-01-01",
    "initial_capital": 10000,
    "final_capital": 12450,
    "data_source": "alpaca"
  },
  "requirements": {
    "min_capital": 5000,
    "broker": ["alpaca", "interactive_brokers"],
    "markets": ["US_EQUITIES"]
  },
  "subscribers": 45,
  "rating": 4.7,
  "reviews_count": 23,
  "tags": ["momentum", "equities", "swing-trading"],
  "created_at": "2024-06-15T10:30:00Z",
  "updated_at": "2025-10-20T14:22:00Z"
}
```

---

### **Subscribe to Strategy**

Subscribe to a strategy to start receiving signals.

**Endpoint:** `POST /strategies/:id/subscribe`

**Example Request:**
```bash
curl -X POST "https://api.algobots.io/v1/strategies/strat_abc123/subscribe" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "payment_method": "pm_card_visa"
  }'
```

**Response:**
```json
{
  "subscription": {
    "id": "sub_def456",
    "strategy_id": "strat_abc123",
    "user_id": "user_current",
    "status": "active",
    "price": 79.00,
    "currency": "USD",
    "billing_cycle": "monthly",
    "current_period_start": "2025-10-21T00:00:00Z",
    "current_period_end": "2025-11-21T00:00:00Z",
    "created_at": "2025-10-21T06:15:00Z"
  }
}
```

---

### **Unsubscribe from Strategy**

Cancel your subscription to a strategy.

**Endpoint:** `DELETE /strategies/:id/subscribe`

**Example Request:**
```bash
curl -X DELETE "https://api.algobots.io/v1/strategies/strat_abc123/subscribe" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

**Response:**
```json
{
  "subscription": {
    "id": "sub_def456",
    "status": "canceled",
    "cancel_at_period_end": true,
    "current_period_end": "2025-11-21T00:00:00Z"
  },
  "message": "Subscription will remain active until 2025-11-21"
}
```

---

### **Get Strategy Performance**

Get historical performance data for a strategy.

**Endpoint:** `GET /strategies/:id/performance`

**Query Parameters:**
```typescript
{
  period?: string;  // 'day' | 'week' | 'month' | 'year' | 'all'
  interval?: string; // 'hour' | 'day' | 'week' | 'month'
}
```

**Example Request:**
```bash
curl -X GET "https://api.algobots.io/v1/strategies/strat_abc123/performance?period=month&interval=day" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

**Response:**
```json
{
  "strategy_id": "strat_abc123",
  "period": "month",
  "interval": "day",
  "data": [
    {
      "date": "2025-09-21",
      "equity": 10250.50,
      "return": 0.025,
      "drawdown": -0.002,
      "trades": 3
    },
    {
      "date": "2025-09-22",
      "equity": 10312.75,
      "return": 0.031,
      "drawdown": 0.000,
      "trades": 2
    }
  ],
  "summary": {
    "start_equity": 10000,
    "end_equity": 10450,
    "total_return": 0.045,
    "max_drawdown": -0.015,
    "total_trades": 47
  }
}
```

---

### **Get Strategy Signals**

Get recent trading signals from a subscribed strategy.

**Endpoint:** `GET /strategies/:id/signals`

**Requires:** Active subscription

**Query Parameters:**
```typescript
{
  limit?: number;  // Max signals to return (default: 20, max: 100)
  since?: string;  // ISO timestamp
}
```

**Example Request:**
```bash
curl -X GET "https://api.algobots.io/v1/strategies/strat_abc123/signals?limit=10" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

**Response:**
```json
{
  "strategy_id": "strat_abc123",
  "signals": [
    {
      "id": "sig_ghi789",
      "timestamp": "2025-10-21T09:30:00Z",
      "action": "buy",
      "symbol": "AAPL",
      "quantity": 100,
      "price": 150.25,
      "order_type": "limit",
      "reason": "Momentum breakout above 20-day SMA",
      "confidence": 0.85
    },
    {
      "id": "sig_jkl012",
      "timestamp": "2025-10-21T10:15:00Z",
      "action": "sell",
      "symbol": "TSLA",
      "quantity": 50,
      "price": 245.80,
      "order_type": "market",
      "reason": "Stop loss triggered",
      "confidence": 1.0
    }
  ]
}
```

---

### **Search Strategies**

Search strategies by keywords, filters, and criteria.

**Endpoint:** `POST /strategies/search`

**Request Body:**
```json
{
  "query": "momentum",
  "filters": {
    "category": ["equities", "options"],
    "min_sharpe": 1.5,
    "max_drawdown": 0.20,
    "min_subscribers": 10,
    "price_range": {
      "min": 0,
      "max": 100
    }
  },
  "sort": "sharpe_desc",
  "page": 1,
  "limit": 20
}
```

**Response:** Same format as List Strategies

---

## 📊 Rate Limits

**Free tier:**
- 100 requests/hour
- 1,000 requests/day

**Pro tier:**
- 1,000 requests/hour
- 10,000 requests/day

**Enterprise:**
- Custom limits

See [Rate Limits](/docs/api-reference/rate-limits) for details.

---

## 🔔 Webhooks

Subscribe to strategy events via webhooks.

**Events:**
- `strategy.signal` - New trading signal
- `strategy.updated` - Strategy updated
- `subscription.created` - New subscription
- `subscription.canceled` - Subscription canceled

See [WebSocket API](/docs/api-reference/websocket-api) for real-time updates.

---

## 📚 Related Documentation

- [Authentication](/docs/api-reference/authentication)
- [WebSocket API](/docs/api-reference/websocket-api)
- [Rate Limits](/docs/api-reference/rate-limits)
- [Trading API](/docs/api-reference/trading-api)

---

**Need help? Contact support@algobots.io** 📧
