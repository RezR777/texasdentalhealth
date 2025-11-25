#!/usr/bin/env bash
set -e
IMAGE=texasdentalhealth/site:latest
echo "Building docker image..."
docker build -t $IMAGE ..
echo "To run locally: docker run -p 4000:4000 $IMAGE"
