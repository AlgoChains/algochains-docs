# Order Types Guide

**Last Updated:** October 21, 2025  
**Reading Time:** 10 minutes

---

## 🎯 Overview

Understanding order types is crucial for executing trades effectively. This guide covers all order types available on AlgoBots.

---

## 📊 Basic Order Types

### **Market Order**

**What it is:** Buy or sell immediately at current market price

**How it works:**
```
You: "Buy 100 shares of AAPL at market"
Broker: Executes at best available price (e.g., $150.25)
```

**Pros:**
- ✅ Guaranteed execution
- ✅ Immediate fill
- ✅ Simple to use

**Cons:**
- ❌ Price uncertainty
- ❌ Possible slippage
- ❌ Bad fills in volatile markets

**Best for:**
- Liquid stocks
- Small orders
- When speed matters

**Example:**
```python
order = {
    'action': 'buy',
    'symbol': 'AAPL',
    'quantity': 100,
    'order_type': 'market'
}
```

---

### **Limit Order**

**What it is:** Buy/sell only at specified price or better

**How it works:**
```
You: "Buy 100 AAPL at $150.00 limit"
Broker: Only executes if price ≤ $150.00
```

**Pros:**
- ✅ Price control
- ✅ No slippage
- ✅ Better fills possible

**Cons:**
- ❌ May not execute
- ❌ Partial fills possible
- ❌ Requires monitoring

**Best for:**
- Illiquid stocks
- Large orders
- Price-sensitive trades

**Example:**
```python
order = {
    'action': 'buy',
    'symbol': 'AAPL',
    'quantity': 100,
    'order_type': 'limit',
    'limit_price': 150.00
}
```

---

### **Stop Order (Stop-Loss)**

**What it is:** Becomes market order when price hits trigger

**How it works:**
```
You: "Sell 100 AAPL if price drops to $145"
Price hits $145: Becomes market order, sells immediately
```

**Pros:**
- ✅ Automatic risk management
- ✅ Protects profits
- ✅ Limits losses

**Cons:**
- ❌ Guaranteed trigger, not price
- ❌ Possible slippage
- ❌ Can be triggered by temporary dips

**Best for:**
- Risk management
- Protecting profits
- Automatic exits

**Example:**
```python
order = {
    'action': 'sell',
    'symbol': 'AAPL',
    'quantity': 100,
    'order_type': 'stop',
    'stop_price': 145.00
}
```

---

### **Stop-Limit Order**

**What it is:** Becomes limit order when price hits trigger

**How it works:**
```
You: "Sell 100 AAPL, stop at $145, limit $144.50"
Price hits $145: Becomes limit order at $144.50
Only sells if price ≥ $144.50
```

**Pros:**
- ✅ Price control
- ✅ Prevents bad fills
- ✅ Combines stop + limit benefits

**Cons:**
- ❌ May not execute
- ❌ More complex
- ❌ Requires careful setting

**Best for:**
- Volatile stocks
- Large positions
- Price-conscious exits

**Example:**
```python
order = {
    'action': 'sell',
    'symbol': 'AAPL',
    'quantity': 100,
    'order_type': 'stop_limit',
    'stop_price': 145.00,
    'limit_price': 144.50
}
```

---

## 🎯 Advanced Order Types

### **Trailing Stop**

**What it is:** Stop that moves with price

**How it works:**
```
Buy AAPL at $150
Set trailing stop: $5 below price

Price rises to $160: Stop moves to $155
Price rises to $170: Stop moves to $165
Price drops to $165: Sells at market
```

**Pros:**
- ✅ Locks in profits automatically
- ✅ Lets winners run
- ✅ Dynamic protection

**Cons:**
- ❌ Can be stopped out prematurely
- ❌ Volatile stocks trigger easily
- ❌ Slippage on execution

**Best for:**
- Trending stocks
- Momentum trades
- Hands-off management

**Example:**
```python
order = {
    'action': 'sell',
    'symbol': 'AAPL',
    'quantity': 100,
    'order_type': 'trailing_stop',
    'trail_amount': 5.00  # $5 trail
}
```

---

### **Trailing Stop Percent**

**What it is:** Trailing stop based on percentage

**How it works:**
```
Buy AAPL at $150
Set trailing stop: 5%

Price rises to $160: Stop at $152 (5% below)
Price rises to $170: Stop at $161.50 (5% below)
```

**Best for:**
- Percentage-based risk management
- Different price stocks
- Consistent risk across portfolio

**Example:**
```python
order = {
    'action': 'sell',
    'symbol': 'AAPL',
    'quantity': 100,
    'order_type': 'trailing_stop_percent',
    'trail_percent': 5.0  # 5% trail
}
```

---

### **Bracket Order**

**What it is:** Entry + profit target + stop loss in one

**How it works:**
```
Buy 100 AAPL at $150 (entry)
Sell at $160 (profit target)
Sell at $145 (stop loss)

If one executes, the other cancels
```

**Pros:**
- ✅ Complete trade plan
- ✅ Automatic risk management
- ✅ Set and forget

**Cons:**
- ❌ More complex
- ❌ Both sides can trigger
- ❌ Requires planning

**Best for:**
- Defined risk/reward trades
- Swing trading
- Automated strategies

