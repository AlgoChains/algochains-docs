# Understanding Trading Metrics

**Last Updated:** October 21, 2025  
**Reading Time:** 15 minutes

---

## 🎯 Overview

Learn what all those numbers mean when evaluating trading strategies. This guide explains every metric in plain English.

---

## 📈 Return Metrics

### **Total Return**

**What it is:** Total percentage gain or loss over a time period.

**Formula:**
```
Total Return = (Final Value - Initial Value) / Initial Value × 100%
```

**Example:**
- Started with: $10,000
- Ended with: $12,500
- Total Return: ($12,500 - $10,000) / $10,000 = **25%**

**Good values:**
- 10-15%/year: Good
- 15-25%/year: Very good
- 25%+/year: Excellent (but check risk!)

**Important:** Always check the time period! 25% over 2 years ≠ 25% per year.

---

### **CAGR (Compound Annual Growth Rate)**

**What it is:** Average annual return, accounting for compounding.

**Formula:**
```
CAGR = (Final Value / Initial Value)^(1/Years) - 1
```

**Example:**
- Started with: $10,000
- After 2 years: $12,500
- CAGR: ($12,500 / $10,000)^(1/2) - 1 = **11.8%**

**Why it matters:** More accurate than simple average for multi-year returns.

**Good values:**
- 8-12%/year: Solid
- 12-20%/year: Very good
- 20%+/year: Exceptional

---

### **Monthly/Annual Returns**

**What it is:** Returns broken down by time period.

**Example:**
```
Jan: +2.5%
Feb: -1.2%
Mar: +3.8%
Q1: +5.1%
```

**What to look for:**
- Consistency (not too erratic)
- More positive months than negative
- No catastrophic single months

---

## 📊 Risk Metrics

### **Sharpe Ratio**

**What it is:** Return per unit of risk. Higher is better.

**Formula:**
```
Sharpe = (Return - Risk-Free Rate) / Volatility
```

**In plain English:** How much return do you get for the risk you take?

**Scale:**
- < 0.5: Poor
- 0.5 - 1.0: Okay
- 1.0 - 2.0: Good
- 2.0 - 3.0: Very good
- > 3.0: Excellent (or suspicious!)

**Example:**
- Strategy A: 20% return, 15% volatility → Sharpe = 1.33 (good)
- Strategy B: 30% return, 30% volatility → Sharpe = 1.00 (okay)
- **Strategy A is better!** (More return per unit of risk)

---

### **Sortino Ratio**

**What it is:** Like Sharpe, but only penalizes downside volatility.

**Formula:**
```
Sortino = (Return - Risk-Free Rate) / Downside Deviation
```

**Why it's better:** Upside volatility is good! Sortino only cares about downside.

**Scale:** Same as Sharpe, but values are typically higher.

**Example:**
- Sharpe: 1.5
- Sortino: 2.1
- **Sortino is higher** because upside volatility doesn't count against you.

---

### **Maximum Drawdown**

**What it is:** Largest peak-to-trough decline.

**Formula:**
```
Max DD = (Peak Value - Trough Value) / Peak Value × 100%
```

**Example:**
- Portfolio peaked at: $12,000
- Dropped to: $10,500
- Max Drawdown: ($12,000 - $10,500) / $12,000 = **-12.5%**

**Scale:**
- < 10%: Low risk
- 10-20%: Moderate risk
- 20-30%: High risk
- > 30%: Very high risk

**Why it matters:** Can you stomach a 20% loss? If not, avoid high-drawdown strategies.

**Recovery needed:**
- -10% loss needs +11.1% gain to recover
- -20% loss needs +25% gain to recover
- -50% loss needs +100% gain to recover

**Lesson:** Protecting capital is crucial!

---

### **Volatility (Standard Deviation)**

**What it is:** How much returns fluctuate.

**Example:**
- Low volatility: Returns between -2% and +2% monthly
- High volatility: Returns between -15% and +15% monthly

**Scale:**
- < 10%/year: Low volatility
- 10-20%/year: Moderate
- 20-30%/year: High
- > 30%/year: Very high

