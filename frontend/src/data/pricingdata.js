import React from 'react'

// src/data/pricingData.js

export const pricingData = [
  {
    modelId: "recommendation-engine", // Matches the ID in modelsData.js
    modelName: "Recommendation Engine",
    pageSubtitle: "Find the perfect plan for delivering personalized recommendations.",
    tiers: [
      {
        name: "Free",
        description: "For testing and small projects.",
        price: "$0",
        limits: "Up to 1,000 recommendations/month",
        features: [
          "Basic Collaborative Filtering",
          "API Access",
          "Community Support",
        ],
        ctaText: "Get Started Free",
        ctaLink: "/signup?plan=rec-free", // Example signup link
        isPopular: false,
      },
      {
        name: "Pro",
        description: "For growing applications.",
        price: "$99",
        limits: "Up to 150,000 recommendations/month",
        features: [
          "Advanced Algorithms (Content-Based, Hybrid)",
          "Real-time Updates",
          "Basic Analytics",
          "Email Support",
          "API Access",
        ],
        ctaText: "Choose Pro",
        ctaLink: "/signup?plan=rec-pro",
        isPopular: true,
      },
      {
        name: "Enterprise",
        description: "For large-scale, custom needs.",
        price: "Custom",
        limits: "Unlimited requests & Custom SLAs",
        features: [
          "Everything in Pro",
          "Custom Model Training",
          "Dedicated Support",
          "Advanced Analytics & Reporting",
          "On-premise Option Available",
        ],
        ctaText: "Contact Sales",
        ctaLink: "/contact?inquiry=rec-enterprise",
        isPopular: false,
      },
    ],
  },
  {
    modelId: "predictive-analytics", // Matches the ID in modelsData.js
    modelName: "Predictive Analytics",
    pageSubtitle: "Select a plan for forecasting trends and behavior.",
     tiers: [
      {
        name: "Starter",
        description: "Basic forecasting needs.",
        price: "$49",
        limits: "Up to 10,000 predictions/month",
        features: [
          "Time-Series Forecasting",
          "API Access",
          "Community Support",
        ],
        ctaText: "Get Started",
        ctaLink: "/signup?plan=pred-starter",
        isPopular: false,
      },
      {
        name: "Business",
        description: "Advanced predictions & insights.",
        price: "$199",
        limits: "Up to 250,000 predictions/month",
        features: [
          "Advanced Forecasting Models",
          "Classification & Regression",
          "Feature Engineering Assistance",
          "Email Support",
          "API Access",
        ],
        ctaText: "Choose Business",
        ctaLink: "/signup?plan=pred-business",
        isPopular: true,
      },
      {
        name: "Enterprise",
        description: "Tailored solutions for complex data.",
        price: "Custom",
        limits: "Unlimited predictions & Custom models",
        features: [
          "Everything in Business",
          "Dedicated Data Scientist",
          "Custom Algorithm Development",
          "Full Integration Support",
        ],
        ctaText: "Contact Sales",
        ctaLink: "/contact?inquiry=pred-enterprise",
        isPopular: false,
      },
    ],
  },
  // --- Add pricing data for ALL your other models here ---
  {
      modelId: "sentiment-analysis",
      modelName: "Sentiment Analysis",
      pageSubtitle: "Plans for understanding customer opinions.",
      tiers: [ /* Define tiers specific to Sentiment Analysis */ ]
  },
   {
      modelId: "fraud-detection",
      modelName: "Fraud Detection",
      pageSubtitle: "Secure your business with AI-powered fraud prevention.",
      tiers: [ /* Define tiers specific to Fraud Detection */ ]
  },
];

// Function to find pricing data by model ID
export const getPricingById = (id) => pricingData.find(p => p.modelId === id);