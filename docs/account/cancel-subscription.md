# Cancel Subscription

Learn how to cancel your AlgoChains subscription and what happens to your data.

---

## How to Cancel

### Via Dashboard

1. Go to your [Account Settings](https://algochains.io/account)
2. Click on **Subscription** tab
3. Scroll to **Manage Subscription**
4. Click **Cancel Subscription**
5. Confirm cancellation

### Via API

```bash
POST https://nlarqskxvmgfxlkutxpy.supabase.co/functions/v1/cancel-subscription
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "userId": "your_user_id",
  "reason": "optional_cancellation_reason"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Subscription cancelled successfully",
  "effectiveDate": "2025-11-23T00:00:00Z",
  "refund": {
    "eligible": true,
    "amount": 15.50,
    "currency": "USD"
  }
}
```

---

## What Happens When You Cancel

### Immediate Effects
- ✅ No future charges
- ✅ Access continues until end of billing period
- ✅ All data remains intact
- ✅ Can reactivate anytime

### End of Billing Period
- ⚠️ Access to premium features disabled
- ⚠️ Active strategies paused (not deleted)
- ⚠️ API rate limits reduced to free tier
- ✅ Historical data preserved for 90 days

### After 90 Days
- ⚠️ Historical performance data archived
- ⚠️ Inactive strategies may be deleted
- ✅ Account remains active (free tier)
- ✅ Can upgrade to restore full access

---

## Cancellation Policies

### Refund Policy

**Pro Plan ($49/month):**
- Full refund if cancelled within 7 days
- Prorated refund after 7 days
- No refund after 25 days of billing cycle

**Enterprise Plan ($499/month):**
- Full refund if cancelled within 14 days
- Prorated refund after 14 days
- Annual plans: prorated for unused months

**Free Plan:**
- No charges, no refunds needed
- Can delete account anytime

### Data Retention

| Data Type | Retention Period | After Cancellation |
|-----------|-----------------|-------------------|
| Account Info | Indefinite | Preserved |
| Strategy Code | 90 days | Archived, then deleted |
| Performance Data | 90 days | Archived, then deleted |
| Trade History | 90 days | Archived, then deleted |
| API Keys | Immediate | Deactivated |
| Billing History | 7 years | Preserved (legal requirement) |

---

## Reactivating Your Subscription

### How to Reactivate

1. Go to [Account Settings](https://algochains.io/account)
2. Click **Reactivate Subscription**
3. Choose your plan
4. Enter payment details
5. Confirm reactivation

### What Gets Restored

**Within 90 Days:**
- ✅ All strategies restored
- ✅ Full performance history
- ✅ All trade data
- ✅ API keys reactivated
- ✅ Premium features enabled

**After 90 Days:**
- ⚠️ Strategies preserved, but no historical data
- ⚠️ Performance metrics reset
- ⚠️ Trade history lost
- ✅ Can upload strategies again

---

## Alternatives to Cancelling

### Pause Subscription

Instead of cancelling, you can **pause** your subscription:

- Keep all data intact
- No charges during pause
- Reactivate anytime
- Maximum pause: 6 months

**How to Pause:**
1. Account Settings → Subscription
2. Click **Pause Subscription**
3. Choose pause duration (1-6 months)
4. Confirm

### Downgrade Plan

Switch to a lower-tier plan instead:

**Pro → Free:**
- Keep basic features
- Reduce costs to $0
- Preserve all data
- Upgrade anytime

**Enterprise → Pro:**
- Keep core features
- Reduce costs to $49/month
- Preserve all data
- Upgrade anytime

---

## Common Questions

### Will I lose my strategies?

**Within 90 days:** No, all strategies are preserved.  
**After 90 days:** Inactive strategies may be deleted, but you'll receive a warning email.

### Can I export my data?

Yes! Before cancelling, you can export:
- Strategy code (ZIP file)
- Performance data (CSV)
- Trade history (CSV)
- API logs (JSON)

**How to Export:**
1. Account Settings → Data Export
2. Select data types
3. Click **Export All**
4. Download ZIP file

### What about active trades?

**Paper Trading:**
- Positions closed automatically
- Final P&L calculated
- Data preserved for 90 days

**Live Trading:**
- Positions remain open (not closed automatically)
- You must close positions manually
- Trading access continues until end of billing period

### Can I get a refund?

Yes, based on our refund policy:
- **Within 7 days:** Full refund (Pro)
- **Within 14 days:** Full refund (Enterprise)
- **After:** Prorated refund for unused time

### Will my API keys work?

**Until end of billing period:** Yes  
**After cancellation:** No, API keys are deactivated

---

## Need Help?

### Before Cancelling

If you're experiencing issues, contact us first:
- 📧 Email: support@algochains.io
- 💬 Live Chat: [algochains.io/support](https://algochains.io/support)
- 📞 Phone: 1-800-ALGO-HELP (Enterprise only)

### Cancellation Support

Having trouble cancelling? We can help:
- Email: billing@algochains.io
- Include: Account email, reason for cancellation
- Response time: Within 24 hours

---

## Feedback

We're sorry to see you go! Help us improve:

**Quick Survey (2 minutes):**
[Why are you cancelling?](https://algochains.io/feedback/cancellation)

Your feedback helps us build a better platform. Thank you! 🙏

---

## Related Pages

- [Subscription Plans](./subscription-plans.md) - Compare plans
- [Billing FAQ](./billing-faq.md) - Common billing questions
- [Data Export](./data-export.md) - How to export your data
- [Account Deletion](./delete-account.md) - Permanently delete account

---

**Last Updated:** October 23, 2025  
**Questions?** Contact [support@algochains.io](mailto:support@algochains.io)
