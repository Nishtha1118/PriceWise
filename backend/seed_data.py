
from database import SessionLocal
from models import Product

db = SessionLocal()

products = [
    Product(
        name="Nike Air Max Shoes",
        category="Footwear",
        description="Nike sports shoes"
    ),
    Product(
        name="Adidas Running Shoes",
        category="Footwear",
        description="Adidas running shoes"
    ),
    Product(
        name="Samsung Galaxy S24",
        category="Electronics",
        description="Samsung smartphone"
    )
]

try:
    for product in products:
        existing = db.query(Product).filter(
            Product.name == product.name
        ).first()

        if not existing:
            db.add(product)

    db.commit()
    print("Sample products added successfully!")

except Exception as e:
    db.rollback()
    print("Error:", e)

finally:
    db.close()
