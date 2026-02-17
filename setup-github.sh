#!/bin/bash

# GitHub Setup Script for RSVP Reader
echo "=========================================="
echo "GitHub Repository Setup"
echo "=========================================="
echo ""

# Color codes
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${YELLOW}STEP 1: Create GitHub Repository${NC}"
echo ""
echo "1. Go to: https://github.com/new"
echo "2. Repository name: rsvp-reader-app"
echo "3. Description: AI-powered RSVP speed reader with Claude API"
echo "4. Visibility: Public or Private (your choice)"
echo "5. DO NOT initialize with README, .gitignore, or license"
echo "6. Click 'Create repository'"
echo ""
read -p "Press Enter after you've created the repository..."
echo ""

echo -e "${YELLOW}STEP 2: Enter your GitHub username${NC}"
read -p "GitHub username: " GITHUB_USERNAME
echo ""

# Construct the GitHub URL
GITHUB_URL="https://github.com/${GITHUB_USERNAME}/rsvp-reader-app.git"

echo -e "${BLUE}Repository URL: ${GITHUB_URL}${NC}"
echo ""
read -p "Is this correct? (y/n): " CONFIRM

if [ "$CONFIRM" != "y" ]; then
    echo "Please run the script again with the correct username."
    exit 1
fi
echo ""

echo -e "${YELLOW}STEP 3: Committing all changes...${NC}"
git add .
git commit -m "Add Material Design 3 UI, API integration, and documentation

- Implemented Android 16 Material Design 3 UI system
- Integrated Anthropic Claude API for RSVP reading
- Added comprehensive documentation and guides
- Enhanced error handling and debugging tools
- Created health check endpoint
- Added Vercel deployment configuration

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Changes committed${NC}"
else
    echo -e "${RED}✗ Commit failed${NC}"
    exit 1
fi
echo ""

echo -e "${YELLOW}STEP 4: Adding GitHub remote...${NC}"
git remote add origin "$GITHUB_URL"

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Remote added${NC}"
else
    echo -e "${YELLOW}⚠ Remote might already exist, trying to update...${NC}"
    git remote set-url origin "$GITHUB_URL"
fi
echo ""

echo -e "${YELLOW}STEP 5: Pushing to GitHub...${NC}"
git push -u origin main

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Code pushed to GitHub!${NC}"
else
    echo -e "${RED}✗ Push failed${NC}"
    echo "You may need to authenticate with GitHub."
    echo "Try: git push -u origin main"
    exit 1
fi
echo ""

echo "=========================================="
echo -e "${GREEN}✓ GitHub Setup Complete!${NC}"
echo "=========================================="
echo ""
echo "Your repository: ${GITHUB_URL}"
echo ""
echo -e "${YELLOW}Next: Deploy to Vercel${NC}"
echo ""
echo "1. Go to: https://vercel.com/new"
echo "2. Click 'Import Git Repository'"
echo "3. Select: ${GITHUB_USERNAME}/rsvp-reader-app"
echo "4. Add environment variable:"
echo "   Key: ANTHROPIC_API_KEY"
echo "   Value: (paste from .env.local)"
echo "5. Click 'Deploy'"
echo ""
echo "Your app will be live in ~2 minutes! 🚀"
echo ""
