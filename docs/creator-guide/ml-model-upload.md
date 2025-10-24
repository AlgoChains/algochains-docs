# ML Model Upload Guide

**Last Updated:** October 21, 2025  
**Reading Time:** 15 minutes

---

## 🎯 Overview

Upload pre-trained machine learning models to AlgoBots and use them in your trading strategies. Supports scikit-learn, TensorFlow, PyTorch, and ONNX models.

---

## 📋 Supported Model Formats

### **Scikit-learn (.pkl, .joblib)**
- Random Forest
- Gradient Boosting
- SVM, Logistic Regression
- Any sklearn model

**Example:**
```python
import joblib
model = joblib.load('model.joblib')
prediction = model.predict(features)
```

### **TensorFlow/Keras (.h5, .pb)**
- Neural networks
- LSTM, GRU models
- CNN models

**Example:**
```python
from tensorflow import keras
model = keras.models.load_model('model.h5')
prediction = model.predict(features)
```

### **PyTorch (.pt, .pth)**
- Deep learning models
- Custom architectures
- Pre-trained models

**Example:**
```python
import torch
model = torch.load('model.pt')
model.eval()
prediction = model(features)
```

### **ONNX (.onnx)**
- Cross-framework models
- Optimized inference
- Production deployment

**Example:**
```python
import onnxruntime
session = onnxruntime.InferenceSession('model.onnx')
prediction = session.run(None, {'input': features})
```

---

## 📏 Size Limits

**Maximum Model Size:** 500 MB

**Recommendations:**
- Compress models when possible
- Use quantization for smaller size
- Remove unnecessary layers
- Use ONNX for optimized models

**If your model is too large:**
1. Quantize to int8 or float16
2. Prune unnecessary weights
3. Use model distillation
4. Split into ensemble of smaller models

---

## 📦 Upload Process

### **Step 1: Prepare Your Model**

**Package requirements:**
```
my-model/
├── model.joblib          # Your trained model
├── requirements.txt      # Dependencies
├── preprocessing.py      # Feature engineering (optional)
└── README.md            # Model documentation
```

**requirements.txt example:**
```
scikit-learn==1.3.0
pandas==2.0.3
numpy==1.24.3
```

---

### **Step 2: Upload via UI**

1. Go to **Creator Console** → **Upload Model**
2. Click **"Choose File"**
3. Select your model file (.pkl, .h5, .pt, .onnx)
4. Add model name and description
5. Click **"Upload"**
6. Wait for validation (1-5 minutes)

---

### **Step 3: Upload via API**

```python
import requests

# Get upload URL
response = requests.post(
    'https://nlarqskxvmgfxlkutxpy.supabase.co/functions/v1/make-server-69285e23/ml/upload',
    headers={'Authorization': f'Bearer {API_KEY}'},
    json={
        'fileName': 'model.joblib',
        'modelType': 'sklearn',
        'description': 'Random Forest price predictor'
    }
)

upload_url = response.json()['uploadUrl']
model_id = response.json()['modelId']

# Upload model file
with open('model.joblib', 'rb') as f:
    requests.put(upload_url, data=f)

print(f'Model uploaded: {model_id}')
```

---

## ✅ Model Validation

### **Automatic Checks:**

**1. File Format Validation**
- Verifies file extension matches content
- Checks for corruption
- Validates model can be loaded

**2. Security Scan**
- Scans for malicious code
- Checks for unsafe pickle operations
- Validates dependencies

**3. Size Check**
- Ensures model < 500 MB
- Warns if model is very large

**4. Dependency Check**
- Validates requirements.txt
- Checks for GPL dependencies
- Ensures compatible versions

**5. Inference Test**
- Loads model
- Runs sample prediction
- Measures inference time

---

### **Validation Results:**

**Pass:**
```json
{
  "status": "validated",
  "modelId": "model_abc123",
  "inferenceTime": "45ms",
  "size": "12.5 MB",
  "framework": "sklearn"
}
```

**Fail:**
```json
{
  "status": "failed",
  "errors": [
    {
      "type": "security",
      "message": "Unsafe pickle operation detected",
      "line": 42
    }
  ]
}
```

