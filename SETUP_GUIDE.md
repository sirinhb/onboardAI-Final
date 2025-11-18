# OnboardAI Setup Guide

## Prerequisites
- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- Python (v3.8 or higher)
- pgAdmin (optional but recommended)

## 1. Database Setup

### Install PostgreSQL
1. Download PostgreSQL from https://www.postgresql.org/download/
2. During installation, remember your superuser password
3. Default port is 5432

### Create Database
```sql
-- Connect to PostgreSQL as superuser
CREATE DATABASE onboardai_db;
CREATE USER onboardai_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE onboardai_db TO onboardai_user;
```

### pgAdmin Setup
1. Download pgAdmin from https://www.pgadmin.org/download/
2. Install and launch pgAdmin
3. Add new server:
   - Name: OnboardAI Local
   - Host: localhost
   - Port: 5432
   - Username: onboardai_user
   - Password: your_secure_password
   - Database: onboardai_db

## 2. Environment Variables Setup

Update the `.env` file with your actual values:

### Required Keys to Set:
1. **DATABASE_URL**: Replace with your actual PostgreSQL credentials
   ```
   DATABASE_URL="postgresql://onboardai_user:your_secure_password@localhost:5432/onboardai_db"
   ```

2. **JWT_SECRET**: Generate a strong secret key
   ```bash
   # Generate a random JWT secret
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```

3. **API Keys** (if using AI features):
   - **OPENAI_API_KEY**: Get from https://platform.openai.com/api-keys
   - **HUGGINGFACE_API_KEY**: Get from https://huggingface.co/settings/tokens

## 3. Backend Setup

```bash
cd onboardai-backend

# Install dependencies
npm install

# Generate Prisma client
npm run generate

# Run database migrations
npm run migrate

# Seed the database (optional)
npm run seed

# Start development server
npm run dev
```

## 4. Python RAG Pipeline Setup

```bash
cd onboardai-backend/rag_pipeline

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

## 5. Frontend Setup

```bash
cd onboardAI-Frontend/onboardAI

# Install dependencies
npm install

# Start development server
npm run dev
```

## 6. Verification

### Test Database Connection
```bash
cd onboardai-backend
npm run studio
```
This opens Prisma Studio at http://localhost:5555

### Test API Health
Visit: http://localhost:8080/api/health

### Test Frontend
Visit: http://localhost:5173

## 7. Common Issues & Solutions

### Database Connection Issues
- Ensure PostgreSQL service is running
- Check firewall settings
- Verify credentials in .env file

### Port Conflicts
- Backend: Change PORT in .env
- Frontend: Change port in vite.config.js

### Python Dependencies
- Use virtual environment
- Update pip: `pip install --upgrade pip`
- For Windows: Install Visual Studio Build Tools if needed

## 8. Production Deployment

### Environment Variables for Production
```env
NODE_ENV=production
DATABASE_URL=your_production_database_url
FRONTEND_URL=your_production_frontend_url
JWT_SECRET=your_production_jwt_secret
```

### Security Checklist
- [ ] Change all default passwords
- [ ] Use strong JWT secret
- [ ] Enable HTTPS
- [ ] Set up proper CORS origins
- [ ] Configure rate limiting
- [ ] Set up database backups

## 9. Development Workflow

1. Start PostgreSQL service
2. Run backend: `npm run dev`
3. Run frontend: `npm run dev`
4. Access pgAdmin for database management
5. Use Prisma Studio for data inspection

## 10. Useful Commands

```bash
# Database
npm run migrate        # Run migrations
npm run generate      # Generate Prisma client
npm run studio        # Open Prisma Studio
npm run seed          # Seed database

# Development
npm run dev           # Start with nodemon
npm start            # Start production server

# Python
python rag_rbac_chatbot.py  # Test RAG pipeline
```