# API Authentication

**Last Updated:** October 21, 2025  
**Reading Time:** 10 minutes

---

## 🔐 Overview

The AlgoBots API uses **API keys** for authentication. All requests must include a valid API key in the `Authorization` header.

**Base URL:** `https://nlarqskxvmgfxlkutxpy.supabase.co/functions/v1/make-server-69285e23`

---

## 🔑 Getting Your API Key

### **Step 1: Go to Settings**
Navigate to **Settings** → **API Keys** in your dashboard.

### **Step 2: Create API Key**
Click **"Generate New API Key"**.

### **Step 3: Name Your Key**
Give it a descriptive name (e.g., "Production Bot", "Testing").

### **Step 4: Copy & Save**
**⚠️ Important:** Copy the key immediately. You won't be able to see it again!

### **Step 5: Store Securely**
Never commit API keys to Git. Use environment variables.

---

## 🔒 API Key Types

### **Read-Only Keys**
- View strategies
- Get performance data
- Read portfolio
- **Cannot:** Place trades, modify account

**Use for:** Public apps, dashboards, analytics

### **Read-Write Keys**
- Everything read-only can do
- Place trades
- Modify subscriptions
- Update settings

**Use for:** Trading bots, automation

### **Admin Keys**
- Full account access
- Delete strategies
- Manage billing

**Use for:** Backend services only

---

## 📡 Making Authenticated Requests

### **Authentication Header**

All requests must include:

```http
Authorization: Bearer YOUR_API_KEY
```

### **Example Request (cURL)**

```bash
curl -X GET \
  'https://nlarqskxvmgfxlkutxpy.supabase.co/functions/v1/make-server-69285e23/strategies/marketplace' \
  -H 'Authorization: Bearer sk_live_abc123...' \
  -H 'Content-Type: application/json'
```

### **Example Request (Python)**

```python
import requests

API_KEY = 'sk_live_abc123...'
BASE_URL = 'https://nlarqskxvmgfxlkutxpy.supabase.co/functions/v1/make-server-69285e23'

headers = {
    'Authorization': f'Bearer {API_KEY}',
    'Content-Type': 'application/json'
}

response = requests.get(f'{BASE_URL}/strategies/marketplace', headers=headers)
data = response.json()
print(data)
```

### **Example Request (JavaScript)**

```javascript
const API_KEY = 'sk_live_abc123...'
const BASE_URL = 'https://nlarqskxvmgfxlkutxpy.supabase.co/functions/v1/make-server-69285e23'

const response = await fetch(`${BASE_URL}/strategies/marketplace`, {
  headers: {
    'Authorization': `Bearer ${API_KEY}`,
    'Content-Type': 'application/json'
  }
})

const data = await response.json()
console.log(data)
```

---

## 🔐 Security Best Practices

### **1. Never Hardcode API Keys**

**❌ Bad:**
```python
API_KEY = 'sk_live_abc123...'  # Hardcoded!
```

**✅ Good:**
```python
import os
API_KEY = os.environ.get('ALGOBOTS_API_KEY')
```

### **2. Use Environment Variables**

**`.env` file:**
```bash
ALGOBOTS_API_KEY=sk_live_abc123...
ALGOBOTS_BASE_URL=https://nlarqskxvmgfxlkutxpy.supabase.co/functions/v1/make-server-69285e23
```

**Load in code:**
```python
from dotenv import load_dotenv
load_dotenv()

API_KEY = os.getenv('ALGOBOTS_API_KEY')
```

### **3. Add `.env` to `.gitignore`**

```gitignore
# .gitignore
.env
.env.local
*.key
secrets/
```

### **4. Rotate Keys Regularly**

Generate new keys every 90 days. Delete old keys.

### **5. Use Different Keys for Different Environments**

- `sk_test_...` for development
- `sk_live_...` for production

### **6. Limit Key Permissions**

Use read-only keys when possible. Only use read-write for trading bots.

### **7. Monitor Key Usage**

Check API key usage in dashboard. Revoke suspicious keys immediately.

---

## ⚠️ Error Responses

### **401 Unauthorized**

**Cause:** Missing or invalid API key

```json
{
  "error": "Unauthorized",
  "message": "Invalid API key"
}
```

**Solution:** Check API key is correct and active.

### **403 Forbidden**

**Cause:** API key doesn't have permission

```json
{
  "error": "Forbidden",
  "message": "This API key does not have permission to perform this action"
}
```

**Solution:** Use a read-write key or upgrade permissions.

### **429 Too Many Requests**

**Cause:** Rate limit exceeded

```json
{
  "error": "Rate limit exceeded",
  "message": "You have exceeded the rate limit. Try again in 60 seconds.",
  "retry_after": 60
}
```

**Solution:** Implement exponential backoff. See [Rate Limits](/docs/api-reference/rate-limits).

---

## 📊 Rate Limits

### **By Plan:**

| Plan | Requests/Minute | Requests/Day |
|------|----------------|--------------|
| Free | 60 | 1,000 |
| Pro | 300 | 10,000 |
| Enterprise | 1,000 | 100,000 |

### **Rate Limit Headers:**

Every response includes:

```http
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 45
X-RateLimit-Reset: 1634567890
```

### **Handling Rate Limits:**

