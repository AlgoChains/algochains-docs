# WebSocket API Guide

**Last Updated:** October 21, 2025  
**Reading Time:** 10 minutes

---

## 🎯 Overview

Connect to AlgoBots WebSocket API for real-time updates on trades, portfolio changes, strategy signals, and market data.

**WebSocket URL:** `wss://nlarqskxvmgfxlkutxpy.supabase.co/functions/v1/make-server-69285e23/ws`

---

## 🔌 Connection

### **JavaScript/TypeScript:**

```javascript
const ws = new WebSocket('wss://nlarqskxvmgfxlkutxpy.supabase.co/functions/v1/make-server-69285e23/ws');

// Authenticate
ws.onopen = () => {
  ws.send(JSON.stringify({
    type: 'auth',
    token: 'YOUR_API_KEY'
  }));
};

// Handle messages
ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log('Received:', data);
};

// Handle errors
ws.onerror = (error) => {
  console.error('WebSocket error:', error);
};

// Handle close
ws.onclose = () => {
  console.log('WebSocket closed');
};
```

---

### **Python:**

```python
import websocket
import json

def on_message(ws, message):
    data = json.loads(message)
    print('Received:', data)

def on_error(ws, error):
    print('Error:', error)

def on_close(ws, close_status_code, close_msg):
    print('WebSocket closed')

def on_open(ws):
    # Authenticate
    ws.send(json.dumps({
        'type': 'auth',
        'token': 'YOUR_API_KEY'
    }))

ws = websocket.WebSocketApp(
    'wss://nlarqskxvmgfxlkutxpy.supabase.co/functions/v1/make-server-69285e23/ws',
    on_message=on_message,
    on_error=on_error,
    on_close=on_close,
    on_open=on_open
)

ws.run_forever()
```

---

## 📡 Available Channels

### **1. Trades Channel**

**Subscribe:**
```json
{
  "type": "subscribe",
  "channel": "trades",
  "userId": "user_abc123"
}
```

**Messages:**
```json
{
  "type": "trade",
  "data": {
    "tradeId": "trade_xyz789",
    "strategyId": "strategy_abc123",
    "symbol": "AAPL",
    "side": "buy",
    "quantity": 10,
    "price": 150.25,
    "timestamp": "2025-10-21T10:30:00Z"
  }
}
```

---

### **2. Portfolio Channel**

**Subscribe:**
```json
{
  "type": "subscribe",
  "channel": "portfolio",
  "userId": "user_abc123"
}
```

**Messages:**
```json
{
  "type": "portfolio_update",
  "data": {
    "totalValue": 12500.50,
    "cash": 2500.00,
    "positions": [
      {
        "symbol": "AAPL",
        "quantity": 50,
        "avgPrice": 150.00,
        "currentPrice": 152.50,
        "unrealizedPnL": 125.00
      }
    ],
    "totalPnL": 2500.50,
    "totalPnLPercent": 25.0
  }
}
```

---

### **3. Strategy Signals Channel**

**Subscribe:**
```json
{
  "type": "subscribe",
  "channel": "signals",
  "strategyId": "strategy_abc123"
}
```

**Messages:**
```json
{
  "type": "signal",
  "data": {
    "strategyId": "strategy_abc123",
    "signal": "buy",
    "symbol": "TSLA",
    "confidence": 0.85,
    "reason": "Breakout above resistance",
    "timestamp": "2025-10-21T10:30:00Z"
  }
}
```

---

### **4. Market Data Channel**

**Subscribe:**
```json
{
  "type": "subscribe",
  "channel": "market",
  "symbols": ["AAPL", "TSLA", "NVDA"]
}
```

**Messages:**
```json
{
  "type": "quote",
  "data": {
    "symbol": "AAPL",
    "bid": 150.20,
    "ask": 150.25,
    "last": 150.23,
    "volume": 1234567,
    "timestamp": "2025-10-21T10:30:00Z"
  }
}
```

---

### **5. Notifications Channel**

**Subscribe:**
```json
{
  "type": "subscribe",
  "channel": "notifications",
  "userId": "user_abc123"
}
```

**Messages:**
```json
{
  "type": "notification",
  "data": {
    "id": "notif_123",
    "title": "Strategy Alert",
    "message": "Your strategy hit a stop loss",
    "severity": "warning",
    "timestamp": "2025-10-21T10:30:00Z"
  }
}
```

---

## 🔐 Authentication

### **API Key Authentication:**

```javascript
// Send auth message immediately after connection
ws.onopen = () => {
  ws.send(JSON.stringify({
    type: 'auth',
    token: 'YOUR_API_KEY'
  }));
};
```

**Response:**
```json
{
  "type": "auth_success",
  "userId": "user_abc123",
  "expiresAt": "2025-10-21T11:30:00Z"
}
```

**Error:**
```json
{
  "type": "auth_error",
  "message": "Invalid API key"
}
```

---

## 📨 Message Format

### **Client → Server:**

**Subscribe:**
```json
{
  "type": "subscribe",
  "channel": "trades",
  "userId": "user_abc123"
}
```

**Unsubscribe:**
```json
{
  "type": "unsubscribe",
  "channel": "trades"
}
```

**Ping:**
```json
{
  "type": "ping"
}
```

---

### **Server → Client:**

**Data Message:**
```json
{
  "type": "trade",
  "channel": "trades",
  "data": { ... }
}
```

**Pong:**
```json
{
  "type": "pong",
  "timestamp": "2025-10-21T10:30:00Z"
}
```

