# API Integration Examples

Complete code examples for integrating with AlgoChains backend API.

---

## 📚 Table of Contents

1. [Basic Setup](#basic-setup)
2. [Strategies API](#strategies-api)
3. [Subscriptions API](#subscriptions-api)
4. [ML Models API](#ml-models-api)
5. [Backtesting API](#backtesting-api)
6. [Error Handling](#error-handling)
7. [Authentication](#authentication)

---

## Basic Setup

### API Client Configuration

```typescript
// lib/api-client.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 
  'https://6ga7oveuie.execute-api.us-east-1.amazonaws.com'

const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true'

export const isDemoMode = () => DEMO_MODE

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem('auth_token')
  
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    },
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || `HTTP ${response.status}`)
  }

  return response.json()
}
```

---

## Strategies API

### List All Strategies

```typescript
// lib/api-client.ts
export interface Strategy {
  id: string
  name: string
  description: string
  category: string
  creator: {
    id: string
    username: string
    verified: boolean
  }
  performance: {
    roi: number
    sharpe: number
    winRate: number
    maxDrawdown: number
  }
  pricing: {
    monthly: number
    annual?: number
  }
  subscribers: number
  rating: number
  tags: string[]
}

export interface GetStrategiesParams {
  category?: string
  minSharpe?: number
  maxPrice?: number
  verified?: boolean
  search?: string
  limit?: number
  offset?: number
}

export async function getStrategies(
  params: GetStrategiesParams = {}
): Promise<{ strategies: Strategy[]; total: number }> {
  const queryParams = new URLSearchParams()
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined) {
      queryParams.append(key, String(value))
    }
  })

  return apiRequest(`/api/v1/strategies?${queryParams}`)
}
```

### Usage in Component

```typescript
// components/Marketplace.tsx
import { useAPI } from '../lib/hooks/useAPI'
import { getStrategies } from '../lib/api-client'

export function Marketplace() {
  const [filters, setFilters] = useState({
    category: undefined,
    minSharpe: undefined,
  })

  const { data, loading, error, refetch } = useAPI(
    () => getStrategies(filters),
    [filters]
  )

  if (loading) return <LoadingSpinner message="Loading strategies..." />
  if (error) return <ErrorDisplay error={error} onRetry={refetch} />

  return (
    <div>
      {data?.strategies.map(strategy => (
        <StrategyCard key={strategy.id} strategy={strategy} />
      ))}
    </div>
  )
}
```

### Get Single Strategy

```typescript
export async function getStrategy(id: string): Promise<Strategy> {
  return apiRequest(`/api/v1/strategies/${id}`)
}

// Usage
const { data: strategy } = useAPI(() => getStrategy(strategyId), [strategyId])
```

---

## Subscriptions API

### Create Subscription

```typescript
export interface CreateSubscriptionParams {
  strategyId: string
  planType: 'monthly' | 'annual'
  paymentMethodId?: string
}

export interface SubscriptionResponse {
  subscriptionId: string
  status: 'active' | 'pending'
  clientSecret?: string // For Stripe checkout
  currentPeriodEnd: string
}

export async function createSubscription(
  params: CreateSubscriptionParams
): Promise<SubscriptionResponse> {
  return apiRequest('/api/v1/subscriptions', {
    method: 'POST',
    body: JSON.stringify(params),
  })
}
```

### Usage with Stripe

```typescript
// components/SubscribeButton.tsx
import { useAPIMutation } from '../lib/hooks/useAPI'
import { createSubscription } from '../lib/api-client'
import { useRouter } from 'next/navigation'

export function SubscribeButton({ strategyId, price }: Props) {
  const router = useRouter()
  const { mutate, loading } = useAPIMutation()

  const handleSubscribe = async () => {
    try {
      const result = await mutate(
        () => createSubscription({
          strategyId,
          planType: 'monthly'
        })
      )

      if (result.clientSecret) {
        // Redirect to Stripe checkout
        router.push(`/checkout?secret=${result.clientSecret}`)
      } else {
        toast.success('Subscription activated!')
      }
    } catch (err) {
      toast.error('Failed to create subscription')
    }
  }

  return (
    <button onClick={handleSubscribe} disabled={loading}>
      {loading ? 'Processing...' : `Subscribe - $${price}/mo`}
    </button>
  )
}
```

### List User Subscriptions

```typescript
export interface Subscription {
  id: string
  strategy: {
    id: string
    name: string
  }
  plan: 'monthly' | 'annual'
  status: 'active' | 'canceled' | 'past_due'
  amount: number
  currentPeriodEnd: string
  nextBillingDate: string
}

export async function getUserSubscriptions(): Promise<Subscription[]> {
  const response = await apiRequest<{ data: Subscription[] }>(
    '/api/v1/subscriptions?status=active'
  )
  return response.data
}

// Usage
const { data: subscriptions } = useAPI(getUserSubscriptions, [])
```

---

## ML Models API

### Upload ML Model

```typescript
export interface UploadMLModelParams {
  name: string
  framework: 'tensorflow' | 'pytorch' | 'sklearn' | 'xgboost'
  modelType: 'classification' | 'regression' | 'timeseries'
  description?: string
}

export interface UploadMLModelResponse {
  modelId: string
  uploadUrl: string // Presigned S3 URL
  key: string
}

export async function uploadMLModel(
  params: UploadMLModelParams
): Promise<UploadMLModelResponse> {
  return apiRequest('/api/v1/ml/upload', {
    method: 'POST',
    body: JSON.stringify(params),
  })
}

export async function uploadModelFile(
  uploadUrl: string,
  file: File
): Promise<void> {
  const response = await fetch(uploadUrl, {
    method: 'PUT',
    body: file,
    headers: {
      'Content-Type': 'application/octet-stream',
    },
  })

  if (!response.ok) {
    throw new Error('Failed to upload file to S3')
  }
}
```

### Complete Upload Flow

```typescript
// components/MLUploadModal.tsx
export function MLUploadModal() {
  const [uploading, setUploading] = useState(false)
  const [file, setFile] = useState<File | null>(null)

  const handleUpload = async () => {
    if (!file) return

    try {
      setUploading(true)

      // Step 1: Get presigned URL
      const { modelId, uploadUrl } = await uploadMLModel({
        name: file.name,
        framework: 'pytorch',
        modelType: 'classification',
        description: 'My ML model'
      })

      // Step 2: Upload file to S3
      await uploadModelFile(uploadUrl, file)

      toast.success('Model uploaded successfully!')
      
      // Step 3: Optionally start training
      // await trainMLModel({ modelId, trainingConfig: {...} })

    } catch (err) {
      toast.error('Upload failed')
      console.error(err)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div>
      <input
        type="file"
        accept=".pkl,.h5,.pt,.onnx"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />
      <button onClick={handleUpload} disabled={uploading || !file}>
        {uploading ? 'Uploading...' : 'Upload Model'}
      </button>
    </div>
  )
}
```

### Train ML Model

```typescript
export interface TrainMLModelParams {
  modelId: string
  trainingConfig: {
    epochs?: number
    batchSize?: number
    learningRate?: number
    instanceType?: 'ml.m5.xlarge' | 'ml.p3.2xlarge'
  }
}

export interface TrainMLModelResponse {
  jobId: string
  status: 'training' | 'completed' | 'failed'
  estimatedCompletionTime?: string
}

export async function trainMLModel(
  params: TrainMLModelParams
): Promise<TrainMLModelResponse> {
  return apiRequest('/api/v1/ml/train', {
    method: 'POST',
    body: JSON.stringify(params),
  })
}

export async function getTrainingStatus(
  jobId: string
): Promise<TrainMLModelResponse> {
  return apiRequest(`/api/v1/ml/training/${jobId}`)
}
```

### Poll Training Status

```typescript
function useTrainingStatus(jobId: string | null) {
  const [status, setStatus] = useState<TrainMLModelResponse | null>(null)

  useEffect(() => {
    if (!jobId) return

    const interval = setInterval(async () => {
      try {
        const result = await getTrainingStatus(jobId)
        setStatus(result)

        if (result.status === 'completed' || result.status === 'failed') {
          clearInterval(interval)
        }
      } catch (err) {
        console.error('Failed to fetch training status:', err)
        clearInterval(interval)
      }
    }, 5000) // Poll every 5 seconds

    return () => clearInterval(interval)
  }, [jobId])

  return status
}
```

---

## Backtesting API

### Run Backtest

```typescript
export interface RunBacktestParams {
  strategyId: string
  startDate: string // ISO 8601
  endDate: string
  initialCapital: number
  parameters?: Record<string, any>
}

export interface BacktestResponse {
  backtestId: string
  status: 'running' | 'completed' | 'failed'
  estimatedCompletionTime?: string
}

export async function runBacktest(
  params: RunBacktestParams
): Promise<BacktestResponse> {
  return apiRequest('/api/v1/backtests', {
    method: 'POST',
    body: JSON.stringify(params),
  })
}
```

### Get Backtest Results

```typescript
export interface BacktestResults {
  backtestId: string
  status: 'completed'
  results: {
    initialCapital: number
    finalCapital: number
    totalReturn: number
    roi: number
    sharpeRatio: number
    maxDrawdown: number
    winRate: number
    totalTrades: number
    profitFactor: number
    avgWin: number
    avgLoss: number
  }
  equity_curve: Array<{ date: string; value: number }>
  trades: Array<{
    date: string
    type: 'buy' | 'sell'
    symbol: string
    quantity: number
    price: number
    pnl: number
  }>
}

export async function getBacktest(
  backtestId: string
): Promise<BacktestResults> {
  return apiRequest(`/api/v1/backtests/${backtestId}`)
}
```

### Complete Backtest Flow

```typescript
// components/BacktestRunner.tsx
export function BacktestRunner({ strategyId }: Props) {
  const [backtestId, setBacktestId] = useState<string | null>(null)
  const [results, setResults] = useState<BacktestResults | null>(null)
  const [running, setRunning] = useState(false)

  const handleRunBacktest = async () => {
    try {
      setRunning(true)

      // Start backtest
      const { backtestId } = await runBacktest({
        strategyId,
        startDate: '2023-01-01',
        endDate: '2024-12-31',
        initialCapital: 10000,
      })

      setBacktestId(backtestId)

      // Poll for results
      const interval = setInterval(async () => {
        const result = await getBacktest(backtestId)

        if (result.status === 'completed') {
          setResults(result)
          setRunning(false)
          clearInterval(interval)
          toast.success('Backtest complete!')
        } else if (result.status === 'failed') {
          setRunning(false)
          clearInterval(interval)
          toast.error('Backtest failed')
        }
      }, 2000)

    } catch (err) {
      toast.error('Failed to run backtest')
      setRunning(false)
    }
  }

  return (
    <div>
      <button onClick={handleRunBacktest} disabled={running}>
        {running ? 'Running...' : 'Run Backtest'}
      </button>

      {results && (
        <div>
          <h3>Results</h3>
          <p>Total Return: {results.results.totalReturn}%</p>
          <p>Sharpe Ratio: {results.results.sharpeRatio}</p>
          <p>Max Drawdown: {results.results.maxDrawdown}%</p>
          {/* Render equity curve chart */}
        </div>
      )}
    </div>
  )
}
```

---

## Error Handling

### Centralized Error Handler

```typescript
// lib/error-handler.ts
export class APIError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public code?: string
  ) {
    super(message)
    this.name = 'APIError'
  }
}

export function handleAPIError(error: any): never {
  if (error instanceof APIError) {
    // Handle specific error codes
    switch (error.statusCode) {
      case 401:
        // Redirect to login
        window.location.href = '/login'
        break
      case 403:
        toast.error('You do not have permission to perform this action')
        break
      case 429:
        toast.error('Too many requests. Please try again later.')
        break
      case 500:
        toast.error('Server error. Please try again.')
        break
      default:
        toast.error(error.message)
    }
  } else {
    toast.error('An unexpected error occurred')
    console.error(error)
  }

  throw error
}
```

### Usage in Components

```typescript
try {
  const result = await getStrategies()
  // Handle success
} catch (err) {
  handleAPIError(err)
}
```

---

## Authentication

### Login Flow

```typescript
export interface LoginParams {
  email: string
  password: string
}

export interface AuthResponse {
  token: string
  user: {
    id: string
    email: string
    username: string
  }
}

export async function login(params: LoginParams): Promise<AuthResponse> {
  const response = await apiRequest<AuthResponse>('/api/v1/auth/login', {
    method: 'POST',
    body: JSON.stringify(params),
  })

  // Store token
  localStorage.setItem('auth_token', response.token)
  localStorage.setItem('user', JSON.stringify(response.user))

  return response
}

export function logout() {
  localStorage.removeItem('auth_token')
  localStorage.removeItem('user')
  window.location.href = '/login'
}

export function getAuthToken(): string | null {
  return localStorage.getItem('auth_token')
}

export function isAuthenticated(): boolean {
  return !!getAuthToken()
}
```

### Protected Route Component

```typescript
// components/ProtectedRoute.tsx
export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login')
    }
  }, [router])

  if (!isAuthenticated()) {
    return <LoadingSpinner />
  }

  return <>{children}</>
}
```

---

## Complete Example: Strategy Details Page

```typescript
// app/strategies/[id]/page.tsx
'use client'

import { useAPI, useAPIMutation } from '@/lib/hooks/useAPI'
import { getStrategy, createSubscription } from '@/lib/api-client'
import { useParams, useRouter } from 'next/navigation'

export default function StrategyPage() {
  const params = useParams()
  const router = useRouter()
  const strategyId = params.id as string

  // Fetch strategy details
  const { data: strategy, loading, error } = useAPI(
    () => getStrategy(strategyId),
    [strategyId]
  )

  // Subscribe mutation
  const { mutate: subscribe, loading: subscribing } = useAPIMutation()

  const handleSubscribe = async () => {
    try {
      const result = await subscribe(() =>
        createSubscription({
          strategyId,
          planType: 'monthly',
        })
      )

      if (result.clientSecret) {
        router.push(`/checkout?secret=${result.clientSecret}`)
      } else {
        toast.success('Subscribed successfully!')
      }
    } catch (err) {
      toast.error('Failed to subscribe')
    }
  }

  if (loading) return <LoadingSpinner message="Loading strategy..." />
  if (error) return <ErrorDisplay error={error} />
  if (!strategy) return <div>Strategy not found</div>

  return (
    <div>
      <h1>{strategy.name}</h1>
      <p>{strategy.description}</p>

      <div>
        <h2>Performance</h2>
        <p>ROI: {strategy.performance.roi}%</p>
        <p>Sharpe: {strategy.performance.sharpe}</p>
        <p>Win Rate: {strategy.performance.winRate}%</p>
      </div>

      <button onClick={handleSubscribe} disabled={subscribing}>
        {subscribing ? 'Processing...' : `Subscribe - $${strategy.pricing.monthly}/mo`}
      </button>
    </div>
  )
}
```

---

## Environment Variables

```bash
# .env.local
NEXT_PUBLIC_API_URL=https://6ga7oveuie.execute-api.us-east-1.amazonaws.com
NEXT_PUBLIC_DEMO_MODE=false
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_test_...
```

---

## Testing

```typescript
// __tests__/api-client.test.ts
import { getStrategies } from '@/lib/api-client'

describe('API Client', () => {
  it('fetches strategies successfully', async () => {
    const result = await getStrategies({ limit: 10 })
    expect(result.strategies).toBeInstanceOf(Array)
    expect(result.total).toBeGreaterThan(0)
  })

  it('handles errors correctly', async () => {
    await expect(getStrategy('invalid-id')).rejects.toThrow()
  })
})
```

---

**For more examples, check the [documentation hub](https://algochains-v2-9k3st37nz-algo-chains.vercel.app/docs/api)**