```python
import time

def make_request_with_retry(url, headers, max_retries=3):
    for attempt in range(max_retries):
        response = requests.get(url, headers=headers)
        
        if response.status_code == 429:
            retry_after = int(response.headers.get('Retry-After', 60))
            print(f'Rate limited. Retrying in {retry_after}s...')
            time.sleep(retry_after)
            continue
            
        return response
    
    raise Exception('Max retries exceeded')
```

---

## 🔧 Testing Authentication

### **Test Your API Key:**

```bash
curl -X GET \
  'https://nlarqskxvmgfxlkutxpy.supabase.co/functions/v1/make-server-69285e23/health' \
  -H 'Authorization: Bearer YOUR_API_KEY'
```

**Expected Response:**

```json
{
  "status": "ok",
  "message": "AlgoBots API is running",
  "timestamp": "2025-10-21T05:00:00Z",
  "user_id": "user_abc123",
  "api_key_name": "Production Bot"
}
```

---

## 🎯 Common Use Cases

### **1. Get Marketplace Strategies**

```python
import requests
import os

API_KEY = os.getenv('ALGOBOTS_API_KEY')
BASE_URL = 'https://nlarqskxvmgfxlkutxpy.supabase.co/functions/v1/make-server-69285e23'

headers = {
    'Authorization': f'Bearer {API_KEY}',
    'Content-Type': 'application/json'
}

# Get all strategies
response = requests.get(f'{BASE_URL}/strategies/marketplace', headers=headers)
strategies = response.json()

for strategy in strategies['data']:
    print(f"{strategy['name']}: {strategy['stats']['sharpeRatio']}")
```

### **2. Subscribe to Strategy**

```python
# Subscribe to a strategy
strategy_id = 'strategy_abc123'
response = requests.post(
    f'{BASE_URL}/subscriptions/create',
    headers=headers,
    json={'strategyId': strategy_id}
)

subscription = response.json()
print(f"Subscribed! ID: {subscription['data']['id']}")
```

### **3. Start Paper Trading**

```python
# Start paper trading session
user_id = 'user_abc123'
strategy_id = 'strategy_abc123'

response = requests.post(
    f'{BASE_URL}/api/v1/paper-trading/start',
    headers=headers,
    json={
        'userId': user_id,
        'strategyId': strategy_id
    }
)

session = response.json()
print(f"Session started: {session['data']['sessionId']}")
```

### **4. Get Portfolio Performance**

```python
# Get your portfolio
user_id = 'user_abc123'
response = requests.get(
    f'{BASE_URL}/portfolio/{user_id}',
    headers=headers
)

portfolio = response.json()
print(f"Total Value: ${portfolio['data']['totalValue']}")
print(f"Total P&L: ${portfolio['data']['totalPnL']}")
```

---

## 🔄 Webhook Authentication

### **Verifying Webhook Signatures:**

When you receive webhooks, verify the signature:

```python
import hmac
import hashlib

def verify_webhook_signature(payload, signature, secret):
    expected_signature = hmac.new(
        secret.encode(),
        payload.encode(),
        hashlib.sha256
    ).hexdigest()
    
    return hmac.compare_digest(signature, f'sha256={expected_signature}')

# In your webhook handler
@app.route('/webhook', methods=['POST'])
def handle_webhook():
    payload = request.get_data(as_text=True)
    signature = request.headers.get('X-Webhook-Signature')
    secret = os.getenv('WEBHOOK_SECRET')
    
    if not verify_webhook_signature(payload, signature, secret):
        return 'Invalid signature', 401
    
    # Process webhook
    data = request.json
    print(f"Event: {data['event']}")
    
    return 'OK', 200
```

---

## 📚 SDK Libraries

### **Official SDKs:**

**Python:**
```bash
pip install algobots-python
```

```python
from algobots import AlgoBotsClient

client = AlgoBotsClient(api_key=os.getenv('ALGOBOTS_API_KEY'))
strategies = client.strategies.list()
```

**JavaScript/TypeScript:**
```bash
npm install @algobots/sdk
```

```javascript
import { AlgoBotsClient } from '@algobots/sdk'

const client = new AlgoBotsClient({
  apiKey: process.env.ALGOBOTS_API_KEY
})

const strategies = await client.strategies.list()
```

**Coming Soon:**
- Ruby
- Go
- Java
- PHP

---

## 🔧 Troubleshooting

### **"Invalid API Key" Error**

**Check:**
1. API key is correct (no extra spaces)
2. API key is active (not revoked)
3. Using correct environment (test vs live)
4. Header format: `Authorization: Bearer sk_live_...`

### **"Forbidden" Error**

**Check:**
1. API key has correct permissions
2. Using read-write key for write operations
3. Account has active subscription (for some endpoints)

### **"Rate Limit Exceeded" Error**

**Solutions:**
1. Implement exponential backoff
2. Cache responses
3. Batch requests
4. Upgrade plan for higher limits

---

## 📖 Next Steps

- [Strategies API](/docs/api-reference/strategies-api) - Browse and subscribe
- [Trading API](/docs/api-reference/trading-api) - Execute trades
- [Webhooks](/docs/api-reference/webhooks) - Real-time events
- [Rate Limits](/docs/api-reference/rate-limits) - Understand limits

---

## 🆘 Need Help?

- [API Reference](/docs/api-reference) - Full documentation
- [Code Examples](https://github.com/algobots/examples) - Sample code
- [Contact Support](/docs/troubleshooting/contact-support) - Get help

---

**Secure your API keys and happy coding! 🔐**
