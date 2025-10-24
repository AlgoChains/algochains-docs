# API Keys Management

**Last Updated:** October 21, 2025  
**Reading Time:** 5 minutes

---

## 🔑 Overview

API keys allow you to access AlgoBots programmatically. Manage your keys securely.

---

## 🎯 Creating API Keys

### **Generate a Key**

1. Go to Settings → API Keys
2. Click "Create New Key"
3. Name your key
4. Set permissions
5. Click "Generate"
6. **Copy key immediately** (shown once!)

---

### **Key Permissions**

**Read-only:**
- View strategies
- View portfolio
- View trades
- No modifications

**Read-write:**
- Everything in read-only
- Place trades
- Manage subscriptions
- Modify settings

**Choose carefully!** Use read-only when possible.

---

## 🔒 Security Best Practices

### **Do's:**

✅ **Store securely**
- Use environment variables
- Never commit to git
- Use secrets manager

✅ **Rotate regularly**
- Change every 90 days
- After team member leaves
- If compromised

✅ **Use minimal permissions**
- Read-only if possible
- Separate keys for different apps
- Revoke unused keys

---

### **Don'ts:**

❌ **Never share keys**
- Don't email
- Don't post publicly
- Don't share in chat

❌ **Don't hardcode**
- Not in source code
- Not in config files
- Not in frontend

❌ **Don't reuse**
- One key per application
- Don't share across projects

---

## 📊 Managing Keys

### **View All Keys**

**See:**
- Key name
- Created date
- Last used
- Permissions
- Status

**Location:** Settings → API Keys

---

### **Revoke a Key**

1. Go to API Keys
2. Find key to revoke
3. Click "Revoke"
4. Confirm

**Key stops working immediately!**

---

### **Regenerate a Key**

1. Revoke old key
2. Create new key
3. Update applications
4. Test thoroughly

---

## 📈 Usage Monitoring

### **Track Usage**

**Monitor:**
- Requests per hour/day
- Rate limit status
- Error rates
- Last used timestamp

**Alerts:**
- Rate limit approaching
- Unusual activity
- Failed requests

---

## ⚠️ If Key is Compromised

**Immediately:**
1. Revoke the key
2. Generate new key
3. Update applications
4. Review recent activity
5. Contact support if needed

**Check for:**
- Unauthorized trades
- Unusual API calls
- Account changes

---

## 🔔 Notifications

**Get notified:**
- New key created
- Key revoked
- Rate limit exceeded
- Suspicious activity

**Manage:** Settings → Notifications → API

---

## 📚 Related

- [Authentication](/docs/api-reference/authentication)
- [Rate Limits](/docs/api-reference/rate-limits)
- [Security](/docs/account/security)

---

**Keep your API keys secure! 🔒**