**Trade-off:** Higher volatility often means higher potential returns, but more stress.

---

## 🎯 Trade Metrics

### **Win Rate**

**What it is:** Percentage of profitable trades.

**Formula:**
```
Win Rate = Winning Trades / Total Trades × 100%
```

**Example:**
- Total trades: 100
- Winning trades: 60
- Win Rate: **60%**

**Scale:**
- < 40%: Low (needs big winners)
- 40-60%: Average
- 60-70%: Good
- > 70%: Very good (or overfit!)

**Important:** High win rate ≠ profitable!

**Example:**
- Strategy A: 80% win rate, avg win $100, avg loss $1,000 = **Losing strategy!**
- Strategy B: 40% win rate, avg win $1,000, avg loss $100 = **Winning strategy!**

---

### **Profit Factor**

**What it is:** Gross profit divided by gross loss.

**Formula:**
```
Profit Factor = Gross Profit / Gross Loss
```

**Example:**
- Gross profit: $10,000
- Gross loss: $5,000
- Profit Factor: $10,000 / $5,000 = **2.0**

**Scale:**
- < 1.0: Losing strategy
- 1.0: Break-even
- 1.0-1.5: Okay
- 1.5-2.0: Good
- > 2.0: Very good

**What it means:** For every $1 lost, you make $2 (if profit factor = 2.0).

---

### **Average Trade**

**What it is:** Average profit/loss per trade.

**Formula:**
```
Avg Trade = Total P&L / Number of Trades
```

**Example:**
- Total P&L: $5,000
- Total trades: 100
- Avg Trade: **$50**

**Why it matters:** Must be positive after commissions!

**After costs:**
- Before commissions: $50/trade
- Commission: $10/trade
- After commissions: $40/trade (still profitable!)

---

### **Average Win vs Average Loss**

**What it is:** How big are your winners vs losers?

**Example:**
- Average win: $200
- Average loss: $100
- Ratio: 2:1 (good!)

**Ideal:** Average win > Average loss

**Combined with win rate:**
- 60% win rate + 2:1 win/loss ratio = **Excellent!**
- 40% win rate + 3:1 win/loss ratio = **Still good!**
- 80% win rate + 1:3 win/loss ratio = **Bad!**

---

### **Total Trades**

**What it is:** Number of trades executed.

**What to consider:**

**Too few trades (<10):**
- Not enough data
- Results may be luck
- Hard to validate

**Moderate trades (10-100):**
- Good sample size
- Reliable statistics
- Reasonable frequency

**Too many trades (>1000):**
- High commissions
- Overtrading?
- Check if profitable after costs

---

## 📉 Drawdown Metrics

### **Average Drawdown**

**What it is:** Average of all drawdowns.

**Example:**
- Drawdowns: -5%, -8%, -12%, -6%
- Average: **-7.75%**

**Use:** Understand typical drawdown size.

---

### **Recovery Time**

**What it is:** How long to recover from drawdowns.

**Example:**
- Max drawdown hit: Jan 15
- Recovered to peak: Mar 1
- Recovery time: **45 days**

**Scale:**
- < 30 days: Fast recovery
- 30-90 days: Moderate
- 90-180 days: Slow
- > 180 days: Very slow

---

### **Drawdown Duration**

**What it is:** How long you're underwater (below previous peak).

**Example:**
- In drawdown: 120 days/year
- At new highs: 245 days/year
- Drawdown duration: **33%** of time

**Ideal:** Spend more time at new highs than in drawdown.

---

## 🎲 Statistical Metrics

### **R-Squared (R²)**

**What it is:** How much of returns are explained by the strategy (vs luck).

**Scale:**
- 0.0-0.3: Low (mostly luck)
- 0.3-0.7: Moderate
- 0.7-1.0: High (strategy-driven)

**Example:**
- R² = 0.85 means 85% of returns are from strategy, 15% from luck/noise.

---

### **Beta**

**What it is:** Correlation to market (usually S&P 500).

