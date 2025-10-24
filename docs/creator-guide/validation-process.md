# Strategy Validation Process

**Last Updated:** October 21, 2025  
**Reading Time:** 8 minutes

---

## 🎯 Overview

Every strategy submitted to AlgoBots goes through automated validation to ensure quality, security, and performance. This guide explains what happens during validation.

---

## 📋 Validation Steps

### **Step 1: Code Upload (1 minute)**

**What happens:**
- Upload your strategy code
- File format validation
- Size check (<10 MB)
- Initial syntax check

**Pass criteria:**
- Valid Python or JavaScript
- No syntax errors
- File size acceptable

---

### **Step 2: Security Scan (2-3 minutes)**

**What we check:**

**Dangerous imports:**
```python
# ❌ BLOCKED
import os
import subprocess
import eval
import exec

# ✅ ALLOWED
import pandas
import numpy
import talib
```

**Malicious code patterns:**
- File system access
- Network requests (except approved APIs)
- Code execution
- System commands

**Pass criteria:**
- No dangerous imports
- No malicious patterns
- Safe code only

---

### **Step 3: Dependency Check (1-2 minutes)**

**What we check:**

**License compatibility:**
```
✅ ALLOWED:
- MIT
- Apache 2.0
- BSD
- ISC

❌ BLOCKED:
- GPL (copyleft)
- AGPL
- Proprietary without permission
```

**Version compatibility:**
- Python 3.9+
- Node.js 18+
- Compatible library versions

**Pass criteria:**
- All dependencies allowed
- Licenses compatible
- Versions supported

---

### **Step 4: Code Quality Check (1 minute)**

**What we check:**

**Required methods:**
```python
class Strategy:
    def __init__(self, config):  # ✅ Required
        pass
    
    def on_bar(self, bar):       # ✅ Required
        pass
    
    def get_metadata(self):      # ✅ Required
        pass
```

**Code standards:**
- Proper error handling
- No infinite loops
- Memory efficient
- Reasonable complexity

**Pass criteria:**
- All required methods present
- Code follows standards
- No obvious bugs

---

### **Step 5: Backtest Validation (5-10 minutes)**

**What happens:**
- Run strategy on 2 years of data
- Calculate performance metrics
- Check for errors
- Verify realistic results

**Data used:**
- Real historical market data
- 2-year period
- Multiple market conditions
- Actual trading hours

**Pass criteria:**
- No runtime errors
- Completes successfully
- Realistic metrics
- Minimum trade count (>10)

---

### **Step 6: Performance Analysis (1 minute)**

**What we check:**

**Red flags:**
```
❌ SUSPICIOUS:
- Sharpe Ratio >4.0 (too good)
- Win Rate >90% (likely overfit)
- Max Drawdown <2% (unrealistic)
- Perfect equity curve

✅ REALISTIC:
- Sharpe Ratio 1.0-3.0
- Win Rate 50-70%
- Max Drawdown 5-25%
- Some losing periods
```

**Pass criteria:**
- Metrics within realistic range
- No obvious overfitting
- Reasonable performance

---

### **Step 7: Final Review (Automatic)**

**Summary generated:**
- All checks passed ✅
- Performance metrics
- Risk analysis
- Approval status

**Outcomes:**
1. **Approved** - Ready to publish
2. **Rejected** - Issues found
3. **Manual Review** - Needs human check

---

## ✅ Validation Results

### **Approved Strategy**

**You'll see:**
```
✅ Security Scan: PASSED
✅ Dependencies: PASSED
✅ Code Quality: PASSED
✅ Backtest: PASSED
✅ Performance: PASSED

Status: APPROVED
Ready to publish!

Backtest Results:
- Total Return: 18.5%
- Sharpe Ratio: 1.6
- Max Drawdown: -12.3%
- Win Rate: 58%
- Total Trades: 47
```

**Next steps:**
1. Review results
2. Set pricing
3. Write description
4. Publish to marketplace

---

### **Rejected Strategy**

**Common rejection reasons:**

**1. Security Issues**
```
❌ Security Scan: FAILED

Error: Dangerous import detected
Line 15: import os

Fix: Remove 'os' import
Use approved libraries only
```

**2. Dependency Issues**
```
❌ Dependencies: FAILED

Error: GPL license detected
Package: some-gpl-library

Fix: Replace with MIT-licensed alternative
```

**3. Code Quality Issues**
```
❌ Code Quality: FAILED

Error: Missing required method
Missing: get_metadata()

Fix: Add get_metadata() method
```

**4. Backtest Errors**
```
❌ Backtest: FAILED

Error: Runtime error on line 42
TypeError: unsupported operand type(s)

Fix: Add type checking
Handle None values
```

