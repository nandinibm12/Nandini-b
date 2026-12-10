export const portfolio = {
name:"Nandini B Mathapati",
title:"Trainee System Engineer | Python | SQL | Cloud Operations",
location:"Kalaburgi, Karnataka",
phone:"7996865051",
email:"nbasavanayya02@gmail.com",
summary:"MCA student with a foundation in Python, SQL, relational databases and backend development. Built academic and capstone applications involving REST APIs, database operations, cloud cost analysis, anomaly detection and LLM-assisted incident investigation. Experienced in Python data processing, FastAPI, SQLite and Docker. Interested in production application support, cloud operations and system engineering.",
strengths:["Logical and analytical reasoning","Problem-solving","Attention to detail","Structured data handling","Adaptability","Interest in production support, system monitoring and cloud technologies"],
skillGroups:[
{name:"Programming",skills:["Python","C"]},
{name:"Backend & APIs",skills:["FastAPI","REST APIs","Pydantic","SQLAlchemy"]},
{name:"Databases",skills:["SQL","SQLite","CRUD operations"]},
{name:"Cloud & Deployment",skills:["Docker","Docker Compose","cloud cost monitoring concepts"]},
{name:"AI/ML & Data",skills:["LangGraph","Scikit-learn","Isolation Forest","Rolling Z-score","Pandas","data preprocessing","classification"]}
],
projects:[
{id:"cloud-rca",number:"01",kind:"Capstone project",name:"Risk-Aware LLM Agents for Cloud Cost Optimization and Incident Root Cause Analysis",summary:"Integrated cloud operations web app: cost monitoring, anomaly detection, incident investigation, risk assessment and remediation workflows",stack:["Python","FastAPI","React","LangGraph","Scikit-learn","SQLite","SQLAlchemy","Docker"],details:["Spending anomaly detection using Isolation Forest, rolling statistical baselines, Z-score and percentage-change thresholds","REST APIs with FastAPI, Pydantic and SQLAlchemy; SQLite storage connected to React dashboards for cost visualization and incident monitoring","LangGraph workflows for LLM-assisted root cause analysis, evidence collection, heuristic fallback, human approval, simulated remediation and audit logging","Containerized with Docker Compose; 367 tests passed, 4 skipped, 0 failed"],skills:["Python","FastAPI","REST APIs","Pydantic","SQLAlchemy","SQLite","Docker","Docker Compose","LangGraph","Scikit-learn","Isolation Forest","Rolling Z-score","SQL"]},
{id:"employee",number:"02",kind:"Application",name:"Employee Management System",summary:"Python, SQLite",stack:["Python","SQLite"],details:["Database-driven app with CRUD operations for employee records","Managed personal details, job roles and salaries, with search"],skills:["Python","SQLite","CRUD operations","SQL"]},
{id:"crisis",number:"03",kind:"Machine learning",name:"Global Crisis Detection System",summary:"Python, Pandas, Scikit-learn",stack:["Python","Pandas","Scikit-learn"],details:["Classification system to identify and predict global crisis events from structured datasets","Data cleaning, preprocessing and feature engineering; 98% prediction accuracy"],skills:["Python","Pandas","Scikit-learn","data preprocessing","classification"]}
],
education:[
{degree:"MCA",institution:"PES University, Bangalore",period:"2025–2027",result:"CGPA 7.79/10"},
{degree:"B.Sc.",institution:"KLE Society's P. C. Jabin Science College, Hubli",period:"2022–2025",result:"CGPA 9.00/10"},
{degree:"12th",institution:"The Aditya Birla Public School, Adityanagar",period:"2021–2022",result:"77.2%"},
{degree:"10th",institution:"The Aditya Birla Public School, Adityanagar",period:"2019–2020",result:"81.4%"}
],
pipeline:["Cost monitoring","Anomaly detection","Investigation","Risk assessment","Human approval","Simulated remediation","Audit log"]
} as const;
export type PortfolioSkill=(typeof portfolio.skillGroups)[number]["skills"][number];
