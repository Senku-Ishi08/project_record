# Project Record System

## Overview

The **Project Record System** is a comprehensive full-stack application designed for managing and tracking projects with blockchain integration. It enables officials to upload and verify projects while allowing residents to view and access detailed project information. The system features role-based access control, project lifecycle tracking, and secure authentication.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Blockchain:** Ethereum Smart Contracts (Solidity)
- **Authentication:** JWT (JSON Web Tokens)

## Features

- **Project Management:** Create, update, and track projects with detailed information
- **Role-Based Access:** Separate interfaces for officials and residents
- **Project Stage Tracking:** Monitor project lifecycle with status indicators
- **Blockchain Integration:** Immutable project record storage on the blockchain
- **User Verification:** Account verification system for secure access
- **Search & Filter:** Browse and filter projects by various criteria

## Project Fields

### Core Fields

- **Status:** Current approval status of the project (existing field)
- **Project Stage:** 🔵 Ongoing | 🟣 Completed (new tracking field)
- **Start Date:** Project initiation date
- **Target Completion:** Expected project completion date

### Project Stage Options

| Stage | Icon | Meaning |
|-------|------|---------|
| Ongoing | 🔵 | Project is currently in progress |
| Completed | 🟣 | Project has been successfully completed |

## Folder Structure

```
project-record/
├── frontend/                          # React Vite application
│   ├── src/
│   │   ├── components/               # Reusable UI components
│   │   │   └── Navbar.jsx
│   │   ├── pages/                    # Page components
│   │   │   ├── officials/            # Official dashboard pages
│   │   │   │   ├── Dashboard.jsx
│   │   │   │   ├── Login.jsx
│   │   │   │   ├── ProjectUpload.jsx
│   │   │   │   ├── Signup.jsx
│   │   │   │   └── Verification.jsx
│   │   │   └── resident/             # Resident view pages
│   │   │       ├── Home.jsx
│   │   │       ├── ProjectList.jsx
│   │   │       ├── ProjectDetails.jsx
│   │   │       └── About.jsx
│   │   ├── services/                 # API service modules
│   │   │   ├── projectService.js
│   │   │   └── userService.js
│   │   ├── App.jsx
│   │   ├── index.jsx
│   │   └── index.css
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── backend/                           # Express.js API server
│   ├── controllers/                  # Request handlers
│   │   ├── projectController.js
│   │   └── userController.js
│   ├── models/                       # MongoDB schemas
│   │   ├── ProjectModel.js
│   │   └── UserModel.js
│   ├── routes/                       # API route definitions
│   │   ├── projectRoutes.js
│   │   └── userRoutes.js
│   ├── config/                       # Configuration files
│   │   ├── blockchainConfig.js
│   │   ├── db.js
│   │   └── emailConfig.js
│   ├── utils/                        # Utility functions
│   │   ├── blockchain.js             # Blockchain interactions
│   │   └── aiAnalysis.js             # AI analysis functions
│   ├── uploads/                      # File upload directory
│   ├── server.js                     # Express server entry point
│   ├── checkBlockchain.js
│   ├── testBlockchain.js
│   └── package.json
│
├── contracts/                         # Solidity smart contracts
│   ├── ProjectRecord.sol             # Main contract for project records
│   └── Migrations.sol
│
├── build/                             # Compiled contracts
│   └── contracts/
│       ├── ProjectRecord.json
│       └── Migrations.json
│
├── migrations/                        # Truffle migration files
│   ├── 1_initial_migration.js
│   └── 2_initial_migration.js
│
├── truffle-config.js                 # Truffle configuration
├── package.json                      # Root package configuration
└── README.md                         # This file
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager
- Truffle (for smart contract deployment)

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables** (see [Environment Variables](#environment-variables) section)

4. **Start the backend server:**
   ```bash
   npm start
   ```
   The server will run on the specified PORT (default: 5000)

### Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`

### Full Project Setup (Root Level)

1. **Install all dependencies:**
   ```bash
   npm install
   cd backend && npm install && cd ..
   cd frontend && npm install && cd ..
   ```

2. **Deploy Smart Contracts:**
   ```bash
   truffle compile
   truffle migrate
   ```

## Environment Variables

Create a `.env` file in the `backend` directory with the following variables:

```env
# Database Configuration
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority

# Authentication
JWT_SECRET=your_jwt_secret_key_here_make_it_long_and_random

# Server Configuration
PORT=5000
NODE_ENV=development

# Blockchain Configuration
BLOCKCHAIN_NETWORK=http://localhost:8545
CONTRACT_ADDRESS=0x...

# Email Configuration (Optional)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_email_password
```