**Error:**
```json
{
  "type": "error",
  "message": "Channel not found",
  "code": "CHANNEL_NOT_FOUND"
}
```

---

## 🔄 Reconnection Logic

### **Automatic Reconnection:**

```javascript
class ReconnectingWebSocket {
  constructor(url, options = {}) {
    this.url = url;
    this.reconnectDelay = options.reconnectDelay || 1000;
    this.maxReconnectDelay = options.maxReconnectDelay || 30000;
    this.reconnectAttempts = 0;
    this.connect();
  }

  connect() {
    this.ws = new WebSocket(this.url);
    
    this.ws.onopen = () => {
      console.log('Connected');
      this.reconnectAttempts = 0;
      this.authenticate();
      this.resubscribe();
    };

    this.ws.onclose = () => {
      console.log('Disconnected, reconnecting...');
      this.reconnect();
    };

    this.ws.onerror = (error) => {
      console.error('Error:', error);
    };

    this.ws.onmessage = (event) => {
      this.handleMessage(JSON.parse(event.data));
    };
  }

  reconnect() {
    const delay = Math.min(
      this.reconnectDelay * Math.pow(2, this.reconnectAttempts),
      this.maxReconnectDelay
    );
    
    this.reconnectAttempts++;
    
    setTimeout(() => {
      this.connect();
    }, delay);
  }

  authenticate() {
    this.send({
      type: 'auth',
      token: this.apiKey
    });
  }

  resubscribe() {
    // Re-subscribe to all channels
    this.subscriptions.forEach(channel => {
      this.subscribe(channel);
    });
  }

  send(data) {
    if (this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data));
    }
  }
}
```

---

## 💓 Heartbeat

### **Keep Connection Alive:**

```javascript
// Send ping every 30 seconds
setInterval(() => {
  ws.send(JSON.stringify({ type: 'ping' }));
}, 30000);

// Handle pong
ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  
  if (data.type === 'pong') {
    console.log('Connection alive');
  }
};
```

---

## 📊 Rate Limits

**Connection Limits:**
- Max 5 connections per user
- Max 100 subscriptions per connection
- Max 1000 messages/minute

**If exceeded:**
```json
{
  "type": "error",
  "code": "RATE_LIMIT_EXCEEDED",
  "message": "Too many messages",
  "retryAfter": 60
}
```

---

## 🎯 Complete Example

### **Real-Time Trading Dashboard:**

```javascript
class TradingDashboard {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.ws = null;
    this.subscriptions = new Set();
    this.connect();
  }

  connect() {
    this.ws = new WebSocket(
      'wss://nlarqskxvmgfxlkutxpy.supabase.co/functions/v1/make-server-69285e23/ws'
    );

    this.ws.onopen = () => {
      console.log('Connected to AlgoBots');
      this.authenticate();
    };

    this.ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      this.handleMessage(message);
    };

    this.ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    this.ws.onclose = () => {
      console.log('Disconnected, reconnecting in 5s...');
      setTimeout(() => this.connect(), 5000);
    };
  }

  authenticate() {
    this.send({
      type: 'auth',
      token: this.apiKey
    });
  }

  subscribe(channel, params = {}) {
    this.send({
      type: 'subscribe',
      channel: channel,
      ...params
    });
    this.subscriptions.add(channel);
  }

  handleMessage(message) {
    switch (message.type) {
      case 'auth_success':
        console.log('Authenticated');
        this.onAuthenticated();
        break;

      case 'trade':
        this.onTrade(message.data);
        break;

      case 'portfolio_update':
        this.onPortfolioUpdate(message.data);
        break;

      case 'signal':
        this.onSignal(message.data);
        break;

      case 'quote':
        this.onQuote(message.data);
        break;

      case 'error':
        console.error('Error:', message.message);
        break;
    }
  }

  onAuthenticated() {
    // Subscribe to channels
    this.subscribe('trades', { userId: 'user_abc123' });
    this.subscribe('portfolio', { userId: 'user_abc123' });
    this.subscribe('market', { symbols: ['AAPL', 'TSLA'] });
  }

  onTrade(trade) {
    console.log('New trade:', trade);
    // Update UI
    this.updateTradesList(trade);
  }

  onPortfolioUpdate(portfolio) {
    console.log('Portfolio update:', portfolio);
    // Update UI
    this.updatePortfolioDisplay(portfolio);
  }

  onSignal(signal) {
    console.log('Strategy signal:', signal);
    // Show notification
    this.showNotification(signal);
  }

  onQuote(quote) {
    console.log('Market quote:', quote);
    // Update price display
    this.updatePriceDisplay(quote);
  }

  send(data) {
    if (this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data));
    }
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
    }
  }
}

// Usage
const dashboard = new TradingDashboard('YOUR_API_KEY');
```

---

## 🔧 Troubleshooting

### **Connection Fails**

**Check:**
- API key is valid
- WebSocket URL is correct
- Network allows WebSocket connections
- Firewall not blocking

---

### **Messages Not Received**

**Check:**
- Successfully authenticated
- Subscribed to correct channel
- Channel parameters are correct
- Rate limits not exceeded

---

### **Frequent Disconnections**

**Solutions:**
- Implement heartbeat/ping
- Add reconnection logic
- Check network stability
- Reduce message frequency

---

## 📚 Resources

- [REST API Reference](/docs/api-reference/authentication)
- [Rate Limits](/docs/api-reference/rate-limits)
- [Contact Support](/docs/troubleshooting/contact-support)

---

**Real-time data at your fingertips! 🚀**
