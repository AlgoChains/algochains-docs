# API Reference

Complete API documentation for AlgoChains platform.

---

## Base URL

```
https://nlarqskxvmgfxlkutxpy.supabase.co/functions/v1/make-server-69285e23
```

---

## Authentication

All API requests require authentication using JWT tokens.

[Authentication Guide →](./api-reference/authentication.md)

```bash
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## API Endpoints

### Strategies API

Manage trading strategies.

[Full Documentation →](./api-reference/strategies-api.md)

**Endpoints:**
- `GET /strategies` - List all strategies
- `GET /strategies/:id` - Get strategy details
- `POST /strategies` - Create strategy
- `PUT /strategies/:id` - Update strategy
- `DELETE /strategies/:id` - Delete strategy

### Trading API

Execute and manage trades.

[Full Documentation →](./api-reference/trading-api.md)

**Endpoints:**
- `POST /paper-trading/start` - Start paper trading
- `POST /paper-trading/stop` - Stop paper trading
- `POST /paper-trading/order` - Place order
- `GET /paper-trading/positions` - Get positions
- `GET /paper-trading/trades` - Get trade history

### Portfolio API

Manage portfolios and performance.

[Full Documentation →](./api-reference/portfolio-api.md)

**Endpoints:**
- `GET /portfolio` - Get portfolio summary
- `GET /portfolio/performance` - Get performance metrics
- `GET /portfolio/positions` - Get all positions
- `GET /portfolio/history` - Get historical data

### WebSocket API

Real-time updates and streaming data.

[Full Documentation →](./api-reference/websocket-api.md)

**Channels:**
- `trades` - Real-time trade updates
- `positions` - Position changes
- `market-data` - Live market data
- `alerts` - System alerts

---

## Rate Limits

### Free Tier
- 100 requests/hour
- 1,000 requests/day
- WebSocket: 1 connection

### Pro Tier ($49/month)
- 1,000 requests/hour
- 10,000 requests/day
- WebSocket: 5 connections

### Enterprise Tier ($499/month)
- Unlimited requests
- Unlimited WebSocket connections
- Dedicated infrastructure

[Rate Limits Documentation →](./api-reference/rate-limits.md)

---

## SDKs

### Official SDKs

**Python:**
```bash
pip install algochains
```

**JavaScript/TypeScript:**
```bash
npm install @algochains/sdk
```

**Go:**
```bash
go get github.com/algochains/go-sdk
```

### Community SDKs

- Ruby (community)
- PHP (community)
- Java (community)

---

## Webhooks

Receive real-time notifications.

[Webhooks Documentation →](./webhooks.md)

**Events:**
- `trade.executed` - Trade completed
- `position.opened` - New position
- `position.closed` - Position closed
- `strategy.paused` - Strategy paused
- `alert.triggered` - Alert fired

---

## Error Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 429 | Rate Limit Exceeded |
| 500 | Internal Server Error |

[Full Error Codes →](../troubleshooting/error-codes.md)

---

## Database Schema

View the complete database schema.

[Database Schema →](./database-schema.md)

---

## Examples

### Get All Strategies

```bash
curl -X GET \
  https://nlarqskxvmgfxlkutxpy.supabase.co/functions/v1/make-server-69285e23/strategies \
  -H 'Authorization: Bearer YOUR_JWT_TOKEN'
```

### Start Paper Trading

```bash
curl -X POST \
  https://nlarqskxvmgfxlkutxpy.supabase.co/functions/v1/make-server-69285e23/paper-trading/start \
  -H 'Authorization: Bearer YOUR_JWT_TOKEN' \
  -H 'Content-Type: application/json' \
  -d '{
    "userId": "user_123",
    "strategyId": "momentum-hunter"
  }'
```

[More Examples →](./API_INTEGRATION_EXAMPLES.md)

---

## Support

- 📖 [API Documentation](./api-reference/authentication.md)
- 💬 [Discord Community](https://discord.gg/algochains)
- 📧 [Contact Support](../troubleshooting/contact-support.md)

---

**Start building:** [Get API Keys →](https://algochains.io/account/api-keys)
