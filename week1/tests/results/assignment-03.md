# Assignment 03 - test results

Endpoint: `POST localhost:3003/career/analyze`

## Backend, Node.js skills

Request:
```json
{
  "targetRole": "Backend Developer",
  "currentSkills": [
    "JavaScript",
    "Node.js",
    "Express",
    "MongoDB"
  ],
  "experienceLevel": "Fresher",
  "location": "India"
}
```

HTTP 200
```
1. Current market requirements (from search)
Based on recent job and internship postings for Node.js / Backend Developer fresher roles in India, the core technical expectations consistently include:
- Core Languages & Frameworks: JavaScript (ES6+), Node.js, and Express.js.
- Databases: NoSQL (MongoDB / Mongoose) alongside expectations for a relational database like PostgreSQL or MySQL.
- API Development: Strong understanding of RESTful API design principles and JSON handling.
- Version Control & Collaboration: Git and GitHub workflows.
- Additional frequently requested skills: Basic authentication (JWT, Sessions), environment handling, deployment platforms (Render, Vercel, Railway), and occasionally TypeScript or basic Docker/Cloud knowledge.
*(Note: A small set of search results does not represent the entire Indian job market, but these patterns consistently appear across entry-level listings).*

2. Your existing strengths
- JavaScript fundamentals
- Node.js runtime environment
- Express.js framework
- MongoDB database management

3. Skill gaps and priorities (high / medium / low)
- High Priority: Relational databases (SQL / PostgreSQL), RESTful API best practices (error handling, validation), and Git/GitHub collaboration tools.
- Medium Priority: Authentication & Security (JWT, hashing passwords with bcrypt), and basic deployment/hosting (Render/Railway).
- Low Priority: TypeScript, Docker, and advanced caching (Redis).

4. Learning roadmap (week by week)
- Week 1: Git, GitHub, and Advanced REST APIs
  - Master Git commands (commit, branch, merge, pull requests).
  - Build robust RESTful APIs in Express with proper HTTP status codes, request validation (e.g., using Joi or Express-Validator), and centralized error handling middleware.
- Week 2: SQL Basics & Database Integration
  - Learn relational database fundamentals (PostgreSQL or MySQL).
  - Understand tables, primary/foreign keys, joins, and basic queries.
  - Connect a Node.js app to a SQL database using an ORM like Prisma or Sequelize alongside your existing MongoDB knowledge.
- Week 3: Authentication, Security & Environment Management
  - Implement user authentication using JSON Web Tokens (JWT) and secure password hashing with bcrypt.
  - Manage environment variables securely (`dotenv`) and protect routes with authentication middleware.
- Week 4: Testing, Documentation & Deployment
  - Write basic API tests using tools like Postman or Jest.
  - Document your API endpoints cleanly (Markdown or Postman docs).
  - Deploy your backend application to a cloud hosting provider (such as Render or Railway) connected to cloud-hosted databases.

5. Project recommendations (2-3 projects)
- Project 1: Advanced E-Commerce or Task Management REST API
  - Build a comprehensive backend featuring user registration/login (JWT authentication), role-based access control (Admin vs. User), pagination, filtering, and robust error handling using Node, Express, and MongoDB.
- Project 2: Blog or Finance Tracker API with PostgreSQL
  - Create a backend that utilizes a relational database (PostgreSQL with Prisma) to handle structured relationships (e.g., Users have many Posts/Transactions, Categories belong to items), including complex SQL joins and aggregation queries.

6. Sources (URLs from the search results)
- https://www.placementindia.com/job-search/mongodb-fresher-jobs.htm
- https://myinternships.in/fresher-jobs/node-js-developer-fresher
- https://myinternships.in/explore/backend-developer-jobs-for-freshers
- https://www.shine.com/jobs/nodejs-backend-developer/chicmic-studios/18393590
- https://cutshort.io/jobs/mongoose-jobs-in-delhi-ncr-gurgaon-noida?view=job
```

## Frontend, React skills

Request:
```json
{
  "targetRole": "Frontend Developer",
  "currentSkills": [
    "HTML",
    "CSS",
    "React"
  ],
  "experienceLevel": "Fresher",
  "location": "Bengaluru, India"
}
```