**Scale:**
- Beta = 1.0: Moves with market
- Beta > 1.0: More volatile than market
- Beta < 1.0: Less volatile than market
- Beta = 0: No correlation to market

**Example:**
- Market up 10%, your strategy up 15% → Beta ≈ 1.5
- Market down 10%, your strategy down 15% → Beta ≈ 1.5

---

### **Alpha**

**What it is:** Excess return above market (adjusted for risk).

**Formula:**
```
Alpha = Strategy Return - (Risk-Free Rate + Beta × Market Return)
```

**Example:**
- Strategy return: 20%
- Market return: 15%
- Beta: 1.0
- Alpha: 20% - 15% = **+5%**

**Meaning:** You beat the market by 5% (after adjusting for risk).

---

## 💰 Risk-Adjusted Metrics

### **Calmar Ratio**

**What it is:** Return divided by max drawdown.

**Formula:**
```
Calmar = Annual Return / Max Drawdown
```

**Example:**
- Annual return: 18%
- Max drawdown: 12%
- Calmar: 18% / 12% = **1.5**

**Scale:**
- < 1.0: Poor
- 1.0-2.0: Good
- > 2.0: Excellent

---

### **Omega Ratio**

**What it is:** Probability-weighted ratio of gains vs losses.

**Complex formula, simple meaning:** Better than Sharpe for non-normal distributions.

**Scale:** Similar to Sharpe, but typically higher values.

---

## 🎯 Putting It All Together

### **Good Strategy Profile:**

```
Returns:
- Total Return: 25% (2 years)
- CAGR: 11.8%
- Sharpe Ratio: 1.8

Risk:
- Max Drawdown: -12%
- Volatility: 15%
- Recovery Time: 45 days

Trades:
- Win Rate: 62%
- Profit Factor: 2.1
- Avg Trade: $75
- Total Trades: 47
```

**Analysis:** Solid returns with manageable risk. Good Sharpe ratio. Reasonable trade frequency.

---

### **Suspicious Strategy Profile:**

```
Returns:
- Total Return: 150% (2 years)
- CAGR: 58%
- Sharpe Ratio: 4.5

Risk:
- Max Drawdown: -3%
- Volatility: 8%
- Win Rate: 95%

Trades:
- Total Trades: 12
```

**Red flags:**
- Too good to be true returns
- Unrealistic Sharpe ratio
- Suspiciously low drawdown
- Very high win rate
- Too few trades

**Likely:** Overfitted or cherry-picked data.

---

## 📊 Comparing Strategies

### **Strategy A vs Strategy B:**

| Metric | Strategy A | Strategy B | Winner |
|--------|-----------|-----------|--------|
| Total Return | 30% | 20% | A |
| Sharpe Ratio | 1.2 | 2.0 | **B** |
| Max Drawdown | -25% | -10% | **B** |
| Win Rate | 45% | 65% | B |
| Profit Factor | 1.8 | 2.2 | B |

**Verdict:** Strategy B is better! Lower returns but much better risk-adjusted performance.

---

## 💡 Key Takeaways

### **Most Important Metrics:**

1. **Sharpe Ratio** - Risk-adjusted returns
2. **Max Drawdown** - Worst-case loss
3. **Profit Factor** - Profitability
4. **Win Rate + Avg Win/Loss** - Trade quality

### **Don't Focus On:**

1. **Total Return alone** - Ignores risk
2. **Win Rate alone** - Can be misleading
3. **Short-term results** - Need 2+ years

### **Red Flags:**

- Sharpe > 3.0 (too good to be true)
- Win rate > 80% (likely overfit)
- Max drawdown < 5% (unrealistic)
- Very few trades (< 10)
- Perfect equity curve (no drawdowns)

---

## 📚 Further Reading

- [Risk Management](/docs/trading/risk-management)
- [Backtesting Guide](/docs/guides/backtesting)
- [How Marketplace Works](/docs/marketplace/how-it-works)

---

**Now you can evaluate strategies like a pro! 📊**
