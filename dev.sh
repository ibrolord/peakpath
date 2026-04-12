#!/bin/bash
export PATH="/tmp/node-v22.13.1-darwin-arm64/bin:$PATH"
exec node node_modules/next/dist/bin/next dev --port 3000