HTTP 200
```
1. Current market requirements (from search)
Based on current job postings and listings for Frontend Developers in Bengaluru, employers look for a solid foundation in core web technologies and frameworks. Repeatedly emphasized technical requirements include:
- Strong command of JavaScript (ES6+ features, closures, promises, asynchronous programming) and TypeScript as a valued plus.
- Proficiency in React.js (Functional components, Hooks, and Component lifecycle).
- Solid fundamentals in HTML5, CSS3, Flexbox, Grid, and responsive web design.
- Ability to integrate with RESTful APIs.
- Familiarity with version control systems (Git) and modern build/bundling tools (Vite, Webpack).
- Good-to-have or preferred skills frequently mentioned include UI libraries (Material-UI, Tailwind, or Bootstrap), state management (Redux), testing fundamentals, and basic Agile/CI-CD awareness.
(Note: A limited sample of job listings does not represent the entire Bengaluru job market, but reflects current active patterns).

2. Your existing strengths
- HTML and CSS (matching the layout and styling requirements).
- React (matching the primary framework demanded by most entry-level tech roles in Bengaluru).

3. Skill gaps and priorities (high / medium / low)
- High priority: JavaScript ES6+ core concepts (closures, asynchronous JS, array methods) and RESTful API integration.
- Medium priority: TypeScript basics and modern State Management (Context API / Redux).
- Low priority: Advanced build tools (Vite/Webpack configuration) and unit testing libraries (Jest/RTL).

4. Learning roadmap (week by week)
- Week 1: Advanced JavaScript & Asynchronous JS
  - Focus: ES6+ syntax, destructuring, arrow functions, promises, async/await, and array manipulation methods (map, filter, reduce).
  - Practice: Build small vanilla JavaScript utility scripts or logic-driven components.
- Week 2: React Deep Dive & API Integration
  - Focus: Master React Hooks (`useState`, `useEffect`, `useRef`, custom hooks), component lifecycle, and fetching data from RESTful APIs using `fetch` or `axios`.
  - Practice: Connect a public API (like OpenWeather or GitHub users) to a functional React dashboard.
- Week 3: TypeScript Basics & State Management
  - Focus: Integrating TypeScript with React components, typing props and state, and understanding global state management (Context API or Redux Toolkit).
  - Practice: Convert a plain JavaScript React app into a TypeScript-safe React app.
- Week 4: Version Control, Tooling & Portfolio Polish
  - Focus: Git workflows (branching, merging, pull requests), building with Vite, and deploying projects via Vercel or GitHub Pages.
  - Practice: Clean up codebases, write clear README files, and prepare your project repository for recruiters.

5. Project recommendations (2-3 projects)
- Project 1: Dynamic Dashboard with REST API Integration
  - Description: Build a data visualization or tracker app (e.g., Crypto tracker, Job search aggregator, or Weather app) that fetches live data from a public REST API, includes search/filter functionalities, and uses React Hooks with responsive CSS/Flexbox layouts.
- Project 2: E-Commerce Storefront or Task Management App in TypeScript
  - Description: Build a feature-complete product catalog or Kanban board using React and TypeScript. Implement global state management (Context API or Redux Toolkit) for managing cart items or tasks, and ensure fully responsive design across devices.

6. Sources (URLs from the search results)
- https://www.prosculpt.ai/jobs/frontend-developer/bangalore
- https://www.placementindia.com/job-search/front-end-web-developer-fresher-jobs-in-bangalore.htm
- https://cutshort.io/jobs/frontend-developer-jobs-in-bangalore-bengaluru
- https://in.indeed.com/q-front-end-developer-fresher-l-bengaluru,-karnataka-jobs.html
- https://newgrad.in/apply-now/consultant-front-end-developer-hiring-at-nference-fresher-jobs-2025
```

## AI Engineer, no AI skills

Request:
```json
{
  "targetRole": "AI Engineer",
  "currentSkills": [],
  "experienceLevel": "Student",
  "location": "India"
}
```

HTTP 200
```
1. Current market requirements (from search)
Based on recent job market data and technical postings in India for AI Engineers, the core requirements consistently include:
- Programming Languages: Python is mandatory (appearing in nearly all requirements), along with foundational SQL for data handling.
- ML/Deep Learning Frameworks: Scikit-learn, TensorFlow, and PyTorch.
- Core AI Domains: Natural Language Processing (NLP using HuggingFace, BERT, or LLMs) and Computer Vision basics.
- Cloud & MLOps (Intermediate/Advanced requirement): Platforms like AWS SageMaker or Google Cloud AI, and containerization tools like Docker.
- Note: A few search results and job boards do not represent the entire national market, but they clearly outline the primary technical filter keywords used by recruiters.

2. Your existing strengths
- As a complete beginner student, you bring a clean slate, high adaptability, and the motivation to build foundational competencies from scratch without unlearning bad habits.

3. Skill gaps and priorities (high / medium / low)
- High Priority: Python programming, data structures, SQL, basic mathematics (linear algebra and statistics), and Scikit-learn.
- Medium Priority: Deep learning frameworks (PyTorch/TensorFlow) and working with pre-trained LLM/NLP APIs (HuggingFace).
- Low Priority (for the first month): Cloud deployment (AWS SageMaker), advanced MLOps (Kubernetes), and big data clusters—these require solid foundational knowledge first.

4. Learning roadmap (week by week)
- Week 1: Python Fundamentals. Learn syntax, variables, loops, functions, lists, dictionaries, and object-oriented programming basics. Practice basic problem-solving scripts.
- Week 2: Data Handling & SQL. Learn NumPy and Pandas libraries in Python for data manipulation, and master basic SQL queries (SELECT, JOIN, GROUP BY).
- Week 3: Introduction to Machine Learning. Learn basic statistics/probability concepts and build your first supervised learning models using Scikit-learn (e.g., linear regression, classification).
- Week 4: Applied AI & APIs. Explore basic Natural Language Processing by integrating pre-trained models or LLM APIs (like HuggingFace or OpenAI APIs) to build a simple smart application.

5. Project recommendations (2-3 projects)
- Project 1 (Beginner): A Python CLI-based expense tracker or simple data analysis script using Pandas on a public CSV dataset from Kaggle.
- Project 2 (Intermediate): A House Price Prediction or Customer Churn Prediction model using Scikit-learn, with a clean GitHub repository and README documentation.
- Project 3 (Applied AI): A simple text-summarization or question-answering tool using Python and a free pre-trained HuggingFace pipeline.

6. Sources (URLs from the search results)
- https://aiexpertsreview.com/ai-engineer-job-in-india-salary-requirements-career-path
- https://jobpulse.in/ai-engineer-jobs-2025
- https://www.jobpulse.in/ai-engineer-jobs-2025
- https://findainaukri.com/blog/top-15-ai-job-skills-in-india-2025-guide
- https://www.scaler.com/topics/how-to-become-ai-engineer
```

