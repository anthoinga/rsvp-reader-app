#!/bin/bash

# RSVP Reader - Vercel Deployment Script
echo "=========================================="
echo "RSVP Reader - Vercel Deployment"
echo "=========================================="
echo ""

# Color codes
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Step 1: Build verification
echo -e "${BLUE}Step 1: Verifying build...${NC}"
npm run build
if [ $? -ne 0 ]; then
    echo -e "${RED}✗ Build failed. Fix errors before deploying.${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Build successful${NC}"
echo ""

# Step 2: Get API key from .env.local
echo -e "${BLUE}Step 2: Reading API key from .env.local...${NC}"
if [ -f .env.local ]; then
    API_KEY=$(grep "ANTHROPIC_API_KEY=" .env.local | cut -d '=' -f2)
    if [ ! -z "$API_KEY" ]; then
        echo -e "${GREEN}✓ API key found${NC}"
        echo "  Key preview: ${API_KEY:0:15}..."
    else
        echo -e "${YELLOW}⚠ API key not found in .env.local${NC}"
    fi
else
    echo -e "${YELLOW}⚠ .env.local not found${NC}"
fi
echo ""

# Step 3: Deploy to Vercel (preview)
echo -e "${BLUE}Step 3: Deploying to Vercel (preview)...${NC}"
echo "This will create a preview deployment first."
echo ""
vercel

echo ""
echo "=========================================="
echo -e "${GREEN}Preview Deployment Complete!${NC}"
echo "=========================================="
echo ""
echo "Next steps:"
echo "1. Test your preview deployment URL"
echo "2. If it works, deploy to production with:"
echo -e "   ${YELLOW}vercel --prod${NC}"
echo ""
echo "Don't forget to add your environment variable:"
echo -e "   ${YELLOW}vercel env add ANTHROPIC_API_KEY${NC}"
echo "   Then paste your API key when prompted."
echo ""
