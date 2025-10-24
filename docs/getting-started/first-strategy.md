# Your First Strategy Tutorial

**Last Updated:** October 21, 2025  
**Reading Time:** 20 minutes

---

## 🎯 Goal

By the end of this tutorial, you'll have created, tested, and deployed your first algorithmic trading strategy on AlgoBots.

**What we'll build:** A simple momentum strategy that buys stocks breaking above their 20-day moving average.

---

## 📋 Prerequisites

- Basic Python knowledge
- Understanding of moving averages
- AlgoBots account (free)

**No prior algo trading experience needed!**

---

## 🚀 Step 1: Strategy Concept

### **The Strategy:**

**Buy Signal:** Stock closes above its 20-day moving average  
**Sell Signal:** Stock closes below its 20-day moving average  
**Position Size:** 10% of portfolio per trade  
**Max Positions:** 5 stocks at once

### **Why This Works:**

Momentum strategies profit from trends. When a stock breaks above its moving average, it often continues upward.

---

## 💻 Step 2: Write the Code

### **Basic Structure:**

```python
class MomentumStrategy:
    def __init__(self, config):
        """Initialize strategy with configuration"""
        self.config = config
        self.positions = {}
        self.max_positions = 5
        
    def on_bar(self, bar):
        """Called on each new price bar"""
        # Your trading logic here
        pass
    
    def on_order_filled(self, order):
        """Called when an order is filled"""
        print(f"Order filled: {order}")
    
    def get_metadata(self):
        """Return strategy information"""
        return {
            'name': 'Simple Momentum Strategy',
            'description': 'Buys stocks above 20-day SMA',
            'category': 'Equities',
            'timeframe': '1Day',
            'min_capital': 5000
        }
```

---

### **Add Trading Logic:**

```python
class MomentumStrategy:
    def __init__(self, config):
        self.config = config
        self.positions = {}
        self.max_positions = 5
        self.position_size = 0.10  # 10% per trade
        
    def on_bar(self, bar):
        """Trading logic"""
        symbol = bar['symbol']
        close = bar['close']
        sma_20 = bar['sma_20']  # 20-day moving average
        
        # Skip if no SMA data yet
        if sma_20 is None:
            return None
        
        # Check if we already have a position
        has_position = symbol in self.positions
        
        # BUY SIGNAL: Price crosses above SMA
        if close > sma_20 and not has_position:
            # Only buy if we have room for more positions
            if len(self.positions) < self.max_positions:
                return self.create_buy_order(symbol, bar)
        
        # SELL SIGNAL: Price crosses below SMA
        elif close < sma_20 and has_position:
            return self.create_sell_order(symbol, bar)
        
        return None
    
    def create_buy_order(self, symbol, bar):
        """Create a buy order"""
        # Calculate position size
        portfolio_value = self.get_portfolio_value()
        position_value = portfolio_value * self.position_size
        quantity = int(position_value / bar['close'])
        
        if quantity > 0:
            return {
                'action': 'buy',
                'symbol': symbol,
                'quantity': quantity,
                'order_type': 'market'
            }
        return None
    
    def create_sell_order(self, symbol, bar):
        """Create a sell order"""
        if symbol in self.positions:
            quantity = self.positions[symbol]['quantity']
            return {
                'action': 'sell',
                'symbol': symbol,
                'quantity': quantity,
                'order_type': 'market'
            }
        return None
    
    def on_order_filled(self, order):
        """Update positions when order fills"""
        symbol = order['symbol']
        
        if order['side'] == 'buy':
            self.positions[symbol] = {
                'quantity': order['quantity'],
                'entry_price': order['price'],
                'entry_date': order['timestamp']
            }
        elif order['side'] == 'sell':
            if symbol in self.positions:
                del self.positions[symbol]
    
    def get_portfolio_value(self):
        """Get current portfolio value"""
        # This is provided by the platform
        return self.config.get('portfolio_value', 10000)
    
    def get_metadata(self):
        """Strategy metadata"""
        return {
            'name': 'Simple Momentum Strategy',
            'description': 'Buys stocks when they cross above their 20-day moving average',
            'category': 'Equities',
            'symbols': ['AAPL', 'TSLA', 'NVDA', 'MSFT', 'GOOGL'],
            'timeframe': '1Day',
            'min_capital': 5000,
            'risk_level': 'Medium'
        }
```

---

## 🧪 Step 3: Test Locally

### **Create Test Data:**

