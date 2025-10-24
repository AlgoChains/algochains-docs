# Create Your Own Strategy

Learn how to create and submit trading strategies to AlgoChains.

---

## Quick Start

1. **Design** your strategy logic
2. **Code** in Python
3. **Backtest** with historical data
4. **Submit** for review
5. **Earn** 80% revenue share

---

## Prerequisites

- AlgoChains account
- Trading knowledge
- Python programming skills
- Strategy idea

---

## Strategy Types

### Algorithmic Strategies
- Technical indicators
- Price action
- Mean reversion
- Momentum trading

### ML/AI Strategies
- Predictive models
- Sentiment analysis
- Pattern recognition
- Deep learning

### Options Strategies
- Covered calls
- Iron condors
- Spreads
- Straddles

---

## Development Process

### 1. Design Strategy

Define your approach:
- Entry conditions
- Exit conditions
- Position sizing
- Risk management

### 2. Code Strategy

```python
from algochains import Strategy

class MyStrategy(Strategy):
    def initialize(self):
        self.sma_short = 20
        self.sma_long = 50
    
    def on_bar(self, bar):
        sma_short = self.sma(bar.symbol, self.sma_short)
        sma_long = self.sma(bar.symbol, self.sma_long)
        
        if sma_short > sma_long and not self.has_position(bar.symbol):
            self.buy(bar.symbol, 100)
        
        elif sma_short < sma_long and self.has_position(bar.symbol):
            self.sell(bar.symbol, 100)
```

### 3. Backtest

Test on historical data:
```python
results = strategy.backtest(
    start_date='2020-01-01',
    end_date='2024-12-31',
    initial_capital=10000
)

print(f"Total Return: {results.total_return}%")
print(f"Sharpe Ratio: {results.sharpe_ratio}")
print(f"Max Drawdown: {results.max_drawdown}%")
```

### 4. Optimize

Improve performance:
- Tune parameters
- Add filters
- Refine risk management
- Test different timeframes

### 5. Submit

Upload to AlgoChains:
1. Go to [Creator Dashboard](https://algochains.io/creator)
2. Click **"Create Strategy"**
3. Upload code
4. Add documentation
5. Set pricing
6. Submit for review

---

## Pricing Your Strategy

### Free Strategies
- Build reputation
- Attract users
- Earn from tips

### Paid Strategies
- $9-19/month - Simple strategies
- $29-49/month - Advanced strategies
- $99+/month - Professional strategies

### Revenue Share
- You earn: 80%
- Platform fee: 20%

[Pricing Guide →](../creator-guide/pricing-strategies.md)

---

## Review Process

1. **Submission** - Upload strategy
2. **Validation** - Automated tests (1 day)
3. **Review** - Manual review (2-3 days)
4. **Approval** - Listed in marketplace
5. **Live** - Start earning!

[Validation Process →](../creator-guide/validation-process.md)

---

## Best Practices

- Start simple
- Test thoroughly
- Document clearly
- Price competitively
- Engage with users
- Update regularly

[Creator Best Practices →](../creator-guide/best-practices.md)

---

## Resources

- [Strategy Submission Guide](../creator-guide/strategy-submission.md)
- [Validation Process](../creator-guide/validation-process.md)
- [Payouts](./payouts.md)
- [Lifecycle Management](./lifecycle-management.md)

---

## Need Help?

- 💬 [Creator Discord](https://discord.gg/algochains-creators)
- 📧 [Creator Support](mailto:creators@algochains.io)
- 📖 [Creator Guide](../creator-guide/becoming-a-creator.md)

---

**Ready to create?** [Start Building →](https://algochains.io/creator/new)
