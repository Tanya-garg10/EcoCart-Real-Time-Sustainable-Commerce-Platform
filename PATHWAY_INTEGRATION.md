# Pathway Framework Integration

Yeh project mein Pathway framework ko integrate kiya gaya hai for real-time data processing.

## Setup

### 1. Environment Variables

`.env` file create karein aur Pathway backend configuration add karein:

```bash
VITE_PATHWAY_API_URL=http://localhost:8000
VITE_PATHWAY_API_KEY=your_api_key_here
```

### 2. Backend Setup (Python)

Pathway backend setup karne ke liye:

```bash
pip install pathway
```

Example Pathway server (`pathway_server.py`):

```python
import pathway as pw
from pathway.xpacks.llm import embedders, llms, parsers, splitters
from pathway.xpacks.llm.vector_store import VectorStoreServer

# Configure your Pathway pipeline
class InputSchema(pw.Schema):
    data: str

# Create data source
input_data = pw.io.http.rest_connector(
    host="0.0.0.0",
    port=8000,
    schema=InputSchema,
)

# Process data
processed = input_data.select(
    result=pw.apply(lambda x: x.upper(), pw.this.data)
)

# Output results
pw.io.http.rest_connector(
    host="0.0.0.0",
    port=8000,
    route="/api/data",
    schema=processed,
)

# Run the pipeline
pw.run()
```

## Usage

### 1. Query Data

```typescript
import { usePathwayQuery } from '@/hooks/usePathway';

const { data, isLoading, error } = usePathwayQuery('/api/data');
```

### 2. Send Data (Mutation)

```typescript
import { usePathwayMutation } from '@/hooks/usePathway';

const mutation = usePathwayMutation('/api/process');

mutation.mutate({ input: 'your data' });
```

### 3. Real-time Streaming

```typescript
import { usePathwayStream } from '@/hooks/usePathway';

const { data, isConnected } = usePathwayStream('/api/stream');
```

## Features

- ✅ REST API integration
- ✅ Real-time data streaming
- ✅ React Query integration for caching
- ✅ TypeScript support
- ✅ Error handling
- ✅ Automatic reconnection

## Demo Page

`/pathway` route par demo page available hai jahan aap:
- Data fetch kar sakte hain
- Data process kar sakte hain
- Real-time updates dekh sakte hain

## File Structure

```
src/
├── lib/
│   └── pathway.ts          # Core Pathway client
├── hooks/
│   └── usePathway.ts       # React hooks
└── pages/
    └── PathwayDemo.tsx     # Demo page
```

## API Reference

### PathwayClient

```typescript
const client = new PathwayClient({
  baseUrl: 'http://localhost:8000',
  apiKey: 'your_api_key',
  timeout: 30000
});

// GET request
await client.get('/api/data');

// POST request
await client.post('/api/process', { data: 'value' });

// Streaming
client.stream('/api/stream', (data) => {
  console.log('New data:', data);
});
```

## Troubleshooting

### Connection Issues

Agar backend se connect nahi ho raha:
1. Check karein ki Pathway server running hai
2. `.env` file mein correct URL hai
3. CORS properly configured hai backend par

### Type Errors

Generic types use karein for better type safety:

```typescript
interface MyData {
  id: string;
  value: number;
}

const { data } = usePathwayQuery<MyData>('/api/data');
```