```python
# test_strategy.py
from strategy import MomentumStrategy
import pandas as pd

# Load historical data
df = pd.read_csv('historical_data.csv')

# Calculate SMA
df['sma_20'] = df['close'].rolling(window=20).mean()

# Initialize strategy
config = {'portfolio_value': 10000}
strategy = MomentumStrategy(config)

# Simulate trading
for index, row in df.iterrows():
    bar = {
        'symbol': row['symbol'],
        'close': row['close'],
        'sma_20': row['sma_20'],
        'timestamp': row['timestamp']
    }
    
    signal = strategy.on_bar(bar)
    
    if signal:
        print(f"Signal: {signal}")
        
        # Simulate order fill
        order = {
            'symbol': signal['symbol'],
            'side': signal['action'],
            'quantity': signal['quantity'],
            'price': bar['close'],
            'timestamp': bar['timestamp']
        }
        strategy.on_order_filled(order)

print(f"Final positions: {strategy.positions}")
```

---

## 📊 Step 4: Backtest on AlgoBots

### **Upload Your Strategy:**

1. Go to **Creator Console**
2. Click **"Submit Strategy"**
3. Upload `strategy.py`
4. Fill out metadata form
5. Click **"Run Backtest"**

### **Wait for Results:**

Backtesting takes 5-10 minutes. You'll get:
- Total return
- Sharpe ratio
- Max drawdown
- Win rate
- Trade history
- Equity curve

### **Example Results:**

```
Backtest Results (2022-2024):
- Total Return: +18.5%
- Sharpe Ratio: 1.4
- Max Drawdown: -12.3%
- Win Rate: 58%
- Total Trades: 47
- Avg Trade: +$78.50
```

---

## 🎯 Step 5: Improve Your Strategy

### **Add Risk Management:**

```python
def create_buy_order(self, symbol, bar):
    """Create buy order with stop loss"""
    portfolio_value = self.get_portfolio_value()
    position_value = portfolio_value * self.position_size
    quantity = int(position_value / bar['close'])
    
    # Calculate stop loss (5% below entry)
    stop_loss = bar['close'] * 0.95
    
    if quantity > 0:
        return {
            'action': 'buy',
            'symbol': symbol,
            'quantity': quantity,
            'order_type': 'market',
            'stop_loss': stop_loss  # Add stop loss
        }
    return None
```

---

### **Add Volume Filter:**

```python
def on_bar(self, bar):
    """Trading logic with volume filter"""
    symbol = bar['symbol']
    close = bar['close']
    sma_20 = bar['sma_20']
    volume = bar['volume']
    avg_volume = bar['avg_volume_20']  # 20-day avg volume
    
    if sma_20 is None or avg_volume is None:
        return None
    
    has_position = symbol in self.positions
    
    # BUY: Price above SMA AND volume above average
    if (close > sma_20 and 
        volume > avg_volume * 1.5 and  # 50% above avg volume
        not has_position):
        if len(self.positions) < self.max_positions:
            return self.create_buy_order(symbol, bar)
    
    # SELL: Price below SMA
    elif close < sma_20 and has_position:
        return self.create_sell_order(symbol, bar)
    
    return None
```

---

### **Add Multiple Timeframes:**

```python
def on_bar(self, bar):
    """Multi-timeframe momentum"""
    symbol = bar['symbol']
    close = bar['close']
    
    # Daily trend
    sma_20_daily = bar['sma_20']
    sma_50_daily = bar['sma_50']
    
    # Hourly signal
    sma_20_hourly = bar['sma_20_hourly']
    
    if None in [sma_20_daily, sma_50_daily, sma_20_hourly]:
        return None
    
    has_position = symbol in self.positions
    
    # BUY: Daily uptrend + hourly breakout
    if (sma_20_daily > sma_50_daily and  # Daily uptrend
        close > sma_20_hourly and         # Hourly breakout
        not has_position):
        if len(self.positions) < self.max_positions:
            return self.create_buy_order(symbol, bar)
    
    # SELL: Price below daily SMA
    elif close < sma_20_daily and has_position:
        return self.create_sell_order(symbol, bar)
    
    return None
```

---

## 📈 Step 6: Paper Trade

### **Test with Virtual Money:**

1. Go to strategy page
2. Click **"Start Paper Trading"**
3. Monitor for 2+ weeks
4. Compare to backtest results

**What to watch:**
- Is live performance similar to backtest?
- Are trades executing as expected?
- Any unexpected behavior?

---

## 🚀 Step 7: Deploy Live

### **When ready:**

1. Connect your brokerage (Alpaca/IBKR)
2. Start with small capital (10-20%)
3. Monitor closely for first week
4. Scale up gradually

**Checklist:**
- [ ] Backtested successfully
- [ ] Paper traded 2+ weeks
- [ ] Understand all trades
- [ ] Comfortable with risk
- [ ] Have stop losses
- [ ] Know how to pause strategy

---

## 🎓 Next Steps

### **Improve Your Strategy:**

**Add Features:**
- RSI filter (avoid overbought)
- ATR-based position sizing
- Sector diversification
- Correlation checks

