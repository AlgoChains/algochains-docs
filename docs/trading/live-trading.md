# Live Trading Guide

**Last Updated:** October 21, 2025  
**Reading Time:** 12 minutes

---

## ⚠️ IMPORTANT: Read This First

**Live trading involves real money and real risk.** You can lose your entire investment. Only trade with capital you can afford to lose.

**Required before live trading:**
- ✅ Paper traded for 2+ weeks
- ✅ Understand the strategy
- ✅ Comfortable with risk
- ✅ Have emergency fund
- ✅ Read risk disclaimer

---

## 🎯 What is Live Trading?

Live trading connects your strategy to your real brokerage account. Trades execute automatically using your actual capital.

**Key differences from paper trading:**
- Real money at risk
- Real commissions/fees
- Real slippage
- Emotional factors
- Market impact

---

## 🏦 Supported Brokers

### **Alpaca (Recommended)**
- ✅ Commission-free stocks
- ✅ Easy API integration
- ✅ $0 minimum
- ✅ Instant approval
- ✅ Best for beginners

**Sign up:** alpaca.markets

### **Interactive Brokers**
- ✅ Global markets
- ✅ Options, futures, forex
- ✅ Low commissions
- ✅ Professional platform
- ⚠️ $0 minimum (IBKR Lite)

**Sign up:** interactivebrokers.com

### **Coming Soon:**
- TD Ameritrade
- E*TRADE
- Robinhood
- Webull

---

## 🚀 Getting Started

### **Step 1: Open Brokerage Account**

**For Alpaca:**
1. Go to alpaca.markets
2. Click "Sign Up"
3. Choose account type (Individual/Joint)
4. Provide personal information
5. Fund account (ACH, wire)
6. Wait for approval (usually instant)

**For Interactive Brokers:**
1. Go to interactivebrokers.com
2. Click "Open Account"
3. Complete application
4. Fund account ($0 minimum for IBKR Lite)
5. Wait for approval (1-2 days)

---

### **Step 2: Generate API Keys**

