# Paper Trading Guide

**Last Updated:** October 21, 2025  
**Reading Time:** 8 minutes

---

## 🎮 What is Paper Trading?

**Paper trading** is risk-free strategy testing using **virtual money** and **real market data**. It's like a flight simulator for trading—you get the full experience without any financial risk.

### **Key Features:**
- 💰 **$10,000 Virtual Capital** - Start with fake money
- 📊 **Real Market Data** - Live prices from Alpaca
- ⚡ **Real-Time Execution** - Actual order fills
- 📈 **Real Performance Metrics** - P&L, win rate, Sharpe ratio
- 🔄 **Unlimited Resets** - Start over anytime

---

## 🎯 Why Paper Trade?

### **Test Before You Invest**
See how a strategy performs in **current market conditions** before risking real money.

### **Learn Without Risk**
Understand how the strategy works, what signals it generates, and how it reacts to market moves.

### **Validate Performance**
Backtests show historical performance. Paper trading shows **live performance**.

### **Build Confidence**
Get comfortable with the strategy's behavior before deploying capital.

---

## 🚀 How to Start Paper Trading

### **Step 1: Find a Strategy**
Browse the marketplace and find a strategy you're interested in.

### **Step 2: Subscribe (Required)**
You must have an **active subscription** to paper trade a strategy.

**Why?** Paper trading uses the actual strategy code and real-time execution.

### **Step 3: Click "Start Paper Trading"**
On the strategy details page, click the **"Start Paper Trading"** button.

### **Step 4: Monitor Performance**
Watch your virtual portfolio update in real-time every 5 seconds.

### **Step 5: Stop When Ready**
Click **"Stop Paper Trading"** to end the session and see final metrics.

---

## 📊 Understanding the Interface

### **Portfolio Value**
Your total account value (cash + positions).

**Example:** Started with $10,000, now at $10,250 = +$250 profit

### **Total P&L (Profit & Loss)**
How much you've made or lost.

**Displayed as:**
- Dollar amount: +$250
- Percentage: +2.5%

**Green** = Profit | **Red** = Loss

### **Win Rate**
Percentage of profitable trades.

**Example:** 10 trades, 6 winners = 60% win rate

**Good win rate:** 50%+ (depends on strategy type)

### **Total Trades**
Number of trades executed so far.

**Note:** Some strategies trade frequently (scalping), others rarely (swing trading).

### **Current Positions**
Stocks/options you currently hold.

**Shows:**
- Symbol (e.g., AAPL)
- Quantity (e.g., 10 shares)
- Average price (e.g., $150.25)
- Current price (e.g., $152.50)
- Unrealized P&L (e.g., +$22.50)

### **Recent Trades**
Last 10 trades executed.

**Shows:**
- BUY or SELL
- Symbol
- Quantity @ Price
- P&L (if closed)
- Timestamp

---

## 🎮 Paper Trading Flow

### **Session Start**
```
1. You click "Start Paper Trading"
2. Backend validates your subscription ✅
3. Backend creates Alpaca Paper account
4. Strategy starts analyzing market
5. Strategy places orders via Alpaca
6. Frontend polls status every 5 seconds
7. UI updates with real data
```

### **During Session**
```
- Strategy runs continuously
- Orders execute at market prices
- Positions update in real-time
- P&L calculated automatically
- You can stop anytime
```

### **Session End**
```
1. You click "Stop Paper Trading"
2. All positions closed (optional)
3. Final metrics calculated
4. Session saved to history
5. You can start a new session
```

---

## 📈 What to Look For

### **Consistency**
Does the strategy make steady gains or is it erratic?

**Good:** Smooth equity curve going up  
**Bad:** Wild swings, big drawdowns

### **Drawdowns**
How much does the strategy lose during bad periods?

**Example:** Started at $10K, dropped to $9K = 10% drawdown

**Acceptable:** <20% drawdown  
**Risky:** >30% drawdown

### **Win Rate vs. Profit Factor**
High win rate doesn't always mean profitable.

**Example:**
- 80% win rate, but losers are huge = Bad
- 40% win rate, but winners are huge = Good

**Look at:** Average win vs. average loss

### **Trade Frequency**
How often does the strategy trade?

**Day trading:** 10+ trades/day  
**Swing trading:** 1-5 trades/week  
**Position trading:** 1-2 trades/month

**Match to your style:** Do you want active or passive?

---

## ⚠️ Important Limitations

### **Paper Trading ≠ Live Trading**

**Differences:**

1. **No Slippage**
   - Paper: Fills at exact price
   - Live: May fill at worse price

2. **No Emotions**
   - Paper: Easy to follow rules
   - Live: Fear/greed can interfere

3. **No Real Money**
   - Paper: Losses don't hurt
   - Live: Losses are real

4. **Market Impact**
   - Paper: No effect on market
   - Live: Large orders move prices

### **Use Paper Trading As:**
- ✅ Strategy validation tool
- ✅ Learning environment
- ✅ Confidence builder

