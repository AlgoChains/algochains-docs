# Error Codes Reference

**Last Updated:** October 21, 2025

---

## 🎯 Overview

Complete reference of AlgoBots error codes and how to resolve them.

---

## 🔐 Authentication Errors (1000-1099)

### **1001: Invalid API Key**

**Message:** "API key is invalid or expired"

**Cause:** API key doesn't exist or was revoked

**Fix:**
1. Check API key is correct
2. Generate new key if needed
3. Update application

---

### **1002: Unauthorized**

**Message:** "Authentication required"

**Cause:** No API key provided

**Fix:** Include `Authorization: Bearer YOUR_KEY` header

---

### **1003: Insufficient Permissions**

**Message:** "API key lacks required permissions"

**Cause:** Key doesn't have write access

**Fix:** Generate new key with correct permissions

---

## 💳 Payment Errors (2000-2099)

### **2001: Payment Failed**

**Message:** "Payment method declined"

**Cause:** Card declined by bank

**Fix:**
1. Check card details
2. Contact bank
3. Try different card

---

### **2002: Insufficient Funds**

**Message:** "Insufficient funds in account"

**Cause:** Not enough money in account

**Fix:** Add funds or use different payment method

---

### **2003: Subscription Inactive**

**Message:** "Subscription is not active"

**Cause:** Payment failed or subscription canceled

**Fix:** Update payment method and resubscribe

---

## 📊 Trading Errors (3000-3099)

### **3001: Insufficient Buying Power**

**Message:** "Not enough buying power for trade"

**Cause:** Trade exceeds available capital

**Fix:**
1. Reduce position size
2. Close other positions
3. Add funds

---

### **3002: Market Closed**

**Message:** "Market is currently closed"

**Cause:** Trying to trade outside market hours

**Fix:** Wait for market open or use extended hours

---

### **3003: Invalid Symbol**

**Message:** "Symbol not found or not supported"

**Cause:** Invalid ticker symbol

**Fix:** Check symbol spelling and availability

---

### **3004: Order Rejected**

**Message:** "Order rejected by broker"

**Cause:** Various reasons (price, size, etc.)

**Fix:** Check order details and broker requirements

---

### **3005: Position Limit Exceeded**

**Message:** "Maximum position limit reached"

**Cause:** Too many open positions

**Fix:** Close some positions before opening new ones

---

## 🎯 Strategy Errors (4000-4099)

### **4001: Strategy Not Found**

**Message:** "Strategy does not exist"

**Cause:** Invalid strategy ID

**Fix:** Check strategy ID is correct

---

### **4002: Not Subscribed**

**Message:** "Not subscribed to this strategy"

**Cause:** Trying to access strategy without subscription

**Fix:** Subscribe to strategy first

---

### **4003: Strategy Validation Failed**

**Message:** "Strategy code failed validation"

**Cause:** Code has errors or security issues

**Fix:** Review validation report and fix issues

---

### **4004: Backtest Failed**

**Message:** "Backtest execution failed"

**Cause:** Runtime error in strategy code

**Fix:** Check logs, fix code, resubmit

---

## 📈 Rate Limit Errors (5000-5099)

### **5001: Rate Limit Exceeded**

**Message:** "Too many requests"

**Cause:** Exceeded API rate limit

**Fix:**
1. Wait for rate limit reset
2. Implement backoff
3. Upgrade tier

**Headers:**
```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 0
X-RateLimit-Reset: 1698765432
Retry-After: 45
```

---

### **5002: Daily Limit Exceeded**

**Message:** "Daily request limit reached"

**Cause:** Exceeded daily quota

**Fix:** Wait until next day or upgrade tier

---

## 🔧 System Errors (6000-6099)

### **6001: Internal Server Error**

**Message:** "An internal error occurred"

**Cause:** Server-side issue

**Fix:**
1. Retry request
2. If persists, contact support
3. Check status page

---

### **6002: Service Unavailable**

**Message:** "Service temporarily unavailable"

**Cause:** Maintenance or high load

**Fix:** Wait and retry, check status page

---

### **6003: Timeout**

**Message:** "Request timed out"

**Cause:** Request took too long

**Fix:** Retry with smaller request or contact support

---

## 📝 Validation Errors (7000-7099)

### **7001: Invalid Input**

**Message:** "Invalid request parameters"

**Cause:** Missing or incorrect parameters

**Fix:** Check API documentation for required fields

---

### **7002: Invalid Format**

**Message:** "Data format is invalid"

**Cause:** Wrong data type or format

**Fix:** Ensure correct JSON/data format

---

### **7003: Missing Required Field**

**Message:** "Required field missing"

**Cause:** Required parameter not provided

**Fix:** Include all required fields

---

## 🔒 Security Errors (8000-8099)

### **8001: Account Locked**

**Message:** "Account temporarily locked"

**Cause:** Multiple failed login attempts

**Fix:** Wait 30 minutes or reset password

---

### **8002: Suspicious Activity**

**Message:** "Suspicious activity detected"

**Cause:** Unusual account activity

**Fix:** Verify identity, contact support

---

### **8003: IP Blocked**

**Message:** "IP address blocked"

**Cause:** Abuse detection

**Fix:** Contact support to unblock

---

## 💡 How to Handle Errors

### **In Your Code**

```python
import requests
import time

def api_call_with_retry(url, max_retries=3):
    for attempt in range(max_retries):
        try:
            response = requests.get(url)
            
            if response.status_code == 200:
                return response.json()
            
            elif response.status_code == 429:
                # Rate limit - wait and retry
                retry_after = int(response.headers.get('Retry-After', 60))
                time.sleep(retry_after)
                continue
            
            elif response.status_code >= 500:
                # Server error - exponential backoff
                wait_time = 2 ** attempt
                time.sleep(wait_time)
                continue
            
            else:
                # Client error - don't retry
                error = response.json()
                print(f"Error {error['code']}: {error['message']}")
                return None
                
        except Exception as e:
            print(f"Exception: {e}")
            if attempt < max_retries - 1:
                time.sleep(2 ** attempt)
                continue
            return None
    
    return None
```

---

### **Error Response Format**

```json
{
  "error": {
    "code": 3001,
    "type": "insufficient_buying_power",
    "message": "Not enough buying power for trade",
    "details": {
      "required": 10000.00,
      "available": 5000.00
    },
    "documentation_url": "https://docs.algobots.io/errors/3001"
  }
}
```

---

## 📞 Getting Help

### **If Error Persists**

1. Check [Status Page](https://status.algobots.io)
2. Review [API Documentation](/docs/api-reference/authentication)
3. Search [FAQ](/docs/troubleshooting/faq)
4. Contact [Support](/docs/troubleshooting/contact-support)

**Include:**
- Error code
- Full error message
- Request details
- Timestamp
- Steps to reproduce

---

## 📚 Related

- [Common Issues](/docs/troubleshooting/common-issues)
- [FAQ](/docs/troubleshooting/faq)
- [Contact Support](/docs/troubleshooting/contact-support)
- [API Reference](/docs/api-reference/authentication)

---

**Error codes help us help you faster! 🔧**
