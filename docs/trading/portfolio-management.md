# Portfolio Management Guide

**Last Updated:** October 21, 2025  
**Reading Time:** 12 minutes

---

## 🎯 Overview

Learn how to manage multiple strategies, diversify risk, and optimize your trading portfolio for maximum risk-adjusted returns.

---

## 📊 Portfolio Basics

### **What is a Trading Portfolio?**

A collection of strategies and positions working together to achieve your goals.

**Components:**
- Multiple trading strategies
- Different asset classes
- Various timeframes
- Diversified risk

**Goal:** Maximize returns while managing risk

---

## 🎯 Portfolio Construction

### **Step 1: Define Your Goals**

**Questions to answer:**
- Target annual return? (e.g., 15%)
- Maximum acceptable drawdown? (e.g., 20%)
- Time commitment? (full-time, part-time)
- Capital available? (e.g., $25,000)

**Example goals:**
```
Conservative: 10-15% return, <10% drawdown
Moderate: 15-25% return, <15% drawdown
Aggressive: 25%+ return, <25% drawdown
```

---

### **Step 2: Asset Allocation**

**Diversify across asset classes:**

**Conservative portfolio:**
```
50% Equities (stocks)
30% Options (income strategies)
20% Cash
```

**Moderate portfolio:**
```
60% Equities
25% Options
10% Futures
5% Crypto
```

**Aggressive portfolio:**
```
40% Equities
30% Options
20% Futures
10% Crypto
```

---

### **Step 3: Strategy Selection**

**Diversify by strategy type:**

**Example portfolio:**
```
Strategy A: Momentum stocks (30%)
Strategy B: Mean reversion stocks (20%)
Strategy C: Covered calls (25%)
Strategy D: Futures trend following (15%)
Strategy E: Crypto trading (10%)
```

**Key principle:** Low correlation between strategies

---

## 📈 Position Sizing

### **Fixed Percentage Method**

**Allocate fixed % to each strategy:**

```python
portfolio_value = 25000
strategy_allocation = {
    'momentum': 0.30,      # 30% = $7,500
    'mean_reversion': 0.20, # 20% = $5,000
    'covered_calls': 0.25,  # 25% = $6,250
    'futures': 0.15,        # 15% = $3,750
    'crypto': 0.10          # 10% = $2,500
}
```

---

### **Risk Parity Method**

**Allocate based on risk, not capital:**

```python
# Each strategy gets same risk allocation
target_risk_per_strategy = 0.05  # 5% portfolio risk

# Adjust position size based on strategy volatility
if strategy_volatility == 0.20:  # 20% vol
    allocation = target_risk / strategy_volatility
    # = 0.05 / 0.20 = 25% of portfolio
```

---

### **Kelly Criterion**

**Optimal position sizing based on edge:**

```python
kelly_percent = (win_rate * avg_win - (1 - win_rate) * avg_loss) / avg_win

# Example:
# Win rate: 60%
# Avg win: $100
# Avg loss: $50
kelly = (0.60 * 100 - 0.40 * 50) / 100
      = (60 - 20) / 100
      = 0.40 (40% of portfolio)

# Use half-Kelly for safety: 20%
```

---

## 🎯 Diversification

### **Why Diversify?**

**Benefits:**
- Reduces overall risk
- Smooths returns
- Protects against strategy failure
- Better risk-adjusted returns

**Example:**
```
Strategy A alone: 25% return, 30% drawdown
Strategy B alone: 20% return, 25% drawdown
A + B together: 22% return, 18% drawdown
```

---

### **Types of Diversification**

**1. Asset Class:**
- Stocks, options, futures, crypto
- Different market exposures
- Different risk profiles

**2. Strategy Type:**
- Momentum, mean reversion, breakout
- Different market conditions
- Low correlation

**3. Timeframe:**
- Day trading, swing trading, position trading
- Different holding periods
- Reduced timing risk

**4. Market:**
- US, international, emerging markets
- Geographic diversification
- Currency exposure

---

### **Correlation Analysis**

**Measure correlation between strategies:**

```python
import pandas as pd

# Calculate correlation
correlation = returns_df.corr()

# Good diversification:
# Correlation < 0.3: Excellent
# Correlation 0.3-0.7: Good
# Correlation > 0.7: Poor (too similar)
```

**Example:**
```
           Momentum  MeanRev  Options
Momentum      1.00     0.25     0.15
MeanRev       0.25     1.00     0.30
Options       0.15     0.30     1.00

Low correlation = Good diversification!
```

---

## 📊 Portfolio Monitoring

### **Daily Checks**

**Monitor:**
- Total portfolio value
- Daily P&L
- Individual strategy performance
- Open positions
- Risk exposure

**Dashboard metrics:**
```
Total Value: $27,500 (+10%)
Today's P&L: +$250 (+0.9%)
Open Positions: 12
Total Risk: 15% of portfolio
```

---

### **Weekly Review**

**Analyze:**
- Weekly performance
- Strategy attribution
- Risk metrics
- Rebalancing needs

**Questions:**
- Which strategies performed best/worst?
- Is portfolio allocation still correct?
- Any strategies need adjustment?
- Risk levels appropriate?

---

### **Monthly Review**

**Deep dive:**
- Monthly returns
- Sharpe ratio
- Max drawdown
- Win rate
- Strategy comparison

