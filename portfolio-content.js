window.PORTFOLIO_INITIAL_DATA = {
  "collections": {
    "projects": [
      {
        "id": "smartreco",
        "title": "SmartReco",
        "category": "Behavioral AI recommendation agent",
        "description": "An e-learning platform that follows learner behavior to find relevant courses and keep recommendations grounded in the real catalog.",
        "details": "Scores learner interest using recency decay, dwell time, and frequency. Uses a LangGraph agent with retrieval, evaluation, refinement, and a catalog grounding check. Keeps SQL and vector records aligned with caching, rate limiting, outage fallbacks, and daily email and Telegram digests. Includes smoke tests and a recommendation quality evaluation script.",
        "technologies": [
          "Python",
          "FastAPI",
          "LangGraph",
          "ChromaDB",
          "RAG",
          "SQL",
          "APScheduler"
        ],
        "github": "https://github.com/Abdullah-qazi-1/smartreco-behavioral-ai-agent.git",
        "demo": "",
        "award": "8th Place Worldwide, SmartReco Build Challenge 2026",
        "status": "published",
        "cover": null,
        "screenshots": []
      },
      {
        "id": "agentcare",
        "title": "AgentCare",
        "category": "Patient administration",
        "description": "A multi-agent system that turns free-text patient requests into auditable administrative work, with human approval for sensitive actions.",
        "details": "Six specialized LangGraph agents and 23 tools support department routing, real appointment booking, document filing, and reminders. A six-layer safety pipeline includes deterministic scanning, LLM judgment, output and tool argument inspection, and NeMo Guardrails. Atomic slot claiming prevents double-booking. Built 298 automated tests, red-team and routing-accuracy evaluations, and a CI pipeline. Docker packaged with Logfire observability and a recorded demo.",
        "technologies": [
          "Python",
          "FastAPI",
          "LangGraph",
          "SQLAlchemy",
          "Docker"
        ],
        "github": "https://github.com/Abdullah-qazi-1/agentcare-ai-patient-coordination.git",
        "demo": "https://drive.google.com/file/d/1LkAwLvk5h72r-1uE6hNrwLHmdJ8nACqj/view",
        "status": "published",
        "cover": null,
        "screenshots": []
      },
      {
        "id": "phishing",
        "title": "Phishing Detection",
        "category": "End-to-end MLOps",
        "description": "A complete machine learning pipeline that ingests data, trains a classifier, and serves batch predictions for phishing website detection.",
        "details": "Classification pipeline, FastAPI and Docker. Reproducible independent benchmark on deduplicated data: 95.98% accuracy and macro-F1. CI runs offline validation; AWS delivery/deployment is disabled.",
        "technologies": [
          "Scikit-learn",
          "MongoDB Atlas",
          "MLflow",
          "DagsHub",
          "FastAPI",
          "AWS"
        ],
        "github": "https://github.com/Abdullah-qazi-1/phishing-detection-mlops",
        "demo": "",
        "status": "published",
        "cover": null,
        "screenshots": []
      },
      {
        "id": "qazterion",
        "title": "Qazterion",
        "category": "Autonomous coding agent",
        "description": "A terminal-based AI coding agent that plans work, edits a codebase, runs tests, repairs failures, and commits verified changes.",
        "details": "Routes across providers and keys with automatic failover. Supports encrypted at-rest key storage with Windows DPAPI and Unix Fernet. Continuous integration covers Windows and Ubuntu.",
        "technologies": [
          "Python",
          "Multi-provider routing",
          "DPAPI and Fernet",
          "CI"
        ],
        "github": "https://github.com/Abdullah-qazi-1/qazterion-agent.git",
        "demo": "",
        "status": "published",
        "cover": null,
        "screenshots": []
      },
      {
        "id": "freight",
        "title": "Freight rate prediction",
        "category": "Regression and model evaluation",
        "description": "A CatBoost model that estimates truckload prices from routes, equipment, dates and weight.",
        "details": "On a later holdout period, tuning reduced MAE from $143.18 to $133.09 per shipment; R² 0.8235.",
        "technologies": [
          "CatBoost",
          "Python",
          "Model evaluation"
        ],
        "github": "https://github.com/Abdullah-qazi-1/spotter-freight-rate-ml",
        "status": "published",
        "cover": null,
        "screenshots": []
      }
    ],
    "profiles": [
      {
        "id": "ai-ml-engineer",
        "slug": "ai-ml",
        "name": "AI Engineer",
        "title": "AI Engineer",
        "headline": "Building practical AI systems",
        "intro": "AI agents, retrieval-based applications and dependable Python backend systems.",
        "focus": "One problem, one idea, one experiment at a time.",
        "featuredProjectCount": 3,
        "order": 0
      },
      {
        "id": "data-scientist",
        "slug": "data-science",
        "name": "Data Scientist",
        "title": "Data Scientist",
        "headline": "Evidence-driven predictive modeling",
        "intro": "Machine learning, statistics and careful evaluation on unseen data.",
        "focus": "One problem, one idea, one experiment at a time.",
        "featuredProjectCount": 3,
        "order": 1
      },
      {
        "id": "data-analyst",
        "slug": "data-analytics",
        "name": "Data Analyst",
        "title": "Data Analyst",
        "headline": "Turning data into decisions",
        "intro": "BS Data Science student developing SQL, statistics and analysis skills.",
        "focus": "One problem, one idea, one experiment at a time.",
        "featuredProjectCount": 3,
        "order": 2
      }
    ],
    "profileProjects": [
      {
        "id": "ai-ml-engineer-smartreco",
        "profileId": "ai-ml-engineer",
        "projectId": "smartreco",
        "order": 0,
        "presentation": "featured",
        "visible": true
      },
      {
        "id": "ai-ml-engineer-agentcare",
        "profileId": "ai-ml-engineer",
        "projectId": "agentcare",
        "order": 1,
        "presentation": "featured",
        "visible": true
      },
      {
        "id": "ai-ml-engineer-phishing",
        "profileId": "ai-ml-engineer",
        "projectId": "phishing",
        "order": 2,
        "presentation": "featured",
        "visible": true
      },
      {
        "id": "ai-ml-engineer-qazterion",
        "profileId": "ai-ml-engineer",
        "projectId": "qazterion",
        "order": 3,
        "presentation": "extra",
        "visible": true
      },
      {
        "id": "data-scientist-phishing",
        "profileId": "data-scientist",
        "projectId": "phishing",
        "order": 0,
        "presentation": "featured",
        "visible": true
      },
      {
        "id": "data-scientist-smartreco",
        "profileId": "data-scientist",
        "projectId": "smartreco",
        "order": 1,
        "presentation": "featured",
        "visible": true
      },
      {
        "id": "data-scientist-agentcare",
        "profileId": "data-scientist",
        "projectId": "agentcare",
        "order": 2,
        "presentation": "extra",
        "visible": true
      },
      {
        "id": "ds-freight",
        "profileId": "data-scientist",
        "projectId": "freight",
        "order": 1,
        "presentation": "featured",
        "visible": true
      }
    ],
    "skills": [
      {
        "id": "skill-0",
        "name": "Python",
        "category": "Programming"
      },
      {
        "id": "skill-1",
        "name": "SQL",
        "category": "Programming"
      },
      {
        "id": "skill-2",
        "name": "Data Structures and Algorithms",
        "category": "Programming"
      },
      {
        "id": "skill-3",
        "name": "Scikit-learn",
        "category": "AI & Machine Learning"
      },
      {
        "id": "skill-4",
        "name": "TensorFlow",
        "category": "AI & Machine Learning"
      },
      {
        "id": "skill-5",
        "name": "CatBoost",
        "category": "AI & Machine Learning"
      },
      {
        "id": "skill-6",
        "name": "Feature engineering",
        "category": "AI & Machine Learning"
      },
      {
        "id": "skill-7",
        "name": "Hyperparameter tuning",
        "category": "AI & Machine Learning"
      },
      {
        "id": "skill-8",
        "name": "Model evaluation",
        "category": "AI & Machine Learning"
      },
      {
        "id": "skill-9",
        "name": "Predictive modeling",
        "category": "AI & Machine Learning"
      },
      {
        "id": "skill-10",
        "name": "Statistics",
        "category": "Data Science"
      },
      {
        "id": "skill-11",
        "name": "Pandas",
        "category": "Data Science"
      },
      {
        "id": "skill-12",
        "name": "NumPy",
        "category": "Data Science"
      },
      {
        "id": "skill-13",
        "name": "NLP",
        "category": "AI & Machine Learning"
      },
      {
        "id": "skill-14",
        "name": "LangChain",
        "category": "Generative AI"
      },
      {
        "id": "skill-15",
        "name": "LangGraph",
        "category": "Generative AI"
      },
      {
        "id": "skill-16",
        "name": "RAG",
        "category": "Generative AI"
      },
      {
        "id": "skill-17",
        "name": "Prompt engineering",
        "category": "Generative AI"
      },
      {
        "id": "skill-18",
        "name": "Structured outputs",
        "category": "Generative AI"
      },
      {
        "id": "skill-19",
        "name": "LLM guardrails",
        "category": "Generative AI"
      },
      {
        "id": "skill-20",
        "name": "FastAPI",
        "category": "Backend & APIs"
      },
      {
        "id": "skill-21",
        "name": "REST APIs",
        "category": "Backend & APIs"
      },
      {
        "id": "skill-22",
        "name": "JWT authentication",
        "category": "Backend & APIs"
      },
      {
        "id": "skill-23",
        "name": "SQLAlchemy",
        "category": "Backend & APIs"
      },
      {
        "id": "skill-24",
        "name": "Alembic",
        "category": "Backend & APIs"
      },
      {
        "id": "skill-25",
        "name": "MongoDB Atlas",
        "category": "Databases"
      },
      {
        "id": "skill-26",
        "name": "PostgreSQL",
        "category": "Databases"
      },
      {
        "id": "skill-27",
        "name": "SQLite",
        "category": "Databases"
      },
      {
        "id": "skill-28",
        "name": "ChromaDB",
        "category": "Databases"
      },
      {
        "id": "skill-29",
        "name": "DagsHub",
        "category": "Tools & Deployment"
      },
      {
        "id": "skill-30",
        "name": "Docker",
        "category": "Tools & Deployment"
      },
      {
        "id": "skill-31",
        "name": "GitHub Actions",
        "category": "Tools & Deployment"
      },
      {
        "id": "skill-32",
        "name": "AWS basic",
        "category": "Tools & Deployment"
      },
      {
        "id": "skill-33",
        "name": "Git",
        "category": "Tools & Deployment"
      },
      {
        "id": "skill-34",
        "name": "GitHub",
        "category": "Tools & Deployment"
      },
      {
        "id": "skill-35",
        "name": "pytest",
        "category": "Tools & Deployment"
      },
      {
        "id": "skill-36",
        "name": "Streamlit",
        "category": "Tools & Deployment"
      },
      {
        "id": "skill-37",
        "name": "Jupyter",
        "category": "Tools & Deployment"
      }
    ],
    "profileSkills": [
      {
        "id": "ai-ml-engineer-skill-3",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-3",
        "order": 0,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-4",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-4",
        "order": 1,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-5",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-5",
        "order": 2,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-6",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-6",
        "order": 3,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-7",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-7",
        "order": 4,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-8",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-8",
        "order": 5,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-9",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-9",
        "order": 6,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-13",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-13",
        "order": 7,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-14",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-14",
        "order": 8,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-15",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-15",
        "order": 9,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-16",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-16",
        "order": 10,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-17",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-17",
        "order": 11,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-18",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-18",
        "order": 12,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-19",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-19",
        "order": 13,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-20",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-20",
        "order": 14,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-21",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-21",
        "order": 15,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-22",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-22",
        "order": 16,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-23",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-23",
        "order": 17,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-24",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-24",
        "order": 18,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-29",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-29",
        "order": 19,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-30",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-30",
        "order": 20,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-31",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-31",
        "order": 21,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-32",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-32",
        "order": 22,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-33",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-33",
        "order": 23,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-34",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-34",
        "order": 24,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-35",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-35",
        "order": 25,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-36",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-36",
        "order": 26,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-37",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-37",
        "order": 27,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-0",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-0",
        "order": 28,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-1",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-1",
        "order": 29,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-2",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-2",
        "order": 30,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-10",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-10",
        "order": 31,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-11",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-11",
        "order": 32,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-12",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-12",
        "order": 33,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-25",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-25",
        "order": 34,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-26",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-26",
        "order": 35,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-27",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-27",
        "order": 36,
        "visible": true
      },
      {
        "id": "ai-ml-engineer-skill-28",
        "profileId": "ai-ml-engineer",
        "skillId": "skill-28",
        "order": 37,
        "visible": true
      },
      {
        "id": "data-scientist-skill-10",
        "profileId": "data-scientist",
        "skillId": "skill-10",
        "order": 0,
        "visible": true
      },
      {
        "id": "data-scientist-skill-11",
        "profileId": "data-scientist",
        "skillId": "skill-11",
        "order": 1,
        "visible": true
      },
      {
        "id": "data-scientist-skill-12",
        "profileId": "data-scientist",
        "skillId": "skill-12",
        "order": 2,
        "visible": true
      },
      {
        "id": "data-scientist-skill-3",
        "profileId": "data-scientist",
        "skillId": "skill-3",
        "order": 3,
        "visible": true
      },
      {
        "id": "data-scientist-skill-4",
        "profileId": "data-scientist",
        "skillId": "skill-4",
        "order": 4,
        "visible": true
      },
      {
        "id": "data-scientist-skill-5",
        "profileId": "data-scientist",
        "skillId": "skill-5",
        "order": 5,
        "visible": true
      },
      {
        "id": "data-scientist-skill-6",
        "profileId": "data-scientist",
        "skillId": "skill-6",
        "order": 6,
        "visible": true
      },
      {
        "id": "data-scientist-skill-7",
        "profileId": "data-scientist",
        "skillId": "skill-7",
        "order": 7,
        "visible": true
      },
      {
        "id": "data-scientist-skill-8",
        "profileId": "data-scientist",
        "skillId": "skill-8",
        "order": 8,
        "visible": true
      },
      {
        "id": "data-scientist-skill-9",
        "profileId": "data-scientist",
        "skillId": "skill-9",
        "order": 9,
        "visible": true
      },
      {
        "id": "data-scientist-skill-13",
        "profileId": "data-scientist",
        "skillId": "skill-13",
        "order": 10,
        "visible": true
      },
      {
        "id": "data-scientist-skill-0",
        "profileId": "data-scientist",
        "skillId": "skill-0",
        "order": 11,
        "visible": true
      },
      {
        "id": "data-scientist-skill-1",
        "profileId": "data-scientist",
        "skillId": "skill-1",
        "order": 12,
        "visible": true
      },
      {
        "id": "data-scientist-skill-2",
        "profileId": "data-scientist",
        "skillId": "skill-2",
        "order": 13,
        "visible": true
      },
      {
        "id": "data-scientist-skill-25",
        "profileId": "data-scientist",
        "skillId": "skill-25",
        "order": 14,
        "visible": true
      },
      {
        "id": "data-scientist-skill-26",
        "profileId": "data-scientist",
        "skillId": "skill-26",
        "order": 15,
        "visible": true
      },
      {
        "id": "data-scientist-skill-27",
        "profileId": "data-scientist",
        "skillId": "skill-27",
        "order": 16,
        "visible": true
      },
      {
        "id": "data-scientist-skill-28",
        "profileId": "data-scientist",
        "skillId": "skill-28",
        "order": 17,
        "visible": true
      },
      {
        "id": "data-scientist-skill-14",
        "profileId": "data-scientist",
        "skillId": "skill-14",
        "order": 18,
        "visible": true
      },
      {
        "id": "data-scientist-skill-15",
        "profileId": "data-scientist",
        "skillId": "skill-15",
        "order": 19,
        "visible": true
      },
      {
        "id": "data-scientist-skill-16",
        "profileId": "data-scientist",
        "skillId": "skill-16",
        "order": 20,
        "visible": true
      },
      {
        "id": "data-scientist-skill-17",
        "profileId": "data-scientist",
        "skillId": "skill-17",
        "order": 21,
        "visible": true
      },
      {
        "id": "data-scientist-skill-18",
        "profileId": "data-scientist",
        "skillId": "skill-18",
        "order": 22,
        "visible": true
      },
      {
        "id": "data-scientist-skill-19",
        "profileId": "data-scientist",
        "skillId": "skill-19",
        "order": 23,
        "visible": true
      },
      {
        "id": "data-scientist-skill-29",
        "profileId": "data-scientist",
        "skillId": "skill-29",
        "order": 24,
        "visible": true
      },
      {
        "id": "data-scientist-skill-30",
        "profileId": "data-scientist",
        "skillId": "skill-30",
        "order": 25,
        "visible": true
      },
      {
        "id": "data-scientist-skill-31",
        "profileId": "data-scientist",
        "skillId": "skill-31",
        "order": 26,
        "visible": true
      },
      {
        "id": "data-scientist-skill-32",
        "profileId": "data-scientist",
        "skillId": "skill-32",
        "order": 27,
        "visible": true
      },
      {
        "id": "data-scientist-skill-33",
        "profileId": "data-scientist",
        "skillId": "skill-33",
        "order": 28,
        "visible": true
      },
      {
        "id": "data-scientist-skill-34",
        "profileId": "data-scientist",
        "skillId": "skill-34",
        "order": 29,
        "visible": true
      },
      {
        "id": "data-scientist-skill-35",
        "profileId": "data-scientist",
        "skillId": "skill-35",
        "order": 30,
        "visible": true
      },
      {
        "id": "data-scientist-skill-36",
        "profileId": "data-scientist",
        "skillId": "skill-36",
        "order": 31,
        "visible": true
      },
      {
        "id": "data-scientist-skill-37",
        "profileId": "data-scientist",
        "skillId": "skill-37",
        "order": 32,
        "visible": true
      },
      {
        "id": "data-scientist-skill-20",
        "profileId": "data-scientist",
        "skillId": "skill-20",
        "order": 33,
        "visible": true
      },
      {
        "id": "data-scientist-skill-21",
        "profileId": "data-scientist",
        "skillId": "skill-21",
        "order": 34,
        "visible": true
      },
      {
        "id": "data-scientist-skill-22",
        "profileId": "data-scientist",
        "skillId": "skill-22",
        "order": 35,
        "visible": true
      },
      {
        "id": "data-scientist-skill-23",
        "profileId": "data-scientist",
        "skillId": "skill-23",
        "order": 36,
        "visible": true
      },
      {
        "id": "data-scientist-skill-24",
        "profileId": "data-scientist",
        "skillId": "skill-24",
        "order": 37,
        "visible": true
      },
      {
        "id": "data-analyst-skill-0",
        "profileId": "data-analyst",
        "skillId": "skill-0",
        "order": 0,
        "visible": true
      },
      {
        "id": "data-analyst-skill-1",
        "profileId": "data-analyst",
        "skillId": "skill-1",
        "order": 1,
        "visible": true
      },
      {
        "id": "data-analyst-skill-10",
        "profileId": "data-analyst",
        "skillId": "skill-10",
        "order": 3,
        "visible": true
      },
      {
        "id": "data-analyst-skill-11",
        "profileId": "data-analyst",
        "skillId": "skill-11",
        "order": 4,
        "visible": true
      },
      {
        "id": "data-analyst-skill-12",
        "profileId": "data-analyst",
        "skillId": "skill-12",
        "order": 5,
        "visible": true
      },
      {
        "id": "data-analyst-skill-37",
        "profileId": "data-analyst",
        "skillId": "skill-37",
        "order": 26,
        "visible": true
      }
    ],
    "certifications": [
      {
        "id": "cert-ds",
        "title": "Complete Data Science, Machine Learning, DL, NLP Bootcamp",
        "issuer": "Udemy by Krish Naik",
        "date": "July 2026",
        "credentialUrl": "",
        "description": "101.5-hour bootcamp covering core ML algorithms, model building, and NLP techniques including text classification."
      },
      {
        "id": "cert-ml",
        "title": "Supervised Machine Learning: Regression and Classification",
        "issuer": "Coursera",
        "date": "June 2026",
        "credentialUrl": "",
        "description": "Regression models, cost functions, gradient descent, and practical Python implementation."
      },
      {
        "id": "cert-python",
        "title": "Complete Python with DSA Bootcamp + LeetCode Exercises",
        "issuer": "Udemy",
        "date": "",
        "credentialUrl": "",
        "description": "Hands-on practice in Python and data structures and algorithms."
      },
      {
        "id": "cert-datafest",
        "title": "DataFest 2025 Volunteer",
        "issuer": "Pakistan Bureau of Statistics",
        "date": "2025",
        "credentialUrl": "",
        "description": ""
      }
    ],
    "education": [
      {
        "id": "education-air",
        "university": "Air University",
        "degree": "Bachelor of Science in Data Science",
        "graduationYear": "2028",
        "coursework": "Statistics, Machine Learning, Applied Data Engineering",
        "location": "Islamabad, Pakistan"
      }
    ],
    "experience": [
      {
        "id": "elevvo-ml",
        "title": "Machine Learning Intern",
        "company": "Elevvo Pathways",
        "date": "January – March 2026 · Remote",
        "description": "Prepared datasets with pandas, trained and evaluated machine learning models using scikit-learn, and reviewed results with mentors and peers."
      }
    ],
    "achievements": [
      {
        "id": "award-smartreco",
        "title": "8th Place Worldwide, SmartReco Build Challenge 2026",
        "issuer": "Krish Naik Academy Global Hackathon",
        "date": "2026",
        "description": "Placed 8th worldwide with SmartReco.",
        "url": ""
      }
    ],
    "media": [],
    "customSections": [],
    "socialLinks": [
      {
        "id": "linkedin",
        "label": "LinkedIn",
        "url": "https://www.linkedin.com/in/abdul1ahdatascientist/",
        "visible": true,
        "order": 0
      },
      {
        "id": "github",
        "label": "GitHub",
        "url": "https://github.com/Abdullah-qazi-1",
        "visible": true,
        "order": 1
      }
    ],
    "siteLinks": [
      {
        "id": "nav-projects",
        "label": "Projects",
        "url": "#work",
        "placement": "navigation",
        "visible": true,
        "order": 0
      },
      {
        "id": "nav-about",
        "label": "About",
        "url": "#about",
        "placement": "navigation",
        "visible": true,
        "order": 1
      },
      {
        "id": "nav-skills",
        "label": "Skills",
        "url": "#skills",
        "placement": "navigation",
        "visible": true,
        "order": 2
      },
      {
        "id": "nav-experience",
        "label": "Experience",
        "url": "#experience",
        "placement": "navigation",
        "visible": true,
        "order": 3
      },
      {
        "id": "nav-certifications",
        "label": "Certifications",
        "url": "#certifications",
        "placement": "navigation",
        "visible": true,
        "order": 4
      },
      {
        "id": "nav-education",
        "label": "Education",
        "url": "#education",
        "placement": "navigation",
        "visible": true,
        "order": 5
      },
      {
        "id": "nav-contact",
        "label": "Contact",
        "url": "#contact",
        "placement": "navigation",
        "visible": true,
        "order": 6
      },
      {
        "id": "footer-resume",
        "label": "Résumé",
        "url": "resume.pdf",
        "placement": "footer",
        "visible": true,
        "order": 2
      }
    ]
  },
  "singletons": {
    "profile": {
      "title": "Data Science student",
      "intro": "I’m Abdullah, a Data Science student interested in understanding how data, algorithms and intelligent systems work.",
      "biography": "I enjoy exploring new ideas, experimenting with technology and turning what I learn into practical projects. I’m currently looking for a role where I can keep learning and contribute.",
      "location": "Islamabad, Pakistan",
      "email": "abdullahizaq321@gmail.com",
      "phone": "+92 332 5785998",
      "github": "https://github.com/Abdullah-qazi-1",
      "linkedin": "https://www.linkedin.com/in/abdul1ahdatascientist/",
      "studyLabel": "Current study",
      "locationLabel": "Based in",
      "courseworkLabel": "Relevant coursework"
    },
    "homepage": {
      "heading": "Making Sense of Complexity.",
      "description": "Exploring machine learning and generative AI, experimenting with intelligent systems and building practical applications.",
      "heroFocus": "One problem, one idea, one experiment at a time.",
      "heroProof": "Data Science,Machine Learning,Generative AI,Agentic Systems",
      "workflow": {
        "kicker": "How I explore",
        "title": "Ideas into experiments",
        "stages": [
          "Data",
          "Models",
          "APIs",
          "Deploy"
        ],
        "captions": [
          "I explore data and look for useful patterns.",
          "I experiment with models and evaluate what they can do.",
          "I connect ideas to working APIs and tools.",
          "I try projects in practical settings and learn from the results."
        ],
        "footnote": "One project at a time"
      },
      "activeProfileId": "ai-ml-engineer",
      "featuredProjectCount": 3,
      "ctaPrimaryLabel": "Explore My Work",
      "ctaPrimaryUrl": "#work",
      "ctaSecondaryLabel": "View résumé",
      "ctaSecondaryUrl": "resume.pdf",
      "sectionText": {
        "workEyebrow": "Selected projects",
        "workTitle": "Systems with a job to do.",
        "workIntro": "From grounded learning recommendations to dependable AI workflows, each project solves a real engineering problem.",
        "aboutEyebrow": "A little about me",
        "aboutTitle": "Curious about how intelligence becomes useful.",
        "skillsEyebrow": "Tools and methods",
        "skillsTitle": "Skills",
        "skillsIntro": "A working set of tools, frameworks and methods built through courses, projects and hands-on experimentation.",
        "certificationsEyebrow": "Learning and contribution",
        "certificationsTitle": "Certifications",
        "educationEyebrow": "Academic background",
        "educationTitle": "Education",
        "experienceEyebrow": "Work and practice",
        "experienceTitle": "Experience",
        "achievementsEyebrow": "Recognition",
        "achievementsTitle": "Achievements",
        "contactEyebrow": "Get in touch",
        "contactTitle": "Let’s build something useful."
      },
      "visibility": {
        "work": true,
        "about": true,
        "skills": true,
        "certifications": true,
        "education": true,
        "experience": true,
        "achievements": true,
        "contact": true
      },
      "sectionOrder": [
        "work",
        "about",
        "skills",
        "certifications",
        "education",
        "experience",
        "achievements"
      ]
    },
    "resume": {
      "fileName": "resume.pdf",
      "url": "resume.pdf",
      "isTemporary": false,
      "file": null
    },
    "footer": {
      "copyright": "© 2026 Abdullah"
    }
  }
};