### Environment Variable Descriptions

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGO_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/db` |
| `JWT_SECRET` | Secret key for JWT signing | `your_random_secret_key_123...` |
| `PORT` | Server port number | `5000` |
| `NODE_ENV` | Environment type | `development` or `production` |
| `BLOCKCHAIN_NETWORK` | Ethereum network endpoint | `http://localhost:8545` |
| `CONTRACT_ADDRESS` | Deployed contract address | `0x...` |

## API Endpoints

### User Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/users/signup` | Register a new user |
| `POST` | `/api/users/login` | User login |
| `POST` | `/api/users/verify` | Verify user account |
| `GET` | `/api/users/profile` | Get current user profile |
| `PUT` | `/api/users/profile` | Update user profile |

### Project Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/projects` | Get all projects |
| `GET` | `/api/projects/:id` | Get project details |
| `POST` | `/api/projects` | Create a new project (officials only) |
| `PUT` | `/api/projects/:id` | Update project information |
| `DELETE` | `/api/projects/:id` | Delete a project |
| `GET` | `/api/projects/stage/:stage` | Filter projects by stage |
| `GET` | `/api/projects/status/:status` | Filter projects by status |

## Usage

### For Officials

1. **Sign Up & Verification:**
   - Navigate to the Officials Signup page
   - Create an account with email and password
   - Verify your account via email verification link
   - Log in to access the dashboard

2. **Upload a Project:**
   - Go to ProjectUpload page
   - Fill in project details:
     - Project name and description
     - Start Date and Target Completion Date
     - Initial Status
     - Upload relevant documents
   - Submit the form to create the project record
   - Project automatically recorded on blockchain

3. **View Dashboard:**
   - Access the Officials Dashboard to see all uploaded projects
   - Monitor project progress and status

### For Residents

1. **Browse Projects:**
   - Navigate to the Home page
   - View featured and recent projects
   - Use filters to search by project stage or status

2. **View Project Details:**
   - Click on any project in the ProjectList
   - View comprehensive project information:
     - Timeline (Start Date → Target Completion)
     - Current Project Stage (🔵 Ongoing or 🟣 Completed)
     - Status and descriptions
     - Related documents

3. **Search & Filter:**
   - Filter projects by:
     - Project Stage (Ongoing/Completed)
     - Status
     - Date range
     - Keywords

## Database Schema

### Project Model

```javascript
{
  _id: ObjectId,
  projectName: String,
  description: String,
  startDate: Date,
  targetCompletion: Date,
  status: String,              // Existing field: 'pending', 'approved', 'rejected'
  projectStage: String,         // New field: 'Ongoing' or 'Completed'
  location: String,
  budget: Number,
  documents: [String],
  uploadedBy: ObjectId,         // Reference to User
  blockchainHash: String,       // Hash of blockchain transaction
  createdAt: Date,
  updatedAt: Date
}
```

### Project Stage Field

The `projectStage` field has been added to track the project lifecycle:

- **🔵 Ongoing:** Project is currently in progress. Used for projects that have started and are actively being worked on.
- **🟣 Completed:** Project has finished. All milestones achieved and work completed.

This field complements the existing `status` field:
- `status`: Approval/verification state (pending, approved, rejected)
- `projectStage`: Project lifecycle state (Ongoing, Completed)

### User Model

```javascript
{
  _id: ObjectId,
  email: String,
  password: String,             // Hashed
  firstName: String,
  lastName: String,
  role: String,                 // 'official' or 'resident'
  isVerified: Boolean,
  verificationToken: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Running the Project

### Development Mode

**Start Backend Server:**
```bash
cd backend
npm start
```

**Start Frontend Development Server:**
```bash
cd frontend
npm run dev
```

**Start Both Simultaneously (from root):**
```bash
npm run dev
```
(Requires a script configured in root `package.json`)

### Production Mode

**Build Frontend:**
```bash
cd frontend
npm run build
```

**Start Backend in Production:**
```bash
cd backend
NODE_ENV=production npm start
```

### Smart Contract Deployment

```bash
# Compile contracts
truffle compile

# Deploy to local network
truffle migrate

# Deploy to specific network
truffle migrate --network <network_name>
```

## Testing

### Test Blockchain Integration:
```bash
cd backend
npm run test:blockchain
```

### Check Blockchain Status:
```bash
cd backend
npm run check:blockchain
```

## Troubleshooting

- **MongoDB Connection Error:** Verify `MONGO_URI` in `.env` file and ensure MongoDB is running
- **Port Already in Use:** Change the `PORT` variable or kill the process using that port
- **Smart Contract Deployment Failed:** Ensure Ethereum network is running and accessible
- **JWT Authentication Error:** Check that `JWT_SECRET` is set correctly in `.env`

## Contributing

1. Create a feature branch
2. Make your changes
3. Commit with clear messages
4. Push to the repository
5. Create a pull request

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Support

For issues, questions, or suggestions, please open an issue in the repository.

---

**Last Updated:** February 2026
