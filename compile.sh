#!/bin/bash
# Simple TypeScript compiler wrapper that uses proper settings
tsc --target ES2020 --lib ES2020,DOM "$@"
