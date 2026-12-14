
import React, { useState, useEffect, useRef } from 'react';
import smallpassImg from './assets/smallpass.jpg';

/* ─────────────────────────────────────────────────────────────
   EMAIL CONFIGURATION — EMAILJS SETUP
   ─────────────────────────────────────────────────────────────
   1. Create a free account at https://www.emailjs.com
   2. Add an Email Service (Gmail recommended) → copy Service ID
   3. Create an Email Template → copy Template ID
   4. Go to Account → copy your Public Key

   Then paste the three values below:
   ──────────────────────────────────────────────────────────── */
const EMAILJS_SERVICE_ID = 'service_bjll9rz';
const EMAILJS_TEMPLATE_ID = 'template_wjfsbup';
const EMAILJS_PUBLIC_KEY = 'KDUE1dFphtTVpn5ig';

/* ── Data ── */
const NAV = ['About','Skills','Experience','Projects','Education','Contact'];

const STATS = [
  { v:'2', l:'Internships' },
  { v:'4', l:'Projects' },
  { v:'8.0', l:'CGPA' },
  { v:'3', l:'Certifications' },
];

const SKILLS = {
  'Programming': ['Python', 'SQL'],
  'Data Analysis': ['Data Cleaning', 'Data Manipulation', 'Exploratory Data Analysis (EDA)'],
  'Visualization': ['Power BI', 'DAX', 'Power Query'],
  'Excel': ['Pivot Tables', 'XLOOKUP', 'SUMIFS', 'Data Visualization'],
  'Database': ['MySQL'],
  'Python Libraries': ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
};

const SKILL_COLORS = {
  'Programming':'blue',
  'Data Analysis':'violet',
  'Visualization':'teal',
  'Excel':'amber',
  'Database':'rose',
  'Python Libraries':'blue',
};

const EXP = [
  {
    role:'Machine Learning Intern', company:'Vcodez', period:'Sep 2025 – Jan 2026',
    points:[
      'Assisted in collecting, organizing, and preparing datasets for analysis.',
      'Used Pandas and NumPy for basic data cleaning and preprocessing.',
      'Practised handling missing values and duplicate records.',
      'Performed basic exploratory data analysis to understand dataset structure and patterns.',
    ]
  },
  {
    role:'Data Science Intern', company:'Here and Now', period:'Sep 2024 – Oct 2024',
    points:[
      'Engineered automated ETL pipelines to clean 1M+ rows of unstructured data',
      'Optimized SQL queries, reducing data retrieval time by 30%',
      'Built stakeholder dashboards in Matplotlib and Tableau',
      'Improved overall data quality and reporting processes',
    ]
  },
];

const PROJECTS = [
  {
    title:'Retail Sales Performance & Profitability Analysis',
    stack:['Excel','Pivot Tables','XLOOKUP','SUMIFS'],
    desc:'Analyzed revenue trends, product performance, and regional profitability using Excel Pivot Tables, XLOOKUP, and SUMIFS. Developed an interactive dashboard to visualize key sales performance indicators.',
    link:'https://github.com/ABISHEK-A-AI/Retail-Sales-Performance-Analysis-Excel',
    emoji:'📈', grad:'from-blue-500/15 to-indigo-500/15', border:'border-blue-200 dark:border-blue-800',
  },
  {
    title:'Chennai Transport Management Analysis',
    stack:['MySQL','SQL','JOINs','Subqueries'],
    desc:'Analyzed Chennai transport-related data using SQL to extract meaningful insights. Applied JOINs, filtering, aggregation, GROUP BY, and subqueries to analyze transport records and generate reports.',
    link:'https://github.com/ABISHEK-A-AI/Chennai-Transport-Management-Analysis',
    emoji:'🚍', grad:'from-violet-500/15 to-purple-500/15', border:'border-violet-200 dark:border-violet-800',
  },
  {
    title:'Water Tanker Demand Prediction',
    stack:['Python','Pandas','Scikit-learn','Matplotlib'],
    desc:'Built a multi-feature Linear Regression model forecasting daily water tanker demand using temperature, rainfall, population, and prior-day usage; evaluated with MAE and R². Visualized actual vs. predicted demand trends.',
    link:'https://github.com/ABISHEK-A-AI/Water-Tanker-Demand-Prediction-Machine-Learning',
    emoji:'💧', grad:'from-teal-500/15 to-cyan-500/15', border:'border-teal-200 dark:border-teal-800',
  },
  {
    title:'HR & Workforce Intelligence Dashboard',
    stack:['Power BI','DAX','Power Query','MySQL','Excel'],
    desc:'Designed an interactive dashboard tracking attrition, workforce demographics, and HR KPIs with DAX and Power Query. Built drill-through filters for department-level attrition and tenure analysis.',
    link:'https://github.com/ABISHEK-A-AI/HR-dashboard-Analytics',
    emoji:'📊', grad:'from-amber-500/15 to-orange-500/15', border:'border-amber-200 dark:border-amber-800',
  },
];
