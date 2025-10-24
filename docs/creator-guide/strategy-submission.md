# Strategy Submission Guide

**Last Updated:** October 21, 2025  
**Reading Time:** 12 minutes

---

## 🎯 Overview

This guide walks you through submitting a trading strategy to the AlgoBots marketplace. From code upload to live publication, we'll cover every step.

---

## 📋 Prerequisites

Before submitting, ensure you have:

- ✅ **AlgoBots Account** - Creator account (free)
- ✅ **Trading Strategy** - Working code (Python or JavaScript)
- ✅ **Backtest Results** - At least 6 months of data
- ✅ **Strategy Description** - Clear explanation
- ✅ **Risk Disclosure** - Understand and disclose risks

---

## 🚀 Submission Process (5 Steps)

### **Step 1: Prepare Your Code**
### **Step 2: Upload to Platform**
### **Step 3: Automated Validation**
### **Step 4: Backtesting**
### **Step 5: Publish to Marketplace**

**Total Time:** 15-30 minutes (validation takes 5-10 minutes)

---

## 📝 Step 1: Prepare Your Code

### **Supported Languages:**
- Python 3.9+
- JavaScript (Node.js 18+)

### **Required Structure:**

**Python Example:**
```python
# strategy.py

class TradingStrategy:
    def __init__(self, config):
        """Initialize strategy with config"""
        self.config = config
        self.positions = {}
    
    def on_bar(self, bar):
        """Called on each new bar (candle)"""
        # Your trading logic here
        symbol = bar['symbol']
        close = bar['close']
        
        # Example: Simple momentum
        if close > bar['sma_20']:
            return {'action': 'buy', 'symbol': symbol, 'qty': 10}
        elif close < bar['sma_20']:
            return {'action': 'sell', 'symbol': symbol, 'qty': 10}
        
        return None
    
    def on_order_filled(self, order):
        """Called when order is filled"""
        print(f"Order filled: {order}")
    
    def get_metadata(self):
        """Return strategy metadata"""
        return {
            'name': 'Momentum Strategy',
            'description': 'Buys stocks above 20-day SMA',
            'category': 'Equities',
            'symbols': ['AAPL', 'TSLA', 'NVDA'],
            'timeframe': '1Day',
            'min_capital': 5000
        }
```

**JavaScript Example:**
```javascript
// strategy.js

class TradingStrategy {
  constructor(config) {
    this.config = config
    this.positions = {}
  }
  
  onBar(bar) {
    // Your trading logic
    const { symbol, close, sma_20 } = bar
    
    if (close > sma_20) {
      return { action: 'buy', symbol, qty: 10 }
    } else if (close < sma_20) {
      return { action: 'sell', symbol, qty: 10 }
    }
    
    return null
  }
  
  onOrderFilled(order) {
    console.log('Order filled:', order)
  }
  
  getMetadata() {
    return {
      name: 'Momentum Strategy',
      description: 'Buys stocks above 20-day SMA',
      category: 'Equities',
      symbols: ['AAPL', 'TSLA', 'NVDA'],
      timeframe: '1Day',
      minCapital: 5000
    }
  }
}

module.exports = TradingStrategy
```

### **Required Methods:**

| Method | Description | Required |
|--------|-------------|----------|
| `__init__` / `constructor` | Initialize strategy | ✅ Yes |
| `on_bar` / `onBar` | Process new price data | ✅ Yes |
| `on_order_filled` / `onOrderFilled` | Handle filled orders | ✅ Yes |
| `get_metadata` / `getMetadata` | Return strategy info | ✅ Yes |

### **Optional Methods:**

| Method | Description |
|--------|-------------|
| `on_trade` | Called on each trade |
| `on_error` | Handle errors |
| `on_market_open` | Market open event |
| `on_market_close` | Market close event |

---

## 📤 Step 2: Upload to Platform

### **Via Web Interface:**

1. Go to **Creator Console** → **Submit Strategy**
2. Click **"Upload Code"**
3. Select your `.py` or `.js` file
4. Fill out metadata form:
   - Strategy name
   - Description (500 chars max)
   - Category (Equities, Options, Futures, Crypto)
   - Symbols to trade
   - Minimum capital required
5. Click **"Submit for Validation"**

### **Via API:**