**Actions:**
- Rebalance if needed
- Adjust allocations
- Add/remove strategies
- Update risk limits

---

## ⚖️ Rebalancing

### **When to Rebalance**

**Triggers:**
1. Allocation drift >5%
2. Monthly schedule
3. Major market change
4. Strategy underperformance

**Example:**
```
Target: 30% momentum, 20% mean reversion
Current: 35% momentum, 15% mean reversion

Action: Sell 5% momentum, buy 5% mean reversion
```

---

### **Rebalancing Methods**

**1. Calendar Rebalancing:**
- Monthly or quarterly
- Simple and systematic
- May miss opportunities

**2. Threshold Rebalancing:**
- When allocation drifts >5%
- More responsive
- Reduces trading costs

**3. Hybrid:**
- Check monthly
- Rebalance if drift >5%
- Best of both

---

## 📉 Risk Management

### **Portfolio-Level Stops**

**Maximum drawdown:**
```python
if portfolio_drawdown > 0.20:  # -20%
    # Reduce all positions by 50%
    # Or pause trading
    # Reassess strategy
```

**Daily loss limit:**
```python
if daily_loss > 0.02:  # -2%
    # Stop trading for the day
    # Prevent emotional decisions
```

---

### **Concentration Limits**

**Per strategy:**
- Max 30% in single strategy
- Prevents over-concentration

**Per position:**
- Max 10% in single position
- Diversification within strategy

**Per sector:**
- Max 25% in single sector
- Reduces sector risk

---

### **Leverage Management**

**Conservative:**
- 1:1 (no leverage)
- Cash account
- Sleep well

**Moderate:**
- 2:1 leverage max
- Margin account
- Careful monitoring

**Aggressive:**
- 3-4:1 leverage
- Professional only
- High risk

**Recommendation:** Start with no leverage

---

## 📊 Performance Attribution

### **Analyze What's Working**

**Strategy contribution:**
```
Strategy A: +$1,500 (60% of profit)
Strategy B: +$800 (32% of profit)
Strategy C: +$200 (8% of profit)
Total: +$2,500

Insight: Strategy A is carrying portfolio
```

**Asset class contribution:**
```
Equities: +$1,200 (48%)
Options: +$900 (36%)
Futures: +$400 (16%)
```

---

### **Risk-Adjusted Performance**

**Sharpe ratio by strategy:**
```
Strategy A: Sharpe 1.8 (good)
Strategy B: Sharpe 0.9 (okay)
Strategy C: Sharpe 2.2 (excellent)

Action: Increase allocation to Strategy C
```

---

## 🎯 Portfolio Optimization

### **Efficient Frontier**

**Find optimal risk/return balance:**

```python
# For each allocation:
# - Calculate expected return
# - Calculate expected risk
# - Plot on graph
# - Find best risk-adjusted return
```

**Goal:** Maximum return for given risk level

---

### **Modern Portfolio Theory**

**Key concepts:**
- Diversification reduces risk
- Correlation matters
- Optimize allocation
- Risk-adjusted returns

**Tools:**
- Mean-variance optimization
- Monte Carlo simulation
- Backtesting

---

## 💡 Best Practices

### **Do's:**

✅ **Diversify across strategies**
- At least 3-5 different strategies
- Low correlation between them

✅ **Set clear allocation targets**
- Define % for each strategy
- Rebalance regularly

✅ **Monitor regularly**
- Daily: Quick check
- Weekly: Detailed review
- Monthly: Deep analysis

✅ **Use risk limits**
- Portfolio max drawdown
- Daily loss limits
- Position size limits

✅ **Keep records**
- Track all trades
- Document decisions
- Learn from mistakes

---

### **Don'ts:**

❌ **Over-concentrate**
- Don't put >30% in one strategy
- Don't ignore correlation

❌ **Over-trade**
- Don't rebalance too frequently
- Transaction costs add up

❌ **Ignore risk**
- Don't skip stop losses
- Don't over-leverage

❌ **Chase performance**
- Don't abandon strategy after bad week
- Give strategies time to work

---

## 📈 Example Portfolios

### **Conservative Portfolio ($25,000)**

```
Allocation:
- 40% Dividend stocks ($10,000)
- 30% Covered calls ($7,500)
- 20% Mean reversion ($5,000)
- 10% Cash ($2,500)

Target: 12% annual return
Max DD: <10%
Sharpe: >1.5
```

---

### **Moderate Portfolio ($50,000)**

```
Allocation:
- 30% Momentum stocks ($15,000)
- 25% Options strategies ($12,500)
- 20% Mean reversion ($10,000)
- 15% Futures ($7,500)
- 10% Crypto ($5,000)

Target: 20% annual return
Max DD: <15%
Sharpe: >1.3
```

---

### **Aggressive Portfolio ($100,000)**

```
Allocation:
- 25% High-freq momentum ($25,000)
- 25% Options (aggressive) ($25,000)
- 25% Futures ($25,000)
- 15% Crypto ($15,000)
- 10% Leveraged strategies ($10,000)

Target: 30%+ annual return
Max DD: <25%
Sharpe: >1.0
```

---

## 📚 Related Guides

- [Risk Management](/docs/trading/risk-management)
- [Live Trading](/docs/trading/live-trading)
- [Understanding Metrics](/docs/marketplace/understanding-metrics)

---

**Build a robust portfolio, achieve consistent returns! 📊**
