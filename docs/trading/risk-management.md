# Risk Management Guide

**Last Updated:** October 21, 2025  
**Reading Time:** 10 minutes

---

## 🎯 Overview

**Risk management is the difference between long-term success and blowing up your account.**

This guide covers essential risk management principles for algorithmic trading.

---

## 💰 Position Sizing

### **The 1-2% Rule**

**Never risk more than 1-2% of your capital on a single trade.**

**Example:**
- Account: $10,000
- Max risk per trade: $200 (2%)
- If stop loss is $2/share, buy max 100 shares

**Why it works:**
- Survive losing streaks
- Preserve capital
- Reduce emotional stress
- Allow for recovery

---

### **Position Sizing Methods**

**1. Fixed Dollar Amount**
```
Position size = $1,000 per trade
```
**Pros:** Simple, predictable  
**Cons:** Doesn't scale with account

**2. Fixed Percentage**
```
Position size = Account × 5%
Example: $10,000 × 5% = $500 per trade
```
**Pros:** Scales with account  
**Cons:** Can be too aggressive

**3. Risk-Based Sizing**
```
Position size = (Account × Risk%) / Stop Loss Distance
Example: ($10,000 × 2%) / $2 = 100 shares
```
**Pros:** Optimal risk management  
**Cons:** More complex

**4. Kelly Criterion**
```
Kelly % = (Win Rate × Avg Win - (1 - Win Rate) × Avg Loss) / Avg Win
```
**Pros:** Mathematically optimal  
**Cons:** Can be too aggressive, requires accurate stats

**Recommendation:** Start with risk-based sizing (2% max risk)

---

## 🛑 Stop Losses

### **Why Use Stop Losses?**

**Protect capital:**
- Limit losses on bad trades
- Prevent catastrophic losses
- Remove emotion from exits
- Enforce discipline

**Types of stops:**

**1. Fixed Dollar Stop**
```
Exit if loss reaches $500
```

**2. Percentage Stop**
```
Exit if down 5% from entry
```

**3. ATR-Based Stop**
```
Stop = Entry - (2 × ATR)
```

**4. Support/Resistance Stop**
```
Stop just below support level
```

**5. Time-Based Stop**
```
Exit after 5 days regardless of P&L
```

---

### **Stop Loss Best Practices**

**Do:**
- ✅ Set stop before entering trade
- ✅ Use wider stops in volatile markets
- ✅ Trail stops as trade moves in your favor
- ✅ Honor your stops (no moving them!)

**Don't:**
- ❌ Set stops too tight (get stopped out frequently)
- ❌ Move stops further away when hit
- ❌ Remove stops "just this once"
- ❌ Use mental stops (use actual orders)

---

## 📊 Portfolio-Level Risk

### **Maximum Drawdown**

**Set a maximum portfolio drawdown:**

**Conservative:** 10% max drawdown  
**Moderate:** 15-20% max drawdown  
**Aggressive:** 25-30% max drawdown

**When hit:**
1. Stop all trading
2. Review what went wrong
3. Adjust strategy or parameters
4. Resume with smaller size
5. Rebuild confidence

---

### **Correlation Risk**

**Don't trade highly correlated strategies:**

**Bad:**
- 3 momentum strategies on tech stocks
- All long-only during bear market
- All short-term mean reversion

**Good:**
- Mix of momentum + mean reversion
- Different asset classes (stocks, options, futures)
- Different timeframes (day, swing, position)

**Measure correlation:**
- <0.3: Low correlation (good diversification)
- 0.3-0.7: Moderate correlation
- >0.7: High correlation (poor diversification)

---

### **Concentration Risk**

**Limits to set:**

**Per Position:**
- Max 10% of portfolio in single position
- Max 5% for high-risk trades

**Per Sector:**
- Max 25% in single sector
- Diversify across 4+ sectors

**Per Strategy:**
- Max 30% allocated to one strategy
- Run 3-5 different strategies

**Per Asset Class:**
- Max 50% in stocks
- Include options, futures, or crypto

---

## 📉 Drawdown Management

### **Understanding Drawdowns**

**Drawdown = Peak to trough decline**

**Example:**
- Peak: $12,000
- Trough: $10,000
- Drawdown: -16.7%

**Recovery needed:**
- To recover from -10% loss, need +11.1% gain
- To recover from -20% loss, need +25% gain
- To recover from -50% loss, need +100% gain

**Lesson:** Protect capital! Losses compound.

---

### **Drawdown Response Plan**

**At -5% drawdown:**
- Review recent trades
- Check if strategy still valid
- Reduce position size by 25%

**At -10% drawdown:**
- Pause new trades
- Analyze what went wrong
- Reduce position size by 50%

**At -15% drawdown:**
- Stop all trading
- Full strategy review
- Paper trade before resuming

**At -20% drawdown:**
- Stop everything
- Seek professional help
- Consider different approach

---

## 💸 Leverage & Margin

### **Understanding Leverage**

**Leverage = Borrowed money to trade**

**Example:**
- Account: $10,000
- 2:1 leverage: Can trade $20,000
- 4:1 leverage: Can trade $40,000

