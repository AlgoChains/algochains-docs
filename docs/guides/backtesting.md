# Backtesting Guide

**Last Updated:** October 21, 2025  
**Reading Time:** 12 minutes

---

## 🎯 What is Backtesting?

**Backtesting** simulates how a trading strategy would have performed using historical market data. It's essential for validating strategies before risking real money.

---

## 📊 How AlgoBots Backtesting Works

### **Automatic Backtesting:**

When you submit a strategy, AlgoBots automatically:
1. Runs your strategy on 2 years of historical data
2. Simulates realistic trading conditions
3. Calculates performance metrics
4. Generates detailed reports

**Data Sources:**
- Alpaca market data (stocks)
- Real historical prices
- Actual trading volumes
- Corporate actions (splits, dividends)

---

## 🔧 Backtest Configuration

### **Default Settings:**

**Time Period:** 2 years (730 days)  
**Initial Capital:** $10,000  
**Commission:** $0.005/share  
**Slippage:** 0.05%  
**Data Frequency:** 1-minute bars (aggregated to strategy timeframe)

### **Customizable Settings:**

```python
backtest_config = {
    'start_date': '2022-01-01',
    'end_date': '2024-01-01',
    'initial_capital': 10000,
    'commission': 0.005,  # per share
    'slippage': 0.0005,   # 0.05%
    'position_size': 0.1,  # 10% of capital per trade
}
```

---

## 📈 Performance Metrics

### **Returns:**

**Total Return:**
```
Total Return = (Final Value - Initial Value) / Initial Value
Example: ($12,500 - $10,000) / $10,000 = 25%
```

**CAGR (Compound Annual Growth Rate):**
```
CAGR = (Final Value / Initial Value)^(1/Years) - 1
Example: ($12,500 / $10,000)^(1/2) - 1 = 11.8%
```

---

### **Risk Metrics:**

**Sharpe Ratio:**
```
Sharpe = (Return - Risk-Free Rate) / Volatility
Good: >1.0
Excellent: >2.0
```

**Max Drawdown:**
```
Max DD = (Peak Value - Trough Value) / Peak Value
Acceptable: <20%
Good: <15%
Excellent: <10%
```

**Sortino Ratio:**
```
Sortino = (Return - Risk-Free Rate) / Downside Deviation
Better than Sharpe (only penalizes downside volatility)
```

---

### **Trade Metrics:**

**Win Rate:**
```
Win Rate = Winning Trades / Total Trades
Average: 50-60%
Good: >60%
```

**Profit Factor:**
```
Profit Factor = Gross Profit / Gross Loss
Breakeven: 1.0
Good: >1.5
Excellent: >2.0
```

**Average Trade:**
```
Avg Trade = Total P&L / Number of Trades
Should be positive!
```

---

## 🎮 Running a Backtest

### **Via Creator Console:**

1. Upload your strategy code
2. Click "Run Backtest"
3. Wait 5-10 minutes
4. Review results

---

### **Via API:**

```python
import requests

# Submit strategy for backtesting
response = requests.post(
    'https://nlarqskxvmgfxlkutxpy.supabase.co/functions/v1/make-server-69285e23/backtest/submit',
    headers={'Authorization': f'Bearer {API_KEY}'},
    json={
        'strategyCode': strategy_code,
        'config': {
            'start_date': '2022-01-01',
            'end_date': '2024-01-01',
            'initial_capital': 10000
        }
    }
)

job_id = response.json()['jobId']

# Check status
status = requests.get(
    f'https://nlarqskxvmgfxlkutxpy.supabase.co/functions/v1/make-server-69285e23/backtest/status/{job_id}',
    headers={'Authorization': f'Bearer {API_KEY}'}
)

print(status.json())
```

---

## 📊 Understanding Results

### **Equity Curve:**

Shows portfolio value over time.

**Good equity curve:**
- Smooth upward trend
- Small drawdowns
- Consistent growth

**Bad equity curve:**
- Erratic movements
- Large drawdowns
- Flat or declining

---

### **Trade Analysis:**

**Example trades:**
```
Date       | Symbol | Side | Qty | Price  | P&L    | Cumulative
-----------|--------|------|-----|--------|--------|------------
2022-01-05 | AAPL   | BUY  | 50  | $150.00| -      | $10,000
2022-01-10 | AAPL   | SELL | 50  | $155.00| +$250  | $10,250
2022-01-15 | TSLA   | BUY  | 20  | $900.00| -      | $10,250
2022-01-20 | TSLA   | SELL | 20  | $880.00| -$400  | $9,850
```

**Analysis:**
- Win rate: 50% (1 win, 1 loss)
- Avg win: $250
- Avg loss: $400
- Profit factor: 0.625 (not good!)

---

## ⚠️ Common Pitfalls

### **1. Overfitting**

**Problem:** Strategy works perfectly on historical data but fails live.

**Causes:**
- Too many parameters
- Optimized on specific time period
- Curve-fitted to past data

**Solutions:**
- Keep strategy simple (3-5 parameters max)
- Test on out-of-sample data
- Use walk-forward analysis
- Avoid parameter values like 23.47 (use round numbers like 20)

---

### **2. Look-Ahead Bias**

**Problem:** Using future information in past decisions.

**Example:**
```python
# Bad: Uses tomorrow's close to decide today's trade
if tomorrow_close > today_close:
    buy()

# Good: Only uses past data
if today_close > yesterday_close:
    buy()
```

