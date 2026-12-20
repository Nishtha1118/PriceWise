from database import SessionLocal
from models import Product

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
    db = SessionLocal()

    try:
        products = db.query(Product).all()

        return {
            "message": "Products fetched from MySQL",
            "total_products": len(products),
            "products": [
                {
                    "id": product.id,
                    "name": product.name,
                    "category": product.category,
                    "description": product.description
                }
                for product in products
            ]
        }

    finally:
        db.close()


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