```python
import requests

API_KEY = 'your_api_key'
BASE_URL = 'https://nlarqskxvmgfxlkutxpy.supabase.co/functions/v1/make-server-69285e23'

# Read strategy code
with open('strategy.py', 'r') as f:
    code = f.read()

# Submit strategy
response = requests.post(
    f'{BASE_URL}/strategies/submit',
    headers={'Authorization': f'Bearer {API_KEY}'},
    json={
        'name': 'Momentum Strategy',
        'code': code,
        'language': 'python',
        'category': 'Equities',
        'description': 'Buys stocks above 20-day SMA'
    }
)

submission = response.json()
print(f"Submission ID: {submission['data']['id']}")
```

---

## ✅ Step 3: Automated Validation

### **What Gets Validated:**

#### **1. Security Scan**
- ❌ No dangerous imports (`os`, `subprocess`, `eval`)
- ❌ No network requests (except approved APIs)
- ❌ No file system access
- ❌ No infinite loops
- ✅ Safe libraries only

#### **2. Code Quality**
- ✅ Syntax is valid
- ✅ Required methods exist
- ✅ Returns correct data types
- ✅ No runtime errors

#### **3. License Check**
- ❌ No GPL dependencies (copyleft)
- ✅ MIT, Apache, BSD allowed
- ✅ Proprietary code allowed

#### **4. Performance**
- ✅ Executes in <5 seconds per bar
- ✅ Memory usage <500MB
- ✅ No memory leaks

### **Validation Results:**

**Pass:**
```json
{
  "status": "passed",
  "message": "Strategy validated successfully",
  "next_step": "backtesting"
}
```

**Fail:**
```json
{
  "status": "failed",
  "errors": [
    {
      "type": "security",
      "message": "Dangerous import detected: os",
      "line": 5
    }
  ]
}
```

### **Common Validation Errors:**

| Error | Cause | Fix |
|-------|-------|-----|
| "Dangerous import" | Using `os`, `subprocess` | Remove system calls |
| "Missing method" | No `on_bar` method | Add required method |
| "Syntax error" | Invalid Python/JS | Fix syntax |
| "GPL dependency" | Using GPL library | Use MIT/Apache library |
| "Timeout" | Code too slow | Optimize algorithm |

---

## 📊 Step 4: Backtesting

### **Automatic Backtest:**

Once validation passes, we automatically run a **2-year backtest** using historical data.

**Backtest Parameters:**
- **Period:** 2 years (730 days)
- **Initial Capital:** $10,000
- **Commission:** $0.01/share
- **Slippage:** 0.05%
- **Data:** Real historical prices

### **Metrics Calculated:**

| Metric | Description | Good Value |
|--------|-------------|------------|
| **Total Return** | % gain/loss | >10%/year |
| **Sharpe Ratio** | Risk-adjusted return | >1.0 |
| **Max Drawdown** | Largest peak-to-trough loss | <20% |
| **Win Rate** | % of profitable trades | >50% |
| **Profit Factor** | Gross profit / Gross loss | >1.5 |
| **Avg Trade** | Average P&L per trade | Positive |

### **Backtest Results:**

```json
{
  "status": "completed",
  "metrics": {
    "totalReturn": 24.5,
    "sharpeRatio": 1.8,
    "maxDrawdown": -12.3,
    "winRate": 62.5,
    "profitFactor": 2.1,
    "totalTrades": 156,
    "avgTrade": 15.67
  },
  "equity_curve": [...],
  "trades": [...]
}
```

### **Minimum Requirements:**

To publish, your strategy must meet:

- ✅ **Total Return:** >0% (profitable)
- ✅ **Sharpe Ratio:** >0.5
- ✅ **Max Drawdown:** <50%
- ✅ **Total Trades:** >10 (not too inactive)

**Note:** These are minimums. Higher quality strategies perform better in marketplace.

---

## 🚀 Step 5: Publish to Marketplace

### **Set Pricing:**

Choose your monthly subscription price:

| Price | Suggested For |
|-------|---------------|
| **Free** | Building reputation, testing |
| **$9-29** | Simple strategies, beginners |
| **$49-99** | Proven strategies, good metrics |
| **$149-299** | Advanced strategies, high Sharpe |
| **$499+** | Institutional-grade, exceptional performance |

**Revenue Split:** You keep **80%**, AlgoBots takes **20%**

**Example:** $49/month × 10 subscribers = $490/month → **You earn $392**

### **Set Subscriber Cap:**

Limit total subscribers to prevent overcrowding:

- **No Cap:** Unlimited subscribers
- **10-50:** Exclusive, high-touch
- **100-500:** Popular strategies
- **1000+:** Mass market

**Why cap?** Some strategies have capacity limits (e.g., small-cap stocks).

### **Write Description:**

