# Webhooks

Receive real-time notifications from AlgoChains.

---

## What are Webhooks?

Webhooks allow your application to receive real-time notifications when events occur on AlgoChains.

---

## Setup

### 1. Create Webhook Endpoint

Create an HTTPS endpoint that accepts POST requests:

```javascript
// Express.js example
app.post('/webhooks/algochains', (req, res) => {
  const event = req.body;
  
  // Verify signature
  if (!verifySignature(req)) {
    return res.status(401).send('Invalid signature');
  }
  
  // Handle event
  switch (event.type) {
    case 'trade.executed':
      handleTradeExecuted(event.data);
      break;
    case 'position.opened':
      handlePositionOpened(event.data);
      break;
    // ... more events
  }
  
  res.status(200).send('OK');
});
```

### 2. Register Webhook

1. Go to [Account Settings](https://algochains.io/account/webhooks)
2. Click **"Add Webhook"**
3. Enter your endpoint URL
4. Select events to receive
5. Save webhook
6. Copy signing secret

---

## Events

### trade.executed

Triggered when a trade is executed.

```json
{
  "type": "trade.executed",
  "timestamp": "2025-10-23T12:00:00Z",
  "data": {
    "tradeId": "trade_123",
    "userId": "user_456",
    "strategyId": "strat_789",
    "symbol": "AAPL",
    "side": "buy",
    "quantity": 10,
    "price": 150.25,
    "pnl": null,
    "isPaper": false
  }
}
```

### position.opened

Triggered when a new position is opened.

```json
{
  "type": "position.opened",
  "timestamp": "2025-10-23T12:00:00Z",
  "data": {
    "positionId": "pos_123",
    "userId": "user_456",
    "strategyId": "strat_789",
    "symbol": "AAPL",
    "quantity": 10,
    "avgEntryPrice": 150.25,
    "isPaper": false
  }
}
```

### position.closed

Triggered when a position is closed.

```json
{
  "type": "position.closed",
  "timestamp": "2025-10-23T12:00:00Z",
  "data": {
    "positionId": "pos_123",
    "userId": "user_456",
    "strategyId": "strat_789",
    "symbol": "AAPL",
    "quantity": 10,
    "avgEntryPrice": 150.25,
    "exitPrice": 155.50,
    "realizedPnl": 52.50,
    "isPaper": false
  }
}
```

### strategy.paused

Triggered when a strategy is paused.

```json
{
  "type": "strategy.paused",
  "timestamp": "2025-10-23T12:00:00Z",
  "data": {
    "strategyId": "strat_789",
    "userId": "user_456",
    "reason": "daily_loss_limit",
    "pausedBy": "system"
  }
}
```

### alert.triggered

Triggered when an alert fires.

```json
{
  "type": "alert.triggered",
  "timestamp": "2025-10-23T12:00:00Z",
  "data": {
    "alertId": "alert_123",
    "userId": "user_456",
    "alertType": "price",
    "symbol": "AAPL",
    "condition": "above",
    "targetPrice": 150.00,
    "currentPrice": 150.25
  }
}
```

### subscription.created

Triggered when a user subscribes to a strategy.

```json
{
  "type": "subscription.created",
  "timestamp": "2025-10-23T12:00:00Z",
  "data": {
    "subscriptionId": "sub_123",
    "userId": "user_456",
    "strategyId": "strat_789",
    "billingCycle": "monthly",
    "price": 49.00
  }
}
```

### subscription.cancelled

Triggered when a subscription is cancelled.

```json
{
  "type": "subscription.cancelled",
  "timestamp": "2025-10-23T12:00:00Z",
  "data": {
    "subscriptionId": "sub_123",
    "userId": "user_456",
    "strategyId": "strat_789",
    "reason": "user_requested",
    "expiresAt": "2025-11-23T12:00:00Z"
  }
}
```

---

## Security

### Verify Webhook Signature

All webhooks include a signature header for verification:

```javascript
const crypto = require('crypto');

function verifySignature(req) {
  const signature = req.headers['x-algochains-signature'];
  const secret = process.env.WEBHOOK_SECRET;
  
  const hmac = crypto
    .createHmac('sha256', secret)
    .update(JSON.stringify(req.body))
    .digest('hex');
  
  return signature === hmac;
}
```

### Best Practices

- ✅ Always verify signatures
- ✅ Use HTTPS endpoints only
- ✅ Return 200 OK quickly
- ✅ Process events asynchronously
- ✅ Implement idempotency
- ✅ Log all webhook events

---

## Retry Logic

If your endpoint fails:
- **Retry 1:** After 1 minute
- **Retry 2:** After 5 minutes
- **Retry 3:** After 15 minutes
- **Retry 4:** After 1 hour
- **Retry 5:** After 6 hours

After 5 failed attempts, the webhook is disabled and you're notified.

---

## Testing

### Test Webhook

1. Go to [Webhooks Settings](https://algochains.io/account/webhooks)
2. Select your webhook
3. Click **"Send Test Event"**
4. Choose event type
5. Verify your endpoint receives it

### Local Testing

Use ngrok to test locally:

```bash
# Start ngrok
ngrok http 3000

# Use ngrok URL as webhook endpoint
https://abc123.ngrok.io/webhooks/algochains
```

---

## Monitoring

### Webhook Dashboard

View webhook activity:
- Delivery success rate
- Failed deliveries
- Average response time
- Event history

### Alerts

Get notified when:
- Webhook fails 3+ times
- Response time > 5 seconds
- Webhook disabled

---

## Rate Limits

- **Max endpoints:** 10 per account
- **Max events:** 10,000/day (Free), Unlimited (Pro/Enterprise)
- **Max payload size:** 1 MB
- **Timeout:** 30 seconds

---

## Examples

### Node.js + Express

```javascript
const express = require('express');
const crypto = require('crypto');

const app = express();
app.use(express.json());

app.post('/webhooks/algochains', (req, res) => {
  // Verify signature
  const signature = req.headers['x-algochains-signature'];
  const secret = process.env.WEBHOOK_SECRET;
  const hmac = crypto
    .createHmac('sha256', secret)
    .update(JSON.stringify(req.body))
    .digest('hex');
  
  if (signature !== hmac) {
    return res.status(401).send('Invalid signature');
  }
  
  // Handle event
  const { type, data } = req.body;
  console.log(`Received ${type} event:`, data);
  
  // Process asynchronously
  processEvent(type, data).catch(console.error);
  
  // Respond immediately
  res.status(200).send('OK');
});

app.listen(3000);
```

### Python + Flask

```python
from flask import Flask, request
import hmac
import hashlib
import json

app = Flask(__name__)

@app.route('/webhooks/algochains', methods=['POST'])
def webhook():
    # Verify signature
    signature = request.headers.get('X-AlgoChains-Signature')
    secret = os.environ['WEBHOOK_SECRET']
    
    hmac_obj = hmac.new(
        secret.encode(),
        request.data,
        hashlib.sha256
    )
    expected_signature = hmac_obj.hexdigest()
    
    if signature != expected_signature:
        return 'Invalid signature', 401
    
    # Handle event
    event = request.json
    print(f"Received {event['type']} event")
    
    # Process asynchronously
    process_event.delay(event)
    
    return 'OK', 200

if __name__ == '__main__':
    app.run(port=3000)
```

---

## Need Help?

- 📖 [API Documentation](./api-reference.md)
- 💬 [Discord Community](https://discord.gg/algochains)
- 📧 [Contact Support](../troubleshooting/contact-support.md)

---

**Setup webhooks:** [Account Settings →](https://algochains.io/account/webhooks)
