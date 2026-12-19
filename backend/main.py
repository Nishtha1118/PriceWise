
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="PriceWise API",
    description="Backend API for the PriceWise price comparison platform",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5500"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "Welcome to PriceWise API!",
        "status": "Backend is running"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.get("/products")
def get_products():
    return {
        "message": "Product API is working",
        "products": [
            {
                "id": 1,
                "name": "Nike Air Max Shoes",
                "category": "Footwear",
                "prices": {
                    "Amazon": 3499,
                    "Flipkart": 3199,
                    "Myntra": 2899,
                    "AJIO": 2699
                }
            },
            {
                "id": 2,
                "name": "Adidas Running Shoes",
                "category": "Footwear",
                "prices": {
                    "Amazon": 2999,
                    "Flipkart": 2799,
                    "Myntra": 2599,
                    "AJIO": 2699
                }
            }
        ]
    }

@app.get("/products/search")
def search_products(name: str):
    results = [
        product for product in get_products()["products"]
        if name.lower() in product["name"].lower()
    ]

    return {
        "search": name,
        "total_results": len(results),
        "products": results
    }

@app.get("/products/category/{category}")
def get_products_by_category(category: str):
    results = [
        product for product in get_products()["products"]
        if product["category"].lower() == category.lower()
    ]

    return {
        "category": category,
        "total_results": len(results),
        "products": results
    }