**5. Suspicious Performance**
```
⚠️ Performance: MANUAL REVIEW

Warning: Sharpe Ratio 4.5 (unusually high)
Warning: Win Rate 92% (possible overfit)

Action: Manual review required
May need adjustments
```

---

## 🔧 Fixing Validation Errors

### **Security Errors**

**Problem:** Dangerous imports

**Solution:**
```python
# Before (rejected)
import os
filename = os.path.join('data', 'prices.csv')

# After (approved)
# Use platform-provided data
data = self.get_market_data(symbol)
```

---

### **Dependency Errors**

**Problem:** GPL library

**Solution:**
```python
# Before (rejected)
import gpl_library

# After (approved)
import pandas  # MIT license
import numpy   # BSD license
```

---

### **Code Quality Errors**

**Problem:** Missing method

**Solution:**
```python
# Add required method
def get_metadata(self):
    return {
        'name': 'My Strategy',
        'description': 'Strategy description',
        'category': 'Equities',
        'timeframe': '1Day',
        'min_capital': 5000
    }
```

---

### **Backtest Errors**

**Problem:** Runtime error

**Solution:**
```python
# Before (error)
if bar['sma_20'] > bar['close']:
    # Crashes if sma_20 is None

# After (fixed)
if bar.get('sma_20') and bar['sma_20'] > bar['close']:
    # Safely handles None values
```

---

### **Performance Issues**

**Problem:** Overfitting

**Solutions:**
1. **Simplify strategy**
   - Reduce parameters
   - Use round numbers
   - Avoid curve-fitting

2. **Test on different periods**
   - Out-of-sample testing
   - Walk-forward analysis

3. **Add realistic costs**
   - Include commissions
   - Add slippage
   - Account for spread

---

## ⏱️ Validation Timeline

**Typical timeline:**
```
Upload: Instant
Security Scan: 2-3 minutes
Dependencies: 1-2 minutes
Code Quality: 1 minute
Backtest: 5-10 minutes
Analysis: 1 minute
Total: 10-17 minutes
```

**If manual review needed:**
```
Additional: 1-2 business days
```

---

## 🔄 Resubmission

### **After fixing issues:**

1. Update your code
2. Click "Resubmit"
3. Validation runs again
4. Review new results

**No limit on resubmissions!**

---

### **Version tracking:**

```
Version 1: Rejected (security issue)
Version 2: Rejected (backtest error)
Version 3: Approved ✅
```

---

## 💡 Validation Tips

### **Before submitting:**

**Do:**
- ✅ Test locally first
- ✅ Use approved libraries
- ✅ Handle edge cases
- ✅ Add error handling
- ✅ Keep it simple

**Don't:**
- ❌ Use dangerous imports
- ❌ Ignore error messages
- ❌ Over-optimize
- ❌ Skip local testing

---

### **Common mistakes:**

**1. Not handling None values**
```python
# Bad
price = bar['close']
sma = bar['sma_20']
if price > sma:  # Crashes if sma is None

# Good
price = bar.get('close')
sma = bar.get('sma_20')
if price and sma and price > sma:
```

**2. Infinite loops**
```python
# Bad
while True:  # Never exits!
    trade()

# Good
for bar in bars:  # Finite loop
    trade(bar)
```

**3. Memory leaks**
```python
# Bad
self.all_bars = []
def on_bar(self, bar):
    self.all_bars.append(bar)  # Grows forever!

# Good
self.recent_bars = []
def on_bar(self, bar):
    self.recent_bars.append(bar)
    if len(self.recent_bars) > 100:
        self.recent_bars.pop(0)  # Keep only recent
```

---

## 📊 Validation Metrics

### **What we measure:**

**Code metrics:**
- Lines of code
- Complexity score
- Dependencies count
- Import safety

**Performance metrics:**
- Total return
- Sharpe ratio
- Max drawdown
- Win rate
- Trade count
- Profit factor

**Risk metrics:**
- Volatility
- Downside deviation
- Recovery time
- Drawdown duration

---

## 🎯 Approval Criteria

### **Minimum requirements:**

**Code:**
- ✅ No security issues
- ✅ Approved dependencies
- ✅ Required methods present
- ✅ No critical bugs

**Performance:**
- ✅ Completes backtest
- ✅ >10 trades executed
- ✅ Realistic metrics
- ✅ No obvious overfitting

**Documentation:**
- ✅ Strategy name
- ✅ Description
- ✅ Category
- ✅ Risk disclosure

---

## 📚 Related Guides

- [Strategy Submission](/docs/creator-guide/strategy-submission)
- [Best Practices](/docs/creator-guide/best-practices)
- [Backtesting Guide](/docs/guides/backtesting)

---

**Pass validation, publish your strategy! ✅**
