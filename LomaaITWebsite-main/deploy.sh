#!/bin/bash
# Simple deployment script

echo "Creating deployment directory..."
mkdir -p deployment
cp -r public deployment/
cp package.json deployment/
cp next.config.ts deployment/
cp -r src deployment/

echo "Deployment files ready in ./deployment folder"
echo "You can upload these files to any static hosting service"