**Solutions:**
- Only use data available at decision time
- Be careful with `.shift()` in pandas
- Validate data alignment

---

### **3. Survivorship Bias**

**Problem:** Only testing on stocks that still exist today.

**Example:**
- Testing on current S&P 500 stocks
- Ignoring delisted/bankrupt companies
- Inflates backtest results

**Solutions:**
- Use survivorship-bias-free data
- Include delisted stocks
- Test on broader universe

---

### **4. Ignoring Costs**

**Problem:** Not accounting for commissions and slippage.

**Impact:**
```
Strategy without costs: +30% return
Strategy with costs: +15% return
Strategy with costs + slippage: +8% return
```

**Solutions:**
- Always include realistic commissions
- Add slippage (0.05-0.1%)
- Account for market impact
- Consider spread costs

---

## 🎯 Validation Techniques

### **1. Out-of-Sample Testing**

**Train on 70%, test on 30%:**
```python
# Train period: 2020-2022
# Test period: 2022-2024

# Optimize on train data only
best_params = optimize_strategy(train_data)

# Test on unseen data
results = backtest(test_data, best_params)
```

---

### **2. Walk-Forward Analysis**

**Rolling optimization:**
```
Period 1: Train on 2020-2021, test on 2021-2022
Period 2: Train on 2021-2022, test on 2022-2023
Period 3: Train on 2022-2023, test on 2023-2024
```

**Benefits:**
- More realistic
- Tests adaptability
- Reduces overfitting

---

### **3. Monte Carlo Simulation**

**Randomize trade order:**
```python
import random

# Run 1000 simulations
results = []
for i in range(1000):
    random.shuffle(trades)
    final_value = simulate(trades)
    results.append(final_value)

# Analyze distribution
mean_return = np.mean(results)
worst_case = np.percentile(results, 5)
best_case = np.percentile(results, 95)
```

**Insights:**
- Range of possible outcomes
- Probability of success
- Worst-case scenarios

---

## 📊 Benchmark Comparison

### **Compare to Buy & Hold:**

```python
# Your strategy
strategy_return = 25%
strategy_sharpe = 1.8
strategy_drawdown = -12%

# Buy & Hold S&P 500
spy_return = 20%
spy_sharpe = 1.2
spy_drawdown = -18%

# Your strategy is better!
```

**Benchmarks to use:**
- S&P 500 (SPY)
- Nasdaq (QQQ)
- Risk-free rate (T-bills)

---

## 🔧 Advanced Backtesting

### **Multiple Timeframes:**

```python
class MultiTimeframeStrategy:
    def on_bar(self, bar):
        # Daily trend
        daily_trend = self.get_daily_trend()
        
        # Hourly signals
        hourly_signal = self.get_hourly_signal()
        
        # Trade only if aligned
        if daily_trend == 'up' and hourly_signal == 'buy':
            return {'action': 'buy'}
```

---

### **Portfolio Backtesting:**

```python
class PortfolioStrategy:
    def __init__(self):
        self.strategies = [
            MomentumStrategy(),
            MeanReversionStrategy(),
            BreakoutStrategy()
        ]
        
    def on_bar(self, bar):
        # Allocate capital across strategies
        for strategy in self.strategies:
            signal = strategy.on_bar(bar)
            # Execute with 1/3 of capital each
```

---

## 📈 Interpreting Results

### **Good Backtest:**
- ✅ Positive returns (>10%/year)
- ✅ High Sharpe ratio (>1.5)
- ✅ Low drawdown (<15%)
- ✅ Consistent across time periods
- ✅ Beats benchmark
- ✅ Reasonable number of trades (not too many)

### **Suspicious Backtest:**
- ⚠️ Too good to be true (>50%/year with low risk)
- ⚠️ Perfect equity curve (no drawdowns)
- ⚠️ Win rate >80%
- ⚠️ Sharpe ratio >3.0
- ⚠️ Works only in specific period

### **Bad Backtest:**
- ❌ Negative returns
- ❌ Sharpe ratio <0.5
- ❌ Drawdown >30%
- ❌ Underperforms benchmark
- ❌ Inconsistent results

---

## 🎓 Best Practices

### **1. Start Simple**
- Test basic strategy first
- Add complexity gradually
- Validate each addition

### **2. Use Realistic Assumptions**
- Include all costs
- Account for slippage
- Consider market impact
- Use actual trading hours

### **3. Test Multiple Periods**
- Bull markets
- Bear markets
- Sideways markets
- High volatility
- Low volatility

### **4. Document Everything**
- Strategy logic
- Parameter choices
- Backtest results
- Lessons learned

### **5. Be Skeptical**
- Question great results
- Look for hidden biases
- Validate assumptions
- Seek peer review

---

## 📚 Resources

### **Books:**
- "Evidence-Based Technical Analysis" by David Aronson
- "Quantitative Trading" by Ernest Chan
- "Algorithmic Trading" by Ernest Chan

### **Tools:**
- Backtrader (Python)
- Zipline (Python)
- QuantConnect (Cloud)
- AlgoBots (Built-in!)

---

## 📞 Support

**Need help with backtesting?**
- [Strategy Submission](/docs/creator-guide/strategy-submission)
- [Best Practices](/docs/creator-guide/best-practices)
- [Contact Support](/docs/troubleshooting/contact-support)

---

**Remember: Past performance does not guarantee future results. Backtest thoroughly, but trade cautiously! 📊**
