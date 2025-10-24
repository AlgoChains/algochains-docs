# Broker Troubleshooting

Common broker connection issues and solutions.

---

## Connection Issues

### Can't Connect Broker

**Symptoms:**
- "Connection failed" error
- API keys rejected
- Timeout errors

**Solutions:**
1. Verify API keys are correct
2. Check environment (paper vs live)
3. Ensure keys are active in broker dashboard
4. Try regenerating keys
5. Clear browser cache
6. Contact support

---

## Trading Issues

### Orders Not Executing

**Possible Causes:**
- Market closed
- Insufficient funds
- Invalid order parameters
- Broker API down
- Strategy paused

**Solutions:**
1. Check market hours
2. Verify buying power
3. Review order details
4. Check broker status page
5. Restart strategy

### Orders Rejected

**Common Reasons:**
- Insufficient buying power
- Invalid symbol
- Order size too small/large
- Pattern day trading violation
- Account restrictions

**Solutions:**
1. Check account balance
2. Verify symbol is tradeable
3. Adjust position size
4. Review PDT rules
5. Contact broker

---

## Account Issues

### Account Suspended

**Reasons:**
- Identity verification failed
- Pattern day trading violation
- Suspicious activity
- Terms violation

**Solutions:**
1. Contact broker support
2. Complete verification
3. Wait for PDT reset
4. Review account activity

### Buying Power Zero

**Causes:**
- Funds not settled
- Margin call
- Account restriction
- Recent losses

**Solutions:**
1. Wait for settlement (T+2)
2. Deposit more funds
3. Close positions
4. Contact broker

---

## API Issues

### API Keys Invalid

**Solutions:**
1. Regenerate keys in broker dashboard
2. Update keys in AlgoChains
3. Verify environment matches
4. Check key permissions

### Rate Limit Exceeded

**Solutions:**
1. Reduce trading frequency
2. Upgrade broker plan
3. Contact support for limits
4. Optimize strategy code

---

## Data Issues

### Missing Market Data

**Solutions:**
1. Subscribe to real-time data
2. Check data permissions
3. Verify market hours
4. Contact broker support

### Delayed Prices

**Solutions:**
1. Upgrade to real-time data
2. Check data subscription
3. Verify API permissions

---

## Get Help

- 📧 [Contact Support](../troubleshooting/contact-support.md)
- 💬 [Join Discord](https://discord.gg/algochains)
- 📖 [FAQ](../troubleshooting/faq.md)

---

**Broker-specific guides:**
- [Alpaca Setup](./alpaca-setup.md)
- [Schwab Setup](./schwab-setup.md)
