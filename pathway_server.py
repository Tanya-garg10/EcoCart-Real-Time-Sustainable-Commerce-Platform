"""
Simple Pathway Backend Server
Run: python pathway_server.py
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn
from datetime import datetime
import random

app = FastAPI(title="Pathway API Server")

# CORS configuration - Frontend ke liye
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # Vite dev server
        "http://localhost:8080",  # Vite alternative port
        "http://localhost:3000",  # Alternative port
        "http://127.0.0.1:5173",
        "http://127.0.0.1:8080",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request/Response Models
class ProcessRequest(BaseModel):
    input: str

class ProcessResponse(BaseModel):
    original: str
    processed: str
    length: int
    timestamp: str

# In-memory data store
data_store = {
    "items": [
        {"id": 1, "name": "Item 1", "score": 85},
        {"id": 2, "name": "Item 2", "score": 92},
        {"id": 3, "name": "Item 3", "score": 78},
    ],
    "products": [
        {"id": 1, "name": "Bamboo Water Bottle", "artisan": "GreenCraft Co.", "score": 92, "price": "$24", "category": "Kitchen", "rating": 4.8, "inStock": True},
        {"id": 2, "name": "Organic Cotton Tote", "artisan": "EarthWeave", "score": 87, "price": "$18", "category": "Fashion", "rating": 4.6, "inStock": True},
        {"id": 3, "name": "Recycled Glass Jar Set", "artisan": "ReVive Studio", "score": 95, "price": "$32", "category": "Kitchen", "rating": 4.9, "inStock": True},
        {"id": 4, "name": "Hemp Face Towel", "artisan": "NaturaSoft", "score": 88, "price": "$12", "category": "Personal Care", "rating": 4.5, "inStock": True},
        {"id": 5, "name": "Beeswax Food Wraps", "artisan": "BeeGreen", "score": 91, "price": "$15", "category": "Food", "rating": 4.7, "inStock": True},
        {"id": 6, "name": "Coconut Bowl Set", "artisan": "IslandCraft", "score": 84, "price": "$28", "category": "Kitchen", "rating": 4.4, "inStock": False},
        {"id": 7, "name": "Jute Storage Basket", "artisan": "FiberArts", "score": 79, "price": "$22", "category": "Home", "rating": 4.3, "inStock": True},
        {"id": 8, "name": "Plant-based Soap Bar", "artisan": "PureRoot", "score": 93, "price": "$8", "category": "Personal Care", "rating": 4.8, "inStock": True},
        {"id": 9, "name": "Upcycled Denim Jacket", "artisan": "ReThread", "score": 86, "price": "$65", "category": "Fashion", "rating": 4.6, "inStock": True},
        {"id": 10, "name": "Cork Yoga Mat", "artisan": "ZenEarth", "score": 90, "price": "$45", "category": "Personal Care", "rating": 4.7, "inStock": True},
        {"id": 11, "name": "Recycled Paper Notebook", "artisan": "EcoWrite", "score": 82, "price": "$14", "category": "Home", "rating": 4.4, "inStock": True},
        {"id": 12, "name": "Organic Honey Jar", "artisan": "BeeHive Co.", "score": 94, "price": "$16", "category": "Food", "rating": 4.9, "inStock": True},
    ],
    "stats": {
        "total_requests": 0,
        "last_updated": datetime.now().isoformat()
    }
}

@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "status": "running",
        "message": "Pathway API Server is running!",
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/data")
async def get_data():
    """Get sample data"""
    data_store["stats"]["total_requests"] += 1
    data_store["stats"]["last_updated"] = datetime.now().isoformat()
    
    return {
        "success": True,
        "data": data_store,
        "timestamp": datetime.now().isoformat()
    }

@app.post("/api/process")
async def process_data(request: ProcessRequest):
    """Process input data"""
    try:
        original = request.input
        processed = original.upper()  # Simple processing
        
        # Add some analytics
        word_count = len(original.split())
        char_count = len(original)
        
        return {
            "success": True,
            "result": {
                "original": original,
                "processed": processed,
                "length": char_count,
                "word_count": word_count,
                "timestamp": datetime.now().isoformat()
            }
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/api/random")
async def get_random_data():
    """Get random data - useful for testing"""
    return {
        "success": True,
        "data": {
            "random_number": random.randint(1, 100),
            "random_float": round(random.random() * 100, 2),
            "timestamp": datetime.now().isoformat()
        }
    }

@app.get("/api/products")
async def get_products(category: str = None, search: str = None):
    """Get all products with optional filtering"""
    products = data_store["products"].copy()
    
    # Filter by category
    if category and category != "All":
        products = [p for p in products if p["category"] == category]
    
    # Filter by search
    if search:
        search_lower = search.lower()
        products = [p for p in products if search_lower in p["name"].lower() or search_lower in p["artisan"].lower()]
    
    return {
        "success": True,
        "data": products,
        "total": len(products),
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/products/{product_id}")
async def get_product(product_id: int):
    """Get single product by ID"""
    product = next((p for p in data_store["products"] if p["id"] == product_id), None)
    
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    return {
        "success": True,
        "data": product,
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/dashboard/stats")
async def get_dashboard_stats():
    """Get user dashboard statistics"""
    return {
        "success": True,
        "data": {
            "impact": {
                "co2_reduced": {"value": "127 kg", "change": "+18%"},
                "trees_equivalent": {"value": "6.2", "change": "+2 this month"},
                "waste_diverted": {"value": "34 kg", "change": "+12%"},
                "water_saved": {"value": "2,400 L", "change": "+8%"}
            },
            "monthly_co2": [
                {"month": "Sep", "co2": 12},
                {"month": "Oct", "co2": 18},
                {"month": "Nov", "co2": 24},
                {"month": "Dec", "co2": 20},
                {"month": "Jan", "co2": 32},
                {"month": "Feb", "co2": 38 + random.randint(-5, 5)}  # Dynamic data
            ],
            "weekly_points": [
                {"day": "Mon", "pts": 30 + random.randint(-10, 10)},
                {"day": "Tue", "pts": 45 + random.randint(-10, 10)},
                {"day": "Wed", "pts": 20 + random.randint(-10, 10)},
                {"day": "Thu", "pts": 60 + random.randint(-10, 10)},
                {"day": "Fri", "pts": 35 + random.randint(-10, 10)},
                {"day": "Sat", "pts": 80 + random.randint(-10, 10)},
                {"day": "Sun", "pts": 55 + random.randint(-10, 10)}
            ],
            "total_points": 325 + random.randint(-20, 50),
            "recent_activities": [
                {"action": "Purchased Organic Cotton Tote", "pts": "+45 pts", "time": "2 hours ago", "icon": "🛍️"},
                {"action": "Returned packaging for recycling", "pts": "+20 pts", "time": "Yesterday", "icon": "♻️"},
                {"action": "Scanned & verified Bamboo Bottle", "pts": "+10 pts", "time": "2 days ago", "icon": "📱"},
                {"action": "Supported local artisan — EarthWeave", "pts": "+30 pts", "time": "3 days ago", "icon": "🤝"}
            ]
        },
        "timestamp": datetime.now().isoformat()
    }

@app.post("/api/items")
async def add_item(name: str, score: int):
    """Add new item to data store"""
    new_id = max([item["id"] for item in data_store["items"]]) + 1
    new_item = {"id": new_id, "name": name, "score": score}
    data_store["items"].append(new_item)
    
    return {
        "success": True,
        "message": "Item added successfully",
        "item": new_item
    }

@app.delete("/api/items/{item_id}")
async def delete_item(item_id: int):
    """Delete item from data store"""
    data_store["items"] = [
        item for item in data_store["items"] 
        if item["id"] != item_id
    ]
    
    return {
        "success": True,
        "message": f"Item {item_id} deleted"
    }

# Server-Sent Events for streaming (optional)
@app.get("/api/stream")
async def stream_data():
    """Stream real-time data"""
    from fastapi.responses import StreamingResponse
    import asyncio
    import json
    
    async def event_generator():
        count = 0
        while True:
            count += 1
            data = {
                "count": count,
                "timestamp": datetime.now().isoformat(),
                "random": random.randint(1, 100),
                "message": f"Update #{count}"
            }
            # Proper SSE format
            yield f"data: {json.dumps(data)}\n\n"
            await asyncio.sleep(2)  # Update every 2 seconds
    
    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no"
        }
    )

if __name__ == "__main__":
    print("🚀 Starting Pathway API Server...")
    print("📍 Server running at: http://localhost:8000")
    print("📖 API Docs: http://localhost:8000/docs")
    print("🔄 Frontend URL: http://localhost:5173/pathway")
    print("\n✨ Ready to accept requests!\n")
    
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=8000,
        log_level="info"
    )
