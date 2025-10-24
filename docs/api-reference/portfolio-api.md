# Portfolio API Reference

**Last Updated:** October 21, 2025  
**Base URL:** `https://api.algobots.io/v1`

---

## 🎯 Overview

Manage and monitor your trading portfolio across multiple strategies.

---

## 📊 Endpoints

### **Get Portfolio Summary**

**Endpoint:** `GET /portfolio`

**Response:**
```json
{
  "total_value": 35000.00,
  "cash": 10000.00,
  "positions_value": 25000.00,
  "day_pnl": 450.00,
  "day_pnl_percent": 0.013,
  "total_pnl": 5000.00,
  "total_pnl_percent": 0.167
}
```

---

### **Get Portfolio Performance**

**Endpoint:** `GET /portfolio/performance`

**Query:** `?period=year&interval=day`

**Response:**
```json
{
  "data": [
    {
      "date": "2025-01-01",
      "equity": 30000.00,
      "return": 0.0,
      "drawdown": 0.0
    }
  ],
  "metrics": {
    "total_return": 0.167,
    "sharpe_ratio": 1.65,
    "max_drawdown": -0.12,
    "win_rate": 0.58
  }
}
```

---

### **Get Strategy Allocations**

**Endpoint:** `GET /portfolio/allocations`

**Response:**
```json
{
  "strategies": [
    {
      "strategy_id": "strat_abc123",
      "name": "Momentum Master",
      "allocation": 0.40,
      "value": 14000.00,
      "pnl": 1200.00,
      "pnl_percent": 0.093
    }
  ]
}
```

---

### **Rebalance Portfolio**

**Endpoint:** `POST /portfolio/rebalance`

**Request:**
```json
{
  "target_allocations": {
    "strat_abc123": 0.35,
    "strat_def456": 0.35,
    "strat_ghi789": 0.30
  }
}
```

---

## 📈 Analytics

### **Get Risk Metrics**

**Endpoint:** `GET /portfolio/risk`

**Response:**
```json
{
  "var_95": -850.00,
  "var_99": -1250.00,
  "beta": 1.15,
  "correlation_to_spy": 0.72,
  "volatility": 0.18
}
```

---

## 📚 Related

- [Portfolio Management](/docs/trading/portfolio-management)
- [Trading API](/docs/api-reference/trading-api)
- [Risk Management](/docs/trading/risk-management)

---

**Full docs at api.algobots.io** 📖
