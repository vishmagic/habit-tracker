#!/bin/bash

# Habit Tracker Build Script
# This script builds and prepares the application for deployment

echo "🚀 Building Habit Tracker application..."

# Run linting
echo "🔍 Running linter..."
npm run lint

# Run tests
echo "🧪 Running tests..."
npm test

# Build the application
echo "🏗️ Building production bundle..."
npm run build

# Prepare for deployment
echo "📦 Preparing for deployment..."

# Create a deployment directory
mkdir -p ./deployment

# Copy necessary files
cp -r .next ./deployment/
cp -r public ./deployment/
cp package.json ./deployment/
cp next.config.js ./deployment/

echo "✅ Build complete! Deployment artifacts are in the ./deployment directory."
echo "To start the application, run 'npm install --production && npm start' in the deployment directory."
