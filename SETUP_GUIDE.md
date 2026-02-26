# Pathway Integration - Complete Setup Guide

## Step 1: Environment Setup

### Frontend Setup

1. `.env` file create karein project root mein:

```bash
# .env file
VITE_PATHWAY_API_URL=http://localhost:8000
VITE_PATHWAY_API_KEY=optional_api_key
```

2. Dependencies already installed hain, agar nahi toh:

```bash
npm install
```

## Step 2: Backend Setup (Python)

### Option A: Simple REST API Backend

1. Python aur Pathway install karein:

```bash
pip install pathway
pip install fastapi uvicorn
```

2. `pathway_server.py` file create karein:

```python
import pathway as pw
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

app = FastAPI()

# CORS enable karein
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Sample data
sample_data = {
    "message": "Hello from Pathway!",
    "timestamp": "2024-01-01",
    "items": [1, 2, 3, 4, 5]
}

@app.get("/api/data")
async def get_data():
    return sample_data

@app.post("/api/process")
async def process_data(data: dict):
    # Yahan aap apna processing logic add kar sakte hain
    processed = {
        "original": data,
        "processed": str(data.get("input", "")).upper(),
        "length": len(str(data.get("input", "")))
    }
    return processed

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
```

3. Server run karein:

```bash
python pathway_server.py
```

### Option B: Pathway with Real-time Processing

```python
import pathway as pw
import asyncio
from datetime import datetime

# Define schema
class InputSchema(pw.Schema):
    value: str

# Create input table
input_table = pw.debug.table_from_markdown('''
    value
    test1
    test2
''')

# Process data
result = input_table.select(
    original=pw.this.value,
    processed=pw.apply(lambda x: x.upper(), pw.this.value),
    timestamp=datetime.now().isoformat()
)

# Output to REST API
pw.io.http.rest_connector(
    host="0.0.0.0",
    port=8000,
    route="/api/data",
    schema=result
)

# Run
pw.run()
```

## Step 3: Frontend Use Karna

### Development Server Start Karein

```bash
npm run dev
```

### Browser mein open karein:

```
http://localhost:5173/pathway
```

## Step 4: Test Karein

### 1. Data Query Test

Demo page par "Refresh Data" button click karein. Aapko backend se data milega.

### 2. Data Processing Test

Input field mein kuch type karein aur "Process" button click karein.

### 3. Real-time Stream Test

Agar streaming enabled hai toh automatically updates dikhenge.

## Step 5: Apne Code Mein Use Karein

### Example 1: Simple Data Fetch

```typescript
import { usePathwayQuery } from '@/hooks/usePathway';

function MyComponent() {
  const { data, isLoading } = usePathwayQuery('/api/data');
  
  if (isLoading) return <div>Loading...</div>;
  
  return <div>{JSON.stringify(data)}</div>;
}
```

### Example 2: Form Submission

```typescript
import { usePathwayMutation } from '@/hooks/usePathway';
import { Button } from '@/components/ui/button';

function MyForm() {
  const mutation = usePathwayMutation('/api/process');
  
  const handleSubmit = () => {
    mutation.mutate({ input: 'my data' });
  };
  
  return (
    <Button onClick={handleSubmit}>
      Submit
    </Button>
  );
}
```

### Example 3: Real-time Updates

```typescript
import { usePathwayStream } from '@/hooks/usePathway';

function LiveData() {
  const { data, isConnected } = usePathwayStream('/api/stream');
  
  return (
    <div>
      <p>Status: {isConnected ? 'Connected' : 'Disconnected'}</p>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
```

## Troubleshooting

### Problem 1: Backend se connect nahi ho raha

**Solution:**
- Check karein ki backend server running hai: `http://localhost:8000`
- Browser console mein CORS errors check karein
- `.env` file mein correct URL hai ya nahi

### Problem 2: CORS Error

**Solution:**
Backend mein CORS middleware add karein (upar FastAPI example mein dikhaya hai)

### Problem 3: Data nahi aa raha

**Solution:**
- Backend logs check karein
- Network tab mein API calls check karein
- Response format verify karein

## Advanced Usage

### Custom Pathway Client

```typescript
import PathwayClient from '@/lib/pathway';

const customClient = new PathwayClient({
  baseUrl: 'https://your-api.com',
  apiKey: 'your-key',
  timeout: 60000
});

const response = await customClient.get('/custom-endpoint');
```

### Error Handling

```typescript
const { data, error } = usePathwayQuery('/api/data');

if (error) {
  console.error('Error:', error.message);
  // Handle error
}
```

## Next Steps

1. ✅ Backend setup complete karein
2. ✅ Frontend test karein
3. ✅ Apne use case ke liye customize karein
4. ✅ Production deployment ke liye environment variables update karein

## Resources

- [Pathway Documentation](https://pathway.com/developers/documentation)
- [React Query Docs](https://tanstack.com/query/latest)
- [FastAPI Docs](https://fastapi.tiangolo.com/)