**Amplifies gains AND losses:**
- 10% move with 2:1 leverage = 20% account impact
- 10% move with 4:1 leverage = 40% account impact

---

### **Leverage Guidelines**

**Conservative:**
- 1:1 (no leverage)
- Cash account only
- Sleep well at night

**Moderate:**
- 2:1 leverage max
- Margin account
- Careful monitoring

**Aggressive:**
- 3-4:1 leverage
- Professional traders only
- High risk of margin calls

**Recommendation:** Start with no leverage (1:1)

---

### **Margin Call Prevention**

**Margin call = Broker forces you to add cash or close positions**

**Prevent margin calls:**
1. Use less than 50% of buying power
2. Keep cash buffer (20%+)
3. Set alerts at 70% margin usage
4. Close positions before forced liquidation
5. Don't max out leverage

---

## 🎲 Volatility Management

### **Adjust for Volatility**

**High volatility (VIX >25):**
- Reduce position sizes by 30-50%
- Widen stop losses
- Take profits faster
- Trade less frequently

**Low volatility (VIX <15):**
- Normal position sizes
- Tighter stops acceptable
- Hold longer
- More opportunities

---

### **ATR-Based Sizing**

**ATR = Average True Range (volatility measure)**

**Position sizing:**
```
Position size = (Risk Amount) / (ATR × Multiplier)

Example:
Risk: $200
ATR: $2
Multiplier: 2
Position: $200 / ($2 × 2) = 50 shares
```

**Benefits:**
- Automatically adjusts for volatility
- Consistent risk across different stocks
- Professional approach

---

## 📅 Time-Based Risk

### **Holding Period Risk**

**Longer holding = More risk:**
- Overnight risk (news, gaps)
- Weekend risk (48+ hours)
- Earnings risk (volatility spike)
- Macro risk (Fed, geopolitics)

**Mitigation:**
- Close before earnings
- Reduce size for overnight holds
- Avoid holding over long weekends
- Use options for defined risk

---

### **Overtrading Risk**

**Signs of overtrading:**
- >10 trades per day
- Trading out of boredom
- Revenge trading after losses
- Ignoring strategy rules

**Solutions:**
- Set max trades per day
- Take breaks after losses
- Stick to strategy signals
- Use automation (remove emotion)

---

## 🧠 Psychological Risk

### **Emotional Control**

**Fear responses:**
- Closing winners too early
- Avoiding trades after losses
- Paralysis during drawdowns

**Greed responses:**
- Holding losers too long
- Oversizing positions
- Ignoring stop losses

**Solutions:**
- Automate trading (remove emotion)
- Follow written plan
- Take breaks when stressed
- Keep trading journal

---

### **Tilt Prevention**

**Tilt = Emotional, irrational trading**

**Triggers:**
- Large loss
- String of losses
- Missing big winner
- Personal stress

**Prevention:**
- Set daily loss limits
- Stop after 3 losses in a row
- Take days off
- Don't trade when stressed

---

## 📊 Risk Metrics

### **Key Metrics to Track**

**Sharpe Ratio:**
```
Sharpe = (Return - Risk-Free Rate) / Volatility
```
**Good:** >1.0  
**Excellent:** >2.0

**Sortino Ratio:**
```
Sortino = (Return - Risk-Free Rate) / Downside Deviation
```
**Better than Sharpe** (only penalizes downside volatility)

**Max Drawdown:**
```
Max DD = (Peak - Trough) / Peak
```
**Acceptable:** <20%  
**Good:** <15%  
**Excellent:** <10%

**Win Rate:**
```
Win Rate = Winning Trades / Total Trades
```
**Note:** High win rate doesn't guarantee profitability!

**Profit Factor:**
```
Profit Factor = Gross Profit / Gross Loss
```
**Breakeven:** 1.0  
**Good:** >1.5  
**Excellent:** >2.0

---

## ✅ Risk Management Checklist

**Before every trade:**
- [ ] Position size calculated (max 2% risk)
- [ ] Stop loss set
- [ ] Risk/reward ratio >2:1
- [ ] Correlation check passed
- [ ] Concentration limits OK
- [ ] Volatility considered
- [ ] Emotional state good

**Daily:**
- [ ] Review open positions
- [ ] Check portfolio drawdown
- [ ] Monitor margin usage
- [ ] Review alerts

**Weekly:**
- [ ] Calculate performance metrics
- [ ] Review risk limits
- [ ] Adjust if needed
- [ ] Update trading journal

---

## 🎯 Risk Management Rules

### **The 10 Commandments**

1. **Never risk more than 2% per trade**
2. **Always use stop losses**
3. **Diversify across strategies**
4. **Keep leverage low (2:1 max)**
5. **Set maximum drawdown limit**
6. **Don't overtrade**
7. **Adjust for volatility**
8. **Take profits systematically**
9. **Keep emotions in check**
10. **Have an exit plan**

---

## 📚 Further Reading

- [Live Trading Guide](/docs/trading/live-trading)
- [Paper Trading Guide](/docs/trading/paper-trading)
- [Portfolio Management](/docs/trading/portfolio-management)

---

**Risk management isn't sexy, but it's what separates professionals from gamblers. 🛡️**

**Remember: Protect your capital first, profits second.**
