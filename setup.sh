#!/bin/bash

# Author: Rachit
# Date: 08 Aug, 2025
# Purpose: Installation Script: Git, Node.js, npm

# Update and upgrade system
echo "🔄 Updating system..."
sudo apt update && sudo apt upgrade -y

# Install Git
echo "📦 Installing Git..."
sudo apt install git -y

# Install Node.js and npm
echo "📦 Installing Node.js and npm..."
sudo apt install nodejs npm -y

# Show installed versions
echo "✅ Installation complete. Versions:"
echo -n "Git version: " && git --version
echo -n "Node.js version: " && nodejs --version
echo -n "npm version: " && npm --version