### **Don't Rely On It For:**
- ❌ Exact live performance prediction
- ❌ Emotional preparation
- ❌ Slippage/commission accuracy

---

## 🎯 Best Practices

### **1. Test for 2+ Weeks**
Don't judge a strategy on 1-2 days. Give it time to show its behavior.

### **2. Test in Different Market Conditions**
- Bull market (stocks going up)
- Bear market (stocks going down)
- Sideways market (choppy)

### **3. Compare to Backtest**
Does paper trading match the backtest results? If not, why?

### **4. Watch for Red Flags**
- Huge drawdowns (>30%)
- Very low win rate (<30%)
- Long losing streaks
- Erratic behavior

### **5. Start Small in Live**
When you go live, start with 10-20% of intended capital.

**Example:** Plan to deploy $10K → Start with $1-2K

### **6. Keep a Journal**
Note what you observe:
- Market conditions
- Strategy behavior
- Your thoughts/concerns
- Questions for creator

---

## 🔧 Troubleshooting

### **"Subscription Required" Error**
**Problem:** You don't have an active subscription.  
**Solution:** Subscribe to the strategy first.

### **Session Won't Start**
**Problem:** Backend error or API issue.  
**Solution:** Wait 1 minute and try again. Contact support if persists.

### **No Trades Executing**
**Problem:** Strategy may be waiting for signals.  
**Solution:** Normal! Some strategies don't trade every day.

### **Metrics Not Updating**
**Problem:** Polling stopped or connection lost.  
**Solution:** Refresh page. Check internet connection.

### **Can't Stop Session**
**Problem:** Backend processing.  
**Solution:** Wait 30 seconds. Refresh page.

---

## 📊 Example Session

### **Day 1: Start**
- Portfolio: $10,000
- Trades: 0
- P&L: $0

### **Day 3: First Trades**
- Portfolio: $10,150
- Trades: 3 (2 wins, 1 loss)
- P&L: +$150 (+1.5%)
- Win Rate: 66.7%

### **Day 7: Week Complete**
- Portfolio: $10,420
- Trades: 12 (8 wins, 4 losses)
- P&L: +$420 (+4.2%)
- Win Rate: 66.7%
- Max Drawdown: -2.1%

### **Day 14: Two Weeks**
- Portfolio: $10,680
- Trades: 24 (16 wins, 8 losses)
- P&L: +$680 (+6.8%)
- Win Rate: 66.7%
- Max Drawdown: -3.5%

**Analysis:** Consistent performance, acceptable drawdown, good win rate. Ready to test live with small capital!

---

## 🎓 Advanced Tips

### **Compare Multiple Strategies**
Run paper trading on 3-5 strategies simultaneously. See which performs best.

### **Test Different Market Conditions**
- Volatile days (VIX > 20)
- Calm days (VIX < 15)
- Trending markets
- Range-bound markets

### **Track Your Own Metrics**
Beyond P&L, track:
- Sharpe ratio
- Sortino ratio
- Maximum consecutive losses
- Average trade duration

### **Use Paper Trading History**
Review past sessions to see long-term consistency.

---

## 🚀 Ready to Go Live?

### **Checklist Before Live Trading:**

- [ ] Paper traded for 2+ weeks
- [ ] Positive P&L
- [ ] Acceptable drawdown (<20%)
- [ ] Understand strategy behavior
- [ ] Comfortable with risk
- [ ] Have emergency fund (don't trade rent money!)
- [ ] Know how to stop strategy
- [ ] Set position size limits

### **Going Live:**

1. **Start Small** - 10-20% of intended capital
2. **Monitor Closely** - Check daily for first week
3. **Compare to Paper** - Does live match paper?
4. **Scale Gradually** - Increase capital slowly
5. **Set Stop-Loss** - Know your exit point

---

## 📚 Related Documentation

- [Live Trading Guide](/docs/trading/live-trading) - Deploy real capital
- [Risk Management](/docs/trading/risk-management) - Protect your capital
- [Order Types](/docs/trading/order-types) - Understand executions
- [Portfolio Management](/docs/trading/portfolio-management) - Manage multiple strategies

---

## ❓ FAQ

### **Is paper trading free?**
Yes, but you need an active subscription to the strategy.

### **How long can I paper trade?**
Unlimited! Test as long as you want.

### **Can I paper trade multiple strategies?**
Yes, one session per strategy.

### **Does paper trading affect the strategy's public performance?**
No, only live trading counts toward public track record.

### **Can I reset my paper trading account?**
Yes, click "Reset" to start over with $10,000.

### **What happens if I cancel my subscription?**
Your paper trading session stops immediately.

---

## 🆘 Need Help?

- [Common Issues](/docs/troubleshooting/common-issues) - Fix problems
- [FAQ](/docs/troubleshooting/faq) - Quick answers
- [Contact Support](/docs/troubleshooting/contact-support) - Get help

---

**Ready to start paper trading? Find a strategy and test it risk-free! 🎮**
