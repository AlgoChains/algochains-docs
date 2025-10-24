# API Rate Limits

**Last Updated:** October 21, 2025

---

## 🎯 Overview

Rate limits protect our API from abuse and ensure fair usage for all users.

---

## 📊 Rate Limit Tiers

### **Free Tier**

**Limits:**
- 100 requests/hour
- 1,000 requests/day
- 10,000 requests/month

**Best for:** Testing, personal projects

---

### **Pro Tier ($49/month)**

**Limits:**
- 1,000 requests/hour
- 10,000 requests/day
- 100,000 requests/month

**Best for:** Active traders, small apps

---

### **Enterprise (Custom)**

**Limits:**
- Custom rate limits
- Dedicated support
- SLA guarantees

**Best for:** Institutional traders, large apps

---

## 📋 Rate Limit Headers

**Every response includes:**

```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 987
X-RateLimit-Reset: 1698765432
```

---

## ⚠️ Rate Limit Exceeded

**Status:** `429 Too Many Requests`

**Response:**
```json
{
  "error": "rate_limit_exceeded",
  "message": "Rate limit exceeded. Try again in 45 seconds.",
  "retry_after": 45
}
```

**What to do:**
1. Wait for `retry_after` seconds
2. Implement exponential backoff
3. Cache responses
4. Upgrade tier if needed

---

## 💡 Best Practices

### **Implement Backoff**

```python
import time

def api_call_with_retry(url, max_retries=3):
    for attempt in range(max_retries):
        response = requests.get(url)
        
        if response.status_code == 429:
            retry_after = int(response.headers.get('Retry-After', 60))
            time.sleep(retry_after)
            continue
            
        return response
    
    raise Exception("Max retries exceeded")
```

---

### **Cache Responses**

```python
from functools import lru_cache
import time

@lru_cache(maxsize=100)
def get_strategy(strategy_id, cache_time):
    # cache_time changes every 5 minutes
    return api.get_strategy(strategy_id)

# Use it
cache_key = int(time.time() / 300)  # 5-minute buckets
strategy = get_strategy("strat_abc123", cache_key)
```

---

### **Batch Requests**

Instead of:
```python
for strategy_id in strategy_ids:
    get_strategy(strategy_id)  # 100 requests
```

Do:
```python
get_strategies(strategy_ids)  # 1 request
```

---

## 📈 Monitoring Usage

### **Check Current Usage**

**Endpoint:** `GET /account/usage`

**Response:**
```json
{
  "period": "hour",
  "used": 87,
  "limit": 1000,
  "remaining": 913,
  "reset_at": "2025-10-21T10:00:00Z"
}
```

---

## 🚀 Upgrade Tier

**Need higher limits?**

1. Go to Settings → API
2. Click "Upgrade Plan"
3. Choose Pro or Enterprise
4. Limits increase immediately

---

## 📚 Related

- [Authentication](/docs/api-reference/authentication)
- [Strategies API](/docs/api-reference/strategies-api)
- [Trading API](/docs/api-reference/trading-api)

---

**Questions? support@algobots.io** 📧
