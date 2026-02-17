#!/bin/bash

# Complete GitHub + Vercel Deployment Script
echo "=========================================="
echo "RSVP Reader - GitHub + Vercel Deployment"
echo "=========================================="
echo ""

# Color codes
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Step 1: Authenticate with GitHub
echo -e "${BLUE}Step 1: Authenticating with GitHub...${NC}"
gh auth status > /dev/null 2>&1
if [ $? -ne 0 ]; then
    echo "You need to log in to GitHub first."
    echo ""
    gh auth login
    if [ $? -ne 0 ]; then
        echo -e "${RED}✗ Authentication failed${NC}"
        exit 1
    fi
fi
echo -e "${GREEN}✓ Authenticated with GitHub${NC}"
echo ""

# Step 2: Commit all changes
echo -e "${BLUE}Step 2: Committing all changes...${NC}"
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
    echo -e "${YELLOW}⚠ Nothing to commit or commit failed${NC}"
fi
echo ""

# Step 3: Create GitHub repository
echo -e "${BLUE}Step 3: Creating GitHub repository...${NC}"
gh repo create rsvp-reader-app \
    --public \
    --source=. \
    --description="AI-powered RSVP speed reader with Material Design 3 UI and Claude API integration" \
    --push

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Repository created and code pushed!${NC}"
else
    echo -e "${RED}✗ Failed to create repository${NC}"
    echo "The repository might already exist. Trying to push to existing repo..."

    # Try to get the repo URL and push
    REPO_URL=$(gh repo view --json url -q .url 2>/dev/null)
    if [ ! -z "$REPO_URL" ]; then
        git remote add origin "$REPO_URL" 2>/dev/null || git remote set-url origin "$REPO_URL"
        git push -u origin main
        if [ $? -eq 0 ]; then
            echo -e "${GREEN}✓ Code pushed to existing repository${NC}"
        fi
    fi
fi
echo ""

# Get repository URL
REPO_URL=$(gh repo view --json url -q .url 2>/dev/null)
if [ -z "$REPO_URL" ]; then
    REPO_URL=$(git remote get-url origin 2>/dev/null)
fi

echo "=========================================="
echo -e "${GREEN}✓ GitHub Setup Complete!${NC}"
echo "=========================================="
echo ""
echo -e "Repository: ${BLUE}${REPO_URL}${NC}"
echo ""
echo -e "${YELLOW}Next: Deploy to Vercel${NC}"
echo ""
echo "Option 1 - Via Vercel Dashboard (Recommended):"
echo "  1. Go to: https://vercel.com/new"
echo "  2. Click 'Import Git Repository'"
echo "  3. Find and select: rsvp-reader-app"
echo "  4. Add environment variable:"
echo "     Key: ANTHROPIC_API_KEY"
echo "     Value: (your API key from .env.local)"
echo "  5. Click 'Deploy'"
echo ""
echo "Option 2 - Via CLI:"
echo "  vercel --prod"
echo "  (Then add env var: vercel env add ANTHROPIC_API_KEY)"
echo ""
echo "Your app will be live in ~2 minutes! 🚀"
echo ""