---

## 🔧 Using Models in Strategies

### **Load Model in Strategy:**

```python
class MLTradingStrategy:
    def __init__(self, config):
        # Model is automatically loaded
        self.model = config['model']
        
    def on_bar(self, bar):
        # Prepare features
        features = self.extract_features(bar)
        
        # Get prediction
        prediction = self.model.predict([features])[0]
        
        # Trade based on prediction
        if prediction > 0.6:  # Buy signal
            return {'action': 'buy', 'qty': 100}
        elif prediction < 0.4:  # Sell signal
            return {'action': 'sell', 'qty': 100}
            
    def extract_features(self, bar):
        return [
            bar['close'],
            bar['volume'],
            bar['sma_20'],
            bar['rsi']
        ]
```

---

## 📊 Feature Engineering

### **Best Practices:**

**1. Normalize Features**
```python
from sklearn.preprocessing import StandardScaler

scaler = StandardScaler()
features_scaled = scaler.fit_transform(features)
```

**2. Handle Missing Data**
```python
import pandas as pd

df = df.fillna(method='ffill')  # Forward fill
df = df.fillna(0)  # Or fill with 0
```

**3. Create Technical Indicators**
```python
def create_features(df):
    df['sma_20'] = df['close'].rolling(20).mean()
    df['rsi'] = calculate_rsi(df['close'])
    df['macd'] = calculate_macd(df['close'])
    return df
```

**4. Time-Based Features**
```python
df['hour'] = df.index.hour
df['day_of_week'] = df.index.dayofweek
df['month'] = df.index.month
```

---

## 🎯 Model Training Tips

### **Data Requirements:**

**Minimum:**
- 2+ years of historical data
- 10,000+ samples
- Multiple market conditions

**Recommended:**
- 5+ years of data
- 50,000+ samples
- Bull, bear, and sideways markets

---

### **Avoid Overfitting:**

**1. Train/Test Split**
```python
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, shuffle=False  # Don't shuffle time series!
)
```

**2. Cross-Validation**
```python
from sklearn.model_selection import TimeSeriesSplit

tscv = TimeSeriesSplit(n_splits=5)
for train_idx, test_idx in tscv.split(X):
    X_train, X_test = X[train_idx], X[test_idx]
    # Train and evaluate
```

**3. Regularization**
```python
from sklearn.ensemble import RandomForestClassifier

model = RandomForestClassifier(
    max_depth=10,        # Limit tree depth
    min_samples_split=50, # Require more samples
    max_features='sqrt'   # Limit features per tree
)
```

---

## 🚀 Deployment

### **Model Versioning:**

```python
# Upload new version
response = requests.post(
    '/ml/upload',
    json={
        'fileName': 'model_v2.joblib',
        'modelId': 'model_abc123',  # Same ID = new version
        'version': '2.0',
        'changelog': 'Improved accuracy by 5%'
    }
)
```

**Version history:**
- v1.0: Initial model (accuracy: 65%)
- v2.0: Added RSI feature (accuracy: 70%)
- v3.0: Tuned hyperparameters (accuracy: 72%)

---

### **A/B Testing:**

```python
class ABTestStrategy:
    def __init__(self, config):
        self.model_a = config['model_v1']
        self.model_b = config['model_v2']
        self.use_model_b = random.random() < 0.5
        
    def on_bar(self, bar):
        model = self.model_b if self.use_model_b else self.model_a
        prediction = model.predict(features)
        # Trade based on prediction
```

---

## 📈 Performance Monitoring

### **Track Metrics:**

```python
class MonitoredStrategy:
    def __init__(self, config):
        self.model = config['model']
        self.predictions = []
        self.actuals = []
        
    def on_bar(self, bar):
        prediction = self.model.predict(features)
        self.predictions.append(prediction)
        
    def on_trade_close(self, trade):
        actual = 1 if trade['pnl'] > 0 else 0
        self.actuals.append(actual)
        
        # Calculate accuracy
        if len(self.predictions) >= 100:
            accuracy = sum(p == a for p, a in zip(
                self.predictions[-100:],
                self.actuals[-100:]
            )) / 100
            print(f'Model accuracy: {accuracy:.2%}')
```