**Alpaca:**
1. Log into Alpaca dashboard
2. Go to "Paper Trading" or "Live Trading"
3. Click "Generate API Key"
4. Copy API Key and Secret Key
5. **Save securely** (you won't see secret again!)

**Interactive Brokers:**
1. Enable API in account settings
2. Download IB Gateway
3. Configure API permissions
4. Note your account number

---

### **Step 3: Connect to AlgoBots**

1. Go to AlgoBots Settings → Brokerages
2. Click "Connect Broker"
3. Select your broker (Alpaca/IBKR)
4. Enter API credentials
5. Click "Test Connection"
6. Verify connection successful

**Security:**
- API keys encrypted at rest
- Never shared with anyone
- Can revoke anytime

---

### **Step 4: Fund Your Account**

**Recommended starting capital:**
- Minimum: $1,000
- Comfortable: $5,000
- Ideal: $10,000+

**Funding methods:**
- ACH transfer (3-5 days)
- Wire transfer (same day)
- Check deposit

**Pattern Day Trader Rule:**
- Need $25,000 for day trading
- <$25,000 = max 3 day trades per 5 days
- Swing trading = no restriction

---

### **Step 5: Subscribe to Strategy**

1. Browse marketplace
2. Find strategy you paper traded
3. Click "Subscribe"
4. Enter payment info
5. Confirm subscription

**Pricing:** $0-$499/month (set by creator)

---

### **Step 6: Deploy Strategy**

1. Go to strategy details
2. Click "Deploy Live"
3. Select brokerage account
4. Set position size
5. Review settings
6. Click "Start Trading"

**⚠️ Start small!** Use 10-20% of intended capital initially.

---

## ⚙️ Configuration

### **Position Sizing**

**Fixed Dollar Amount:**
- $1,000 per trade
- Simple and predictable
- Good for beginners

**Percentage of Portfolio:**
- 5% per trade
- Scales with account
- Better risk management

**Kelly Criterion:**
- Optimal bet sizing
- Based on win rate and payoff
- Advanced users only

**Recommendation:** Start with 2-5% per trade

---

### **Risk Limits**

**Max Position Size:**
- Limit per single trade
- Prevents over-concentration
- Example: Max $5,000 per position

**Max Daily Loss:**
- Stop trading if hit
- Protects from bad days
- Example: Stop at -$500/day

**Max Drawdown:**
- Pause if portfolio drops X%
- Prevents catastrophic losses
- Example: Pause at -15%

---

### **Trading Hours**

**Market Hours:**
- Pre-market: 4am-9:30am ET
- Regular: 9:30am-4pm ET
- After-hours: 4pm-8pm ET

**Strategy Settings:**
- Trade regular hours only (safest)
- Include pre/post market (more volatile)
- 24/7 (crypto only)

---

## 📊 Monitoring

### **Dashboard Metrics**

**Portfolio Value:**
- Total account value
- Cash + positions
- Updates real-time

**P&L (Profit & Loss):**
- Today's P&L
- Week's P&L
- Month's P&L
- All-time P&L

**Open Positions:**
- Current holdings
- Entry price
- Current price
- Unrealized P&L

**Recent Trades:**
- Last 10 trades
- Buy/sell
- P&L per trade

---

### **Alerts**

**Set up alerts for:**
- Large losses (>$500)
- Position opened/closed
- Daily P&L threshold
- Strategy errors

**Delivery methods:**
- Email
- SMS
- Push notification
- Webhook

---

### **Performance Tracking**

**Key metrics:**
- Total return %
- Sharpe ratio
- Max drawdown
- Win rate
- Average trade
- Profit factor

**Compare to:**
- Paper trading results
- Backtest results
- Benchmark (S&P 500)

---

## 🛡️ Risk Management

### **Essential Rules**

**1. Start Small**
- Begin with 10-20% of intended capital
- Scale up gradually
- Prove it works first

**2. Use Stop Losses**
- Set max loss per trade
- Automatic exit
- Protects capital

**3. Diversify**
- Don't put all money in one strategy
- Use 2-3 different strategies
- Different asset classes

**4. Monitor Daily**
- Check performance daily
- Watch for anomalies
- Adjust if needed

**5. Have Exit Plan**
- Know when to stop
- Set max drawdown
- Don't chase losses

---

### **Red Flags**

**Stop trading if:**
- ❌ Down >15% from peak
- ❌ 5+ losing days in a row
- ❌ Strategy behaving erratically
- ❌ Emotional stress
- ❌ Not understanding trades

---

### **Emergency Stop**

**Kill Switch:**
- Closes all positions immediately
- Stops strategy
- Protects capital

**When to use:**
- Market crash
- Strategy malfunction
- Personal emergency
- Need cash immediately

**How to activate:**
1. Go to dashboard
2. Click "Kill Switch"
3. Confirm action
4. All positions close at market

---

## 💰 Costs & Fees

### **Platform Fees**

**Subscription:**
- Strategy subscription: $0-$499/month
- Platform fee: 20% of subscription (included)

**No hidden fees:**
- No per-trade fees
- No withdrawal fees
- No inactivity fees

---

### **Brokerage Fees**

**Alpaca:**
- Stocks: $0 commission
- Options: $0.65/contract
- Crypto: 0.25% spread

**Interactive Brokers:**
- Stocks: $0.005/share (min $1)
- Options: $0.65/contract
- Futures: $0.85/contract

**Other costs:**
- SEC fees: ~$0.01 per $1,000
- Regulatory fees: Minimal
- Market data: Free (delayed) or $1-10/month (real-time)

---

### **Tax Implications**

**You are responsible for:**
- Reporting gains/losses
- Paying capital gains tax
- Keeping records

**Tax rates:**
- Short-term (<1 year): Ordinary income tax
- Long-term (>1 year): 0%, 15%, or 20%

**Consult a tax professional!**

---

## 📈 Scaling Up

### **When to Increase Capital**

**After:**
- 30+ days of profitable trading
- Consistent with paper trading
- Comfortable with strategy
- Understand all trades
- No emotional stress

**How to scale:**
- Increase 10-20% at a time
- Monitor for 1-2 weeks
- Repeat if successful
- Don't rush

---

### **Advanced Strategies**

**Once comfortable:**
- Run multiple strategies
- Diversify across asset classes
- Use portfolio optimization
- Implement hedging
- Explore options strategies

---

## ⚠️ Common Mistakes

### **1. Starting Too Big**
**Mistake:** Deploying full capital immediately  
**Fix:** Start with 10-20%, scale gradually

### **2. Ignoring Fees**
**Mistake:** Not accounting for commissions  
**Fix:** Include fees in strategy analysis

### **3. Over-Trading**
**Mistake:** Too many strategies at once  
**Fix:** Start with 1-2 strategies max

### **4. Emotional Trading**
**Mistake:** Panic selling, revenge trading  
**Fix:** Stick to the plan, use automation

### **5. No Risk Management**
**Mistake:** No stop losses, no limits  
**Fix:** Set strict risk parameters

---

## 🔧 Troubleshooting

### **Trades Not Executing**

**Check:**
- Market hours (9:30am-4pm ET)
- Buying power sufficient
- Brokerage connected
- Strategy not paused
- No errors in logs

---

### **Different Results from Paper**

**Normal differences:**
- Slippage (worse fills)
- Commissions
- Market impact
- Timing delays

**Investigate if:**
- >5% difference
- Completely different trades
- Errors in logs

---

### **Brokerage Connection Lost**

**Solutions:**
1. Check API keys still valid
2. Regenerate keys if needed
3. Reconnect in settings
4. Contact support if persists

---

## 📚 Best Practices

### **Daily Routine**

**Morning (before market open):**
- Check overnight news
- Review open positions
- Verify strategy running
- Check for updates

**During market:**
- Monitor dashboard
- Watch for alerts
- Don't micromanage
- Let strategy work

**Evening (after market close):**
- Review day's trades
- Check P&L
- Update journal
- Plan for tomorrow

---

### **Weekly Review**

**Every weekend:**
- Calculate week's performance
- Compare to benchmarks
- Review all trades
- Adjust if needed
- Plan for next week

---

### **Monthly Review**

**End of month:**
- Full performance analysis
- Tax planning
- Strategy evaluation
- Rebalance if needed
- Set next month's goals

---

## 📞 Support

### **Need Help?**

**Strategy Issues:**
- Contact strategy creator
- Check creator's documentation
- Ask in community forums

**Platform Issues:**
- [Contact Support](/docs/troubleshooting/contact-support)
- [Common Issues](/docs/troubleshooting/common-issues)
- [FAQ](/docs/troubleshooting/faq)

**Brokerage Issues:**
- Contact your broker directly
- Check broker's status page
- Review API documentation

---

## ✅ Pre-Launch Checklist

**Before going live:**

- [ ] Paper traded 2+ weeks
- [ ] Profitable in paper trading
- [ ] Understand strategy completely
- [ ] Brokerage account funded
- [ ] API keys connected
- [ ] Risk limits set
- [ ] Position sizing configured
- [ ] Alerts configured
- [ ] Emergency plan ready
- [ ] Comfortable with risk

**If all checked, you're ready! 🚀**

---

## 🎯 Final Reminders

**Remember:**
- Start small (10-20% of capital)
- Monitor daily
- Use stop losses
- Don't chase losses
- Have an exit plan
- Only risk what you can afford to lose

**Success factors:**
- Patience
- Discipline
- Risk management
- Continuous learning
- Emotional control

---

**Ready to go live? Good luck and trade responsibly! 📈**

**⚠️ Past performance does not guarantee future results. Trading involves substantial risk.**