**Optimize:**
- Test different SMA periods (10, 20, 50)
- Adjust position size (5%, 10%, 15%)
- Try different symbols
- Test different timeframes

---

### **Learn More:**

**Advanced Topics:**
- [ML Model Integration](/docs/creator-guide/ml-model-upload)
- [Risk Management](/docs/trading/risk-management)
- [Backtesting Best Practices](/docs/guides/backtesting)
- [Creator Best Practices](/docs/creator-guide/best-practices)

**Resources:**
- [API Reference](/docs/api-reference/authentication)
- [Strategy Examples](https://github.com/algobots/examples)
- [Community Discord](https://discord.gg/algobots)

---

## 💡 Tips for Success

### **Start Simple:**
- Don't over-complicate
- Test one idea at a time
- Build incrementally

### **Test Thoroughly:**
- Backtest 2+ years
- Paper trade 2+ weeks
- Start live with small capital

### **Manage Risk:**
- Always use stop losses
- Limit position sizes
- Diversify across stocks
- Don't risk more than you can afford

### **Keep Learning:**
- Study successful strategies
- Learn from failures
- Stay updated on markets
- Join the community

---

## 📊 Complete Code

### **Final Strategy:**

```python
class MomentumStrategy:
    """
    Simple momentum strategy that buys stocks when they cross
    above their 20-day moving average with strong volume.
    """
    
    def __init__(self, config):
        self.config = config
        self.positions = {}
        self.max_positions = 5
        self.position_size = 0.10
        self.stop_loss_pct = 0.05
        
    def on_bar(self, bar):
        """Main trading logic"""
        symbol = bar['symbol']
        close = bar['close']
        sma_20 = bar.get('sma_20')
        volume = bar.get('volume')
        avg_volume = bar.get('avg_volume_20')
        
        # Need all indicators
        if None in [sma_20, volume, avg_volume]:
            return None
        
        has_position = symbol in self.positions
        
        # BUY SIGNAL
        if (close > sma_20 and 
            volume > avg_volume * 1.5 and
            not has_position and
            len(self.positions) < self.max_positions):
            return self.create_buy_order(symbol, bar)
        
        # SELL SIGNAL
        elif close < sma_20 and has_position:
            return self.create_sell_order(symbol)
        
        # CHECK STOP LOSS
        elif has_position:
            return self.check_stop_loss(symbol, bar)
        
        return None
    
    def create_buy_order(self, symbol, bar):
        """Create buy order with stop loss"""
        portfolio_value = self.get_portfolio_value()
        position_value = portfolio_value * self.position_size
        quantity = int(position_value / bar['close'])
        
        if quantity > 0:
            return {
                'action': 'buy',
                'symbol': symbol,
                'quantity': quantity,
                'order_type': 'market',
                'stop_loss': bar['close'] * (1 - self.stop_loss_pct)
            }
        return None
    
    def create_sell_order(self, symbol):
        """Create sell order"""
        if symbol in self.positions:
            return {
                'action': 'sell',
                'symbol': symbol,
                'quantity': self.positions[symbol]['quantity'],
                'order_type': 'market'
            }
        return None
    
    def check_stop_loss(self, symbol, bar):
        """Check if stop loss hit"""
        if symbol in self.positions:
            position = self.positions[symbol]
            stop_loss = position.get('stop_loss')
            
            if stop_loss and bar['close'] <= stop_loss:
                return self.create_sell_order(symbol)
        return None
    
    def on_order_filled(self, order):
        """Update positions"""
        symbol = order['symbol']
        
        if order['side'] == 'buy':
            self.positions[symbol] = {
                'quantity': order['quantity'],
                'entry_price': order['price'],
                'entry_date': order['timestamp'],
                'stop_loss': order.get('stop_loss')
            }
        elif order['side'] == 'sell':
            if symbol in self.positions:
                del self.positions[symbol]
    
    def get_portfolio_value(self):
        """Get portfolio value from config"""
        return self.config.get('portfolio_value', 10000)
    
    def get_metadata(self):
        """Strategy information"""
        return {
            'name': 'Simple Momentum Strategy',
            'description': 'Buys stocks crossing above 20-day SMA with volume confirmation',
            'category': 'Equities',
            'symbols': ['AAPL', 'TSLA', 'NVDA', 'MSFT', 'GOOGL', 'META', 'AMZN'],
            'timeframe': '1Day',
            'min_capital': 5000,
            'risk_level': 'Medium',
            'version': '1.0'
        }
```

---

## 🎉 Congratulations!

You've created your first algorithmic trading strategy! 

**What you learned:**
- Strategy structure
- Trading logic
- Risk management
- Backtesting
- Paper trading
- Live deployment

**Next:** Build more strategies, learn advanced techniques, and join the AlgoBots community!

---

**Happy trading! 🚀**