---

## ⚠️ Common Issues

### **1. Model Won't Load**

**Error:** `ModuleNotFoundError: No module named 'sklearn'`

**Solution:**
- Add to requirements.txt
- Ensure correct version
- Rebuild model with compatible version

---

### **2. Slow Inference**

**Problem:** Model takes >1 second per prediction

**Solutions:**
- Use ONNX for faster inference
- Quantize model to int8
- Reduce model complexity
- Use GPU acceleration

---

### **3. Poor Live Performance**

**Problem:** Model works in backtest, fails live

**Causes:**
- Look-ahead bias in features
- Data leakage
- Different data distribution
- Overfitting

**Solutions:**
- Use only past data for features
- Validate on out-of-sample data
- Retrain on recent data
- Simplify model

---

## 🔒 Security

### **Safe Practices:**

**1. Don't Use pickle for Untrusted Models**
```python
# Bad: pickle can execute arbitrary code
import pickle
model = pickle.load(open('untrusted.pkl', 'rb'))

# Good: Use joblib or safe formats
import joblib
model = joblib.load('model.joblib')
```

**2. Validate Input Data**
```python
def validate_features(features):
    assert len(features) == expected_length
    assert all(isinstance(f, (int, float)) for f in features)
    assert all(-1000 < f < 1000 for f in features)  # Sanity check
    return features
```

**3. Limit Model Complexity**
- Max 1000 features
- Max 100 MB model size
- Max 500ms inference time

---

## 📚 Example Models

### **1. Price Direction Predictor**

```python
from sklearn.ensemble import RandomForestClassifier
import pandas as pd

# Prepare data
df['target'] = (df['close'].shift(-1) > df['close']).astype(int)
features = ['sma_20', 'rsi', 'volume', 'macd']

X = df[features]
y = df['target']

# Train model
model = RandomForestClassifier(n_estimators=100)
model.fit(X, y)

# Save
import joblib
joblib.dump(model, 'price_direction.joblib')
```

---

### **2. Volatility Predictor**

```python
from sklearn.ensemble import GradientBoostingRegressor

# Prepare data
df['volatility'] = df['close'].pct_change().rolling(20).std()
df['target_vol'] = df['volatility'].shift(-5)

features = ['close', 'volume', 'sma_20', 'rsi']
X = df[features]
y = df['target_vol']

# Train
model = GradientBoostingRegressor(n_estimators=100)
model.fit(X, y)

# Save
joblib.dump(model, 'volatility_predictor.joblib')
```

---

### **3. LSTM Price Predictor**

```python
from tensorflow import keras
import numpy as np

# Prepare sequences
def create_sequences(data, seq_length=60):
    X, y = [], []
    for i in range(len(data) - seq_length):
        X.append(data[i:i+seq_length])
        y.append(data[i+seq_length])
    return np.array(X), np.array(y)

X, y = create_sequences(prices)

# Build model
model = keras.Sequential([
    keras.layers.LSTM(50, return_sequences=True, input_shape=(60, 1)),
    keras.layers.LSTM(50),
    keras.layers.Dense(1)
])

model.compile(optimizer='adam', loss='mse')
model.fit(X, y, epochs=50, batch_size=32)

# Save
model.save('lstm_price_predictor.h5')
```

---

## 🎓 Resources

### **Learning:**
- [Scikit-learn Documentation](https://scikit-learn.org)
- [TensorFlow Tutorials](https://tensorflow.org/tutorials)
- [PyTorch Tutorials](https://pytorch.org/tutorials)

### **Books:**
- "Advances in Financial Machine Learning" by Marcos López de Prado
- "Machine Learning for Algorithmic Trading" by Stefan Jansen

### **Courses:**
- Coursera: Machine Learning for Trading
- Udacity: AI for Trading

---

## 📞 Support

**Need help?**
- [API Reference](/docs/api-reference/authentication)
- [FAQ](/docs/troubleshooting/faq)
- [Contact Support](/docs/troubleshooting/contact-support)

---

**Ready to upload your ML model? Let's make it trade! 🤖**
