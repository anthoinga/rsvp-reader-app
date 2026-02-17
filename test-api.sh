#!/bin/bash

# RSVP Reader API Test Script
# This script verifies your API setup is working correctly

echo "=========================================="
echo "RSVP Reader API Test"
echo "=========================================="
echo ""

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Test 1: Check if server is running
echo "Test 1: Checking if development server is running..."
if curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 | grep -q "200"; then
    echo -e "${GREEN}✓ Server is running${NC}"
else
    echo -e "${RED}✗ Server is NOT running${NC}"
    echo -e "${YELLOW}  Run: npm run dev${NC}"
    exit 1
fi
echo ""

# Test 2: Check API health
echo "Test 2: Checking API health endpoint..."
HEALTH=$(curl -s http://localhost:3000/api/health)
if echo "$HEALTH" | grep -q '"status":"ok"'; then
    echo -e "${GREEN}✓ Health check passed${NC}"

    # Check if API key is configured
    if echo "$HEALTH" | grep -q '"apiKeyConfigured":true'; then
        echo -e "${GREEN}✓ API key is configured${NC}"
    else
        echo -e "${RED}✗ API key is NOT configured${NC}"
        echo -e "${YELLOW}  Check your .env.local file${NC}"
        exit 1
    fi
else
    echo -e "${RED}✗ Health check failed${NC}"
    exit 1
fi
echo ""

# Test 3: Test chat endpoint
echo "Test 3: Testing chat endpoint..."
RESPONSE=$(curl -s -X POST http://localhost:3000/api/chat \
  -H 'Content-Type: application/json' \
  -d '{"query":"Say hello","language":"en"}')

if echo "$RESPONSE" | grep -q '"response"'; then
    echo -e "${GREEN}✓ Chat endpoint working${NC}"

    # Show response preview
    PREVIEW=$(echo "$RESPONSE" | python3 -c "import sys, json; data = json.load(sys.stdin); print(data['response'][:80] + '...' if len(data['response']) > 80 else data['response'])" 2>/dev/null)
    if [ ! -z "$PREVIEW" ]; then
        echo -e "  Response: $PREVIEW"
    fi

    # Show tokens used
    TOKENS=$(echo "$RESPONSE" | python3 -c "import sys, json; print(json.load(sys.stdin).get('tokensUsed', 'N/A'))" 2>/dev/null)
    if [ ! -z "$TOKENS" ]; then
        echo -e "  Tokens used: $TOKENS"
    fi
else
    echo -e "${RED}✗ Chat endpoint failed${NC}"
    echo -e "${YELLOW}  Response: $RESPONSE${NC}"
    exit 1
fi
echo ""

# Test 4: Check .env.local
echo "Test 4: Verifying .env.local configuration..."
if [ -f .env.local ]; then
    echo -e "${GREEN}✓ .env.local file exists${NC}"

    if grep -q "ANTHROPIC_API_KEY=sk-ant-" .env.local; then
        echo -e "${GREEN}✓ API key format looks correct${NC}"
    else
        echo -e "${YELLOW}⚠ API key format may be incorrect${NC}"
        echo -e "${YELLOW}  Should start with: sk-ant-api03-${NC}"
    fi
else
    echo -e "${RED}✗ .env.local file not found${NC}"
    echo -e "${YELLOW}  Create it with: ANTHROPIC_API_KEY=your-key-here${NC}"
    exit 1
fi
echo ""

# All tests passed!
echo "=========================================="
echo -e "${GREEN}✓ All tests passed!${NC}"
echo "=========================================="
echo ""
echo "Your API is working correctly!"
echo "Open http://localhost:3000 in your browser and start using the app."
echo ""
echo "If you still see errors in the browser:"
echo "1. Open browser DevTools (F12)"
echo "2. Check the Console tab for errors"
echo "3. Try clearing browser cache"
echo "4. See TROUBLESHOOTING.md for detailed help"
