## 🚀 Day 3 – Backend Development

### 📌 Overview
Developed the PriceWise backend using Python and FastAPI. Implemented REST APIs for retrieving products, searching products by name, and filtering products by category.

### 🛠️ Technologies Used
- Python
- FastAPI
- Uvicorn
- JavaScript
- HTML5
- CSS3

### ✅ Tasks Completed
- [x] Set up Python virtual environment.
- [x] Installed FastAPI and Uvicorn.
- [x] Created the FastAPI backend application.
- [x] Configured CORS for frontend-backend communication.
- [x] Implemented Home API.
- [x] Implemented Health Check API.
- [x] Implemented Products API.
- [x] Implemented Product Search API.
- [x] Implemented Category Filter API.
- [x] Connected frontend with FastAPI backend.
- [x] Tested APIs using Swagger UI.

### 🔗 API Endpoints

| HTTP Method | Endpoint | Functionality |
|:---|:---|:---|
| GET | `/` | Backend welcome message |
| GET | `/health` | Check backend health |
| GET | `/products` | Retrieve all products |
| GET | `/products/search?name=Nike` | Search products |
| GET | `/products/category/Footwear` | Filter by category |

### ▶️ How to Run the Backend

**Step 1: Activate virtual environment**

```bash
.venv\Scripts\activate
```

**Step 2: Navigate to backend**

```bash
cd backend
```

**Step 3: Start FastAPI server**

```bash
python -m uvicorn main:app --reload
```

**Step 4: Open API documentation**

http://127.0.0.1:8000/docs

### 📊 Current Project Status

- Frontend and backend successfully connected.
- Product information fetched through FastAPI.
- Product search and category filtering APIs implemented.
- Currently using sample product data and prices.

> **Note:** Live retailer prices and product information will be integrated using authorised APIs or affiliate data feeds in future development stages.

### 🔜 Upcoming Tasks – Day 4
- MySQL database setup.
- Connect MySQL with FastAPI.
- Create product database tables.
- Store and retrieve product information from the database.

---

**PriceWise – Shop Smart. Save More.**