**Example:**
```python
order = {
    'action': 'buy',
    'symbol': 'AAPL',
    'quantity': 100,
    'order_type': 'bracket',
    'entry_price': 150.00,
    'take_profit': 160.00,
    'stop_loss': 145.00
}
```

---

### **OCO (One-Cancels-Other)**

**What it is:** Two orders, if one fills, other cancels

**How it works:**
```
Order A: Buy AAPL at $145 (breakout)
Order B: Buy AAPL at $155 (pullback)

Whichever fills first, other cancels
```

**Best for:**
- Multiple entry scenarios
- Breakout or pullback trades
- Flexible entries

---

### **Fill-or-Kill (FOK)**

**What it is:** Execute entire order immediately or cancel

**How it works:**
```
Buy 10,000 shares AAPL, FOK
Either fills all 10,000 immediately or cancels
No partial fills
```

**Best for:**
- Large orders
- Need full execution
- Avoiding partial fills

---

### **Immediate-or-Cancel (IOC)**

**What it is:** Execute what you can immediately, cancel rest

**How it works:**
```
Buy 10,000 shares AAPL, IOC
Fills 7,000 immediately
Cancels remaining 3,000
```

**Best for:**
- Large orders
- Accept partial fills
- Immediate execution needed

---

## ⏰ Time-in-Force Options

### **Day Order**

**Duration:** Good until market close

**Cancels:** End of trading day if not filled

**Best for:** Most trades

---

### **Good-Till-Canceled (GTC)**

**Duration:** Good until filled or manually canceled

**Cancels:** After 90 days (typically)

**Best for:** 
- Limit orders far from market
- Long-term targets
- Patient entries

---

### **Immediate-or-Cancel (IOC)**

**Duration:** Execute immediately or cancel

**Best for:** Large orders, partial fills OK

---

### **Fill-or-Kill (FOK)**

**Duration:** Execute completely immediately or cancel

**Best for:** Large orders, no partial fills

---

## 🎯 Order Type Selection Guide

### **When to Use Market Orders:**

✅ **Use when:**
- Liquid stocks (tight spreads)
- Small orders (<100 shares)
- Need immediate execution
- Exiting losing position quickly

❌ **Avoid when:**
- Illiquid stocks
- Large orders
- Volatile markets
- After-hours trading

---

### **When to Use Limit Orders:**

✅ **Use when:**
- Illiquid stocks
- Large orders
- Price matters
- Patient entry/exit

❌ **Avoid when:**
- Need guaranteed execution
- Fast-moving markets
- Urgent exits

---

### **When to Use Stop Orders:**

✅ **Use when:**
- Protecting profits
- Limiting losses
- Automatic risk management
- Can't monitor constantly

❌ **Avoid when:**
- Volatile stocks (whipsaws)
- Tight stops needed
- Illiquid stocks

---

## 💡 Best Practices

### **Entry Orders:**

**Conservative:**
```python
# Limit order for better price
order = {
    'order_type': 'limit',
    'limit_price': current_price * 0.99  # 1% below
}
```

**Aggressive:**
```python
# Market order for immediate entry
order = {
    'order_type': 'market'
}
```

---

### **Exit Orders:**

**Profit Target:**
```python
# Limit order at target price
order = {
    'order_type': 'limit',
    'limit_price': entry_price * 1.10  # 10% profit
}
```

**Stop Loss:**
```python
# Stop order for protection
order = {
    'order_type': 'stop',
    'stop_price': entry_price * 0.95  # 5% stop
}
```

**Trailing Stop:**
```python
# Trail profits
order = {
    'order_type': 'trailing_stop_percent',
    'trail_percent': 5.0
}
```

---

## ⚠️ Common Mistakes

### **1. Using Market Orders in Illiquid Stocks**

**Mistake:** Market order in low-volume stock  
**Result:** Terrible fill price  
**Fix:** Use limit orders

---

### **2. Setting Stops Too Tight**

**Mistake:** 1% stop loss  
**Result:** Stopped out by normal volatility  
**Fix:** Use ATR-based stops (2-3× ATR)

---

### **3. Not Using Stop Losses**

**Mistake:** No stop loss  
**Result:** Large losses  
**Fix:** Always use stops

---

### **4. Chasing with Market Orders**

**Mistake:** FOMO market orders  
**Result:** Buy at top, bad fills  
**Fix:** Use limit orders, be patient

---

## 📊 Order Type Comparison

| Type | Execution | Price Control | Use Case |
|------|-----------|---------------|----------|
| Market | Guaranteed | None | Quick entry/exit |
| Limit | Not guaranteed | Full | Price-sensitive |
| Stop | Guaranteed trigger | None | Risk management |
| Stop-Limit | Not guaranteed | Full | Controlled exits |
| Trailing Stop | Guaranteed trigger | None | Lock profits |

---

## 🎯 Strategy-Specific Recommendations

### **Day Trading:**
- Market orders for entries
- Limit orders for exits
- Tight stops (1-2%)

### **Swing Trading:**
- Limit orders for entries
- Bracket orders for exits
- Wider stops (5-10%)

### **Position Trading:**
- Limit orders for entries
- Trailing stops for exits
- Very wide stops (15-20%)

---

## 📚 Related Guides

- [Live Trading](/docs/trading/live-trading)
- [Risk Management](/docs/trading/risk-management)
- [Paper Trading](/docs/trading/paper-trading)

---

**Master order types, master your entries and exits! 🎯**
