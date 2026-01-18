#!/bin/bash

# ============================================
# SPLIT - Start Local Development Server
# macOS/Linux Bash Script
# ============================================

echo ""
echo "========================================"
echo "  SPLIT - Development Server Starter"
echo "========================================"
echo ""

# Check if Python 3 is installed
if ! command -v python3 &> /dev/null; then
    echo "[ERROR] Python 3 not found!"
    echo "Please install Python 3 from https://www.python.org/"
    exit 1
fi

echo "[OK] Python 3 found!"
echo ""
echo "Starting development server..."
echo ""
echo "========================================"
echo "  Server is running!"
echo "  URL: http://localhost:8000"
echo "========================================"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Change to script directory
cd "$(dirname "$0")"

# Start Python HTTP server on port 8000
python3 -m http.server 8000
