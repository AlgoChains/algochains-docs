# Trading API Reference

**Last Updated:** October 21, 2025  
**Base URL:** `https://api.algobots.io/v1`

---

## 🎯 Overview

Execute trades, manage positions, and monitor your portfolio programmatically.

---

## 🔐 Authentication

Required for all endpoints. See [Authentication Guide](/docs/api-reference/authentication).

---

## 📋 Orders

### **Place Order**

**Endpoint:** `POST /trading/orders`

**Request:**
```json
{
  "symbol": "AAPL",
  "action": "buy",
  "quantity": 100,
  "order_type": "limit",
  "limit_price": 150.00,
  "time_in_force": "day"
}
```

**Response:**
```json
{
  "order_id": "ord_abc123",
  "status": "pending",
  "symbol": "AAPL",
  "action": "buy",
  "quantity": 100,
  "filled_quantity": 0,
  "order_type": "limit",
  "limit_price": 150.00,
  "created_at": "2025-10-21T09:30:00Z"
}
```

---

### **Get Order Status**

**Endpoint:** `GET /trading/orders/:id`

**Response:**
```json
{
  "order_id": "ord_abc123",
  "status": "filled",
  "symbol": "AAPL",
  "action": "buy",
  "quantity": 100,
  "filled_quantity": 100,
  "avg_fill_price": 149.85,
  "total_cost": 14985.00,
  "commission": 1.00,
  "created_at": "2025-10-21T09:30:00Z",
  "filled_at": "2025-10-21T09:31:15Z"
}
```

---

### **Cancel Order**

**Endpoint:** `DELETE /trading/orders/:id`

---

### **List Orders**

**Endpoint:** `GET /trading/orders`

**Query:** `?status=open&limit=50`

---

## 📊 Positions

### **Get Positions**

**Endpoint:** `GET /trading/positions`

**Response:**
```json
{
  "positions": [
    {
      "symbol": "AAPL",
      "quantity": 100,
      "avg_entry_price": 149.85,
      "current_price": 152.30,
      "market_value": 15230.00,
      "unrealized_pnl": 245.00,
      "unrealized_pnl_percent": 0.0163,
      "cost_basis": 14985.00
    }
  ],
  "total_market_value": 15230.00,
  "total_unrealized_pnl": 245.00
}
```

---

### **Close Position**

**Endpoint:** `POST /trading/positions/:symbol/close`

---

## 💰 Account

### **Get Account Info**

**Endpoint:** `GET /trading/account`

**Response:**
```json
{
  "account_id": "acc_xyz789",
  "buying_power": 25000.00,
  "cash": 10000.00,
  "portfolio_value": 35000.00,
  "equity": 35000.00,
  "day_trade_count": 2,
  "pattern_day_trader": false
}
```

---

## 📈 Portfolio

### **Get Portfolio History**

**Endpoint:** `GET /trading/portfolio/history`

**Query:** `?period=month&interval=day`

---

## 📚 Related

- [Strategies API](/docs/api-reference/strategies-api)
- [Live Trading Guide](/docs/trading/live-trading)
- [Order Types](/docs/trading/order-types)

---

**Full API documentation at api.algobots.io** 📖
