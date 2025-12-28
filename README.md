# BeyondChats – Full Stack Web Developer Intern Assignment

## Overview
This project is developed as part of the assignment for the Full Stack Web Developer Intern role at BeyondChats.

The application scrapes blog articles from BeyondChats, stores them in a database, enhances them using AI-based rewriting logic, and displays both original and updated articles in a React frontend.

---

## Tech Stack
- Backend: Node.js, Express.js
- Database: MongoDB
- Web Scraping: Axios, Cheerio
- AI Processing: Script-based article enhancement
- Frontend: React.js
- Version Control: GitHub

---

## Project Phases

### Phase 1: Scraping & Backend APIs
- Scraped the 5 oldest articles from BeyondChats blogs
- Stored articles in MongoDB
- Created CRUD APIs using Express.js

### Phase 2: AI-based Article Enhancement
- Fetched articles using backend APIs
- Enhanced article content using AI-based rewriting logic
- Added reference links
- Stored updated articles back into MongoDB

### Phase 3: Frontend Application
- Built a React-based frontend
- Displayed original and updated articles
- Added reference links
- Responsive and clean UI

---

## Architecture / Data Flow
Scraper → MongoDB → Express APIs → AI Script → Updated Articles → React Frontend

---

## Local Setup Instructions

### Backend
```bash
cd backend
npm install
node server.js