## Different location + bonus weeks

Request:
```json
{
  "targetRole": "Backend Developer",
  "currentSkills": [
    "Java"
  ],
  "experienceLevel": "Fresher",
  "location": "Berlin, Germany",
  "weeksAvailable": 6
}
```

HTTP 200
```
1. Current market requirements (from search)
Based on current job postings for Junior Java Backend Developer and Junior Software Engineer roles in Berlin, the market consistently highlights the following requirements:
- Core programming and data structures: Strong foundational knowledge in Java, understanding of computer science fundamentals, and basic knowledge of algorithms and data structures.
- Frameworks and Architecture: Proficiency or familiarity with Spring / Spring Boot and Java EE technologies, along with building RESTful APIs/Web Services.
- Databases: Experience or working knowledge with relational databases, specifically PostgreSQL or SQL-based management, and data handling.
- Testing and Quality: Knowledge of software testing principles, component testing, and frameworks like JUnit.
- Software Engineering Practices: Understanding of version control (Git), collaborative development, and exposure to agile methodologies (Scrum/Kanban).
*(Note: A limited sample of job search listings provides a snapshot and does not represent the entirety of the Berlin job market.)*

2. Your existing strengths
- You already possess foundational knowledge in Java, which is the primary core language demanded across Berlin's enterprise and startup backend roles.

3. Skill gaps and priorities (high / medium / low)
- High Priority: Spring Boot & Spring Framework (essential for almost all Java backend roles in Berlin), RESTful API design, and Relational Databases (PostgreSQL / SQL basics).
- Medium Priority: Automated testing with JUnit, version control (Git workflow), and basic containerization/CI/CD (Docker).
- Low Priority: Advanced microservices architectures and enterprise Java EE legacy stacks (focus on modern Spring Boot first).

4. Learning roadmap (week by week)
- Week 1: Spring Boot Fundamentals. Learn dependency injection, building basic web applications, and project setup using Spring Initializr.
- Week 2: Building RESTful APIs. Learn how to map HTTP methods (GET, POST, PUT, DELETE), handle JSON requests/responses, and manage error handling.
- Week 3: Database Integration. Connect your Spring Boot application to a relational database (PostgreSQL) using Spring Data JPA and Hibernate.
- Week 4: Testing & Code Quality. Learn unit testing and integration testing using JUnit and Mockito to ensure code reliability.
- Week 5: Version Control & Git Collaboration. Master branching, merging, pull requests, and standard Git workflows used in development teams.
- Week 6: Portfolio Polish & Deployment. Containerize your application using Docker, deploy it locally/cloud, and publish the clean codebase to GitHub.

5. Project recommendations (2-3 projects)
- Project 1: Task Management REST API. Build a backend service where users can create, read, update, and delete tasks. Secure it with basic validation, connect it to PostgreSQL using Spring Data JPA, and document endpoints.
- Project 2: E-Commerce Product Catalog Service. Create a backend API that manages products and categories, supports filtering and pagination, and includes automated unit and integration tests with JUnit and Mockito.

6. Sources (URLs from the search results)
- https://www.stepstone.de/jobs/junior-backend-developer/in-berlin
- https://coderanch.com/t/618040/careers/Java-Backend-Developer-Berlin-Germany
- https://www.kimeta.de/backend-developer-stellenangebote-berlin
- https://careers.deliveryhero.com/job/junior-software-engineer-java-all-genders-in-berlin-germany-jid-1828
- https://www.stepstone.de/jobs/junior-software-developer/in-berlin
```

## Missing target role (400)

Request:
```json
{
  "currentSkills": [
    "Java"
  ],
  "experienceLevel": "Fresher",
  "location": "India"
}
```

HTTP 400
```
targetRole must be a non-empty string
```

## Skills not an array (400)

Request:
```json
{
  "targetRole": "Backend Developer",
  "currentSkills": "Java",
  "experienceLevel": "Fresher",
  "location": "India"
}
```

HTTP 400
```
currentSkills must be an array of non-empty strings (an empty array is allowed)
```