**Good Description:**
```markdown
# Momentum Breakout Strategy

This strategy identifies stocks breaking out to new 52-week highs with 
strong volume confirmation.

## How It Works:
- Scans 500 stocks daily
- Buys breakouts above resistance
- Holds 5-10 days
- Stops at -5% loss

## Best For:
- Bull markets
- Trending stocks
- Active traders

## Performance:
- 2-year return: +24.5%
- Sharpe: 1.8
- Win rate: 62.5%
```

### **Add Disclaimers:**

**Required:**
```
⚠️ RISK DISCLAIMER:
Past performance does not guarantee future results. Trading involves 
risk of loss. Only trade with capital you can afford to lose.
```

### **Publish:**

1. Review all details
2. Accept creator terms
3. Click **"Publish to Marketplace"**
4. Strategy goes live immediately!

---

## 📈 After Publishing

### **Monitor Performance:**

Track your strategy in **Creator Console**:

- Live performance vs backtest
- Subscriber count
- Revenue earned
- User feedback

### **Update Strategy:**

You can update your strategy code:

1. Upload new version
2. Re-validation required
3. New backtest run
4. Subscribers notified of update

**Note:** Major changes may require re-subscription approval.

### **Respond to Feedback:**

- Answer user questions
- Address issues quickly
- Improve based on feedback

### **Promote Your Strategy:**

- Share on social media
- Write blog posts
- Create video tutorials
- Engage with community

---

## 🎯 Best Practices

### **1. Start Simple**

Don't over-optimize. Simple strategies often outperform complex ones.

### **2. Test Thoroughly**

Beyond automated backtest, test in different market conditions.

### **3. Be Transparent**

Clearly explain:
- How strategy works
- What markets it trades
- Risk level
- Expected drawdowns

### **4. Set Realistic Expectations**

Don't promise unrealistic returns. Honesty builds trust.

### **5. Provide Support**

Answer user questions promptly. Good support = more subscribers.

### **6. Keep Improving**

Monitor performance. Update strategy when needed.

---

## ⚠️ Common Mistakes

### **1. Over-Optimization**

**Problem:** Strategy works perfectly on backtest, fails live.  
**Solution:** Use out-of-sample testing. Don't curve-fit.

### **2. Ignoring Commissions**

**Problem:** Strategy profitable without commissions, loses with them.  
**Solution:** Include realistic commissions in backtest.

### **3. Too Many Trades**

**Problem:** High frequency = high commissions.  
**Solution:** Filter for high-quality setups only.

### **4. No Risk Management**

**Problem:** One bad trade wipes out gains.  
**Solution:** Always use stop-losses and position sizing.

### **5. Poor Documentation**

**Problem:** Users don't understand strategy.  
**Solution:** Write clear, detailed descriptions.

---

## 📚 Example Strategies

### **Momentum Strategy**
- **Type:** Equities
- **Timeframe:** Daily
- **Logic:** Buy stocks above 20-day SMA
- **Sharpe:** 1.8
- **Price:** $49/month

### **Mean Reversion**
- **Type:** Options
- **Timeframe:** Intraday
- **Logic:** Sell premium on high IV
- **Sharpe:** 2.1
- **Price:** $149/month

### **Trend Following**
- **Type:** Futures
- **Timeframe:** Weekly
- **Logic:** Follow 50/200 MA crossovers
- **Sharpe:** 1.5
- **Price:** $99/month

---

## 🔧 Troubleshooting

### **Validation Fails**

**Check:**
- No dangerous imports
- All required methods present
- Syntax is valid
- No GPL dependencies

### **Backtest Fails**

**Check:**
- Strategy doesn't crash on historical data
- Returns valid signals
- Handles edge cases (no data, market closed)

### **Can't Publish**

**Check:**
- Backtest meets minimum requirements
- All fields filled out
- Terms accepted
- Account verified

---

## 📖 Next Steps

- [Best Practices](/docs/creator-guide/best-practices) - Tips from top creators
- [Pricing Strategies](/docs/creator-guide/pricing-strategies) - How to price
- [Royalties & Payouts](/docs/creator-guide/royalties-payouts) - Getting paid
- [Validation Process](/docs/creator-guide/validation-process) - Deep dive

---

## 🆘 Need Help?

- [Creator FAQ](/docs/troubleshooting/faq#creators) - Common questions
- [Code Examples](https://github.com/algobots/examples) - Sample strategies
- [Contact Support](/docs/troubleshooting/contact-support) - Get help

---

**Ready to submit your first strategy? Let's build the future of trading! 🚀**
