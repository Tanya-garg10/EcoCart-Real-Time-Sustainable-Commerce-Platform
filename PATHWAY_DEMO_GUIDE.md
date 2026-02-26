# 🎮 Pathway Demo Page - User Guide

## 📍 Location
```
http://localhost:8080/pathway
```

## 🎯 Kya Kya Kar Sakte Hain?

### Card 1: Data Query ✅

**Kya Hai:**
Backend se data fetch karta hai

**Kaise Use Karein:**
1. Page load hote hi automatically data aa jayega
2. "Refresh Data" button click karein manually refresh ke liye
3. JSON format mein data dikhega

**Kya Dikhega:**
- Items list
- Products list (12 products)
- Stats (total requests, last updated time)

**Example Output:**
```json
{
  "success": true,
  "data": {
    "items": [...],
    "products": [...],
    "stats": {
      "total_requests": 10,
      "last_updated": "2026-02-26T..."
    }
  }
}
```

---

### Card 2: Data Processing 🔄

**Kya Hai:**
Aapka input process karta hai (uppercase + analytics)

**Kaise Use Karein:**
1. Input field mein kuch type karein
2. "Process" button click karein
3. Result dikhega

**Example Inputs:**

**Simple Text:**
```
hello world
```
**Result:**
```json
{
  "original": "hello world",
  "processed": "HELLO WORLD",
  "length": 11,
  "word_count": 2
}
```

**Long Text:**
```
EcoCart is making sustainability verifiable through blockchain technology
```
**Result:**
```json
{
  "original": "EcoCart is making...",
  "processed": "ECOCART IS MAKING...",
  "length": 72,
  "word_count": 8
}
```

**Hindi Text:**
```
pathway framework bahut achha hai
```
**Result:**
```json
{
  "original": "pathway framework bahut achha hai",
  "processed": "PATHWAY FRAMEWORK BAHUT ACHHA HAI",
  "length": 34,
  "word_count": 5
}
```

**Special Characters:**
```
Hello! How are you? 123 @#$
```
**Result:**
```json
{
  "original": "Hello! How are you? 123 @#$",
  "processed": "HELLO! HOW ARE YOU? 123 @#$",
  "length": 27,
  "word_count": 5
}
```

---

### Card 3: Real-time Stream 📡

**Kya Hai:**
Live updates har 2 seconds mein

**Kaise Use Karein:**
1. Page load hote hi automatically connect hoga
2. Connection status badge dikhega (Connected/Disconnected)
3. Har 2 seconds mein naya data aayega

**Kya Dikhega:**
```json
{
  "count": 42,
  "timestamp": "2026-02-26T22:45:30",
  "random": 87,
  "message": "Update #42"
}
```

**Features:**
- Auto-incrementing counter
- Current timestamp
- Random number (1-100)
- Update message

**Connection Status:**
- 🟢 **Connected** - Green badge, data aa raha hai
- 🔴 **Disconnected** - Gray badge, connection issue

---

## 🎨 Visual Guide

```
┌─────────────────────────────────────────────────┐
│  Pathway Framework Integration                  │
│  Real-time data processing with Pathway         │
├─────────────────────────────────────────────────┤
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │  📊 Data Query                          │   │
│  │  ┌─────────────────────────────────┐    │   │
│  │  │  {                              │    │   │
│  │  │    "success": true,             │    │   │
│  │  │    "data": {...}                │    │   │
│  │  │  }                              │    │   │
│  │  └─────────────────────────────────┘    │   │
│  │  [Refresh Data] ← Click karein          │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │  🔄 Data Processing                     │   │
│  │  ┌──────────────────┐  ┌────────────┐  │   │
│  │  │ Type here...     │  │ [Process]  │  │   │
│  │  └──────────────────┘  └────────────┘  │   │
│  │  ↓ Result dikhega                      │   │
│  │  Success! Result: {...}                │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │  📡 Real-time Stream  [🟢 Connected]   │   │
│  │  ┌─────────────────────────────────┐    │   │
│  │  │  Count: 42                      │    │   │
│  │  │  Random: 87                     │    │   │
│  │  │  Message: Update #42            │    │   │
│  │  │  Time: 2026-02-26T...           │    │   │
│  │  └─────────────────────────────────┘    │   │
│  │  ↑ Har 2 seconds mein update           │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
└─────────────────────────────────────────────────┘
```

---

## 💡 Use Cases

### 1. Testing Backend Connection
```
1. Open /pathway page
2. Check if data loads
3. Click "Refresh Data"
4. Verify response
```

### 2. Testing Data Processing
```
1. Type: "test message"
2. Click "Process"
3. See uppercase result
4. Check word count
```

### 3. Testing Real-time Updates
```
1. Watch the stream card
2. See counter increment
3. See random numbers change
4. Verify timestamp updates
```

---

## 🔧 Troubleshooting

### Data Query Not Working?
**Check:**
- Backend running hai? (http://localhost:8000)
- Console mein errors?
- Network tab mein request successful?

**Fix:**
```bash
# Backend restart karein
py pathway_server.py
```

### Data Processing Empty Result?
**Reason:**
Input field empty hai

**Fix:**
Kuch type karein phir "Process" click karein

### Stream Disconnected?
**Check:**
- Backend running hai?
- Browser console mein errors?

**Fix:**
```bash
# Backend restart karein
py pathway_server.py

# Page refresh karein
F5 or Ctrl+R
```

---

## 🎯 Fun Things to Try

### 1. Long Text Processing
```
Type a long paragraph and see how it processes
```

### 2. Special Characters
```
Try: !@#$%^&*()_+-=[]{}|;:',.<>?
```

### 3. Multiple Languages
```
English: Hello World
Hindi: नमस्ते दुनिया
Emoji: 🌍🌱♻️
```

### 4. Watch Stream Counter
```
Leave page open and watch counter go up
Every 2 seconds = new update
```

### 5. Rapid Refresh
```
Click "Refresh Data" multiple times
See total_requests count increase
```

---

## 📊 What's Happening Behind the Scenes

### Data Query
```
Frontend → GET /api/data → Backend
Backend → Process → JSON Response
Frontend → Display → You see it!
```

### Data Processing
```
You type → Click Process
Frontend → POST /api/process → Backend
Backend → Uppercase + Count → Response
Frontend → Show Result → You see it!
```

### Real-time Stream
```
Frontend → Connect to /api/stream
Backend → Send data every 2s
Frontend → Update UI automatically
You → See live updates!
```

---

## 🎊 Summary

**3 Cards = 3 Features:**

1. **Data Query** - Fetch data from backend
2. **Data Processing** - Process your input
3. **Real-time Stream** - Live updates

**All Working!** ✅

**Try It Now:**
```
http://localhost:8080/pathway
```

**Have Fun! 🚀**
