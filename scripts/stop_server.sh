#!/bin/bash

echo "Stopping application..."

pkill -f "node server.js" || true

echo "Application stopped successfully"

