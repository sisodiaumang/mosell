// src/data/modelsData.js
import react from "react"
import { FaCogs, FaChartLine, FaLanguage, FaShieldAlt, FaShoppingCart, FaFilm, FaBook, FaUserCheck, FaLightbulb, FaChartBar } from 'react-icons/fa';

// Use a unique ID string for each model (this will go in the URL)
export const modelsData = [
  {
    id: "recommendation-engine", // Unique ID for the URL
    icon: FaCogs,
    title: "AI Recommendation Engine",
    subtitle: "Unlock the power of personalization...",
    description: "Our Recommendation Engine analyzes user behavior...",
    features: [
        { icon: FaChartBar, name: "Real-time Processing", text: "Deliver recommendations instantly..." },
        { icon: FaUserCheck, name: "Deep Personalization", text: "Go beyond simple popularity..." },
        { icon: FaLightbulb, name: "Scalable & Flexible", text: "Handles large catalogs..." }
    ],
    dataRequirements: [
        { name: "user_id", description: "Unique identifier for each user." },
        { name: "item_id", description: "Unique identifier for each item." },
        { name: "timestamp", description: "Time of the interaction." }
    ],
    apiResponseExample: JSON.stringify({ userId: "user123", recommendations:"..." }, null, 2),
    useCases: [
        { icon: FaShoppingCart, name: "E-commerce", text: "Increase AOV and conversions..." },
        { icon: FaFilm, name: "Media & Streaming", text: "Boost watch/read time..." },
        { icon: FaBook, name: "Publishing & News", text: "Keep readers engaged..." }
    ]
  },
  {
    id: "predictive-analytics", // Unique ID for the URL
    icon: FaChartLine,
    title: "Predictive Analytics",
    subtitle: "Forecast future trends, customer behavior, and business outcomes.",
    description: "Leverage historical data and machine learning models...",
     features: [
        { icon: FaLightbulb, name: "Time-Series Forecasting", text: "Predict future values based on past data." },
        { icon: FaCogs, name: "Classification Models", text: "Categorize data into predefined classes." },
        { icon: FaChartBar, name: "Data Visualization", text: "Understand trends through intuitive charts." }
    ],
    dataRequirements: [
        { name: "historical_data", description: "Time-stamped records of relevant metrics." },
        { name: "features", description: "Relevant input variables for prediction." },
    ],
    apiResponseExample: JSON.stringify({ prediction: "...", confidence: 0.85 }, null, 2),
    useCases: [
        { name: "Sales Forecasting", text: "Predict future sales revenue."},
        { name: "Customer Churn Prediction", text: "Identify customers likely to leave."},
    ]
  },
];

// Optional: Function to easily find a model by its ID
export const getModelById = (id) => modelsData.find(model => model.id === id);