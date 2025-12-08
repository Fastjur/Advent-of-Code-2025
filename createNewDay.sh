#!/bin/bash

# Script to create a new Advent of Code day structure
# Usage: ./createNewDay.sh <day_number>

if [ -z "$1" ]; then
  echo "Usage: ./createNewDay.sh <day_number>"
  echo "Example: ./createNewDay.sh 6"
  exit 1
fi

DAY_NUM=$1
DAY_PADDED=$(printf "day%02d" $DAY_NUM)

# Create directories
echo "Creating directory structure for $DAY_PADDED..."

# Create data directories
mkdir -p "data/examples/$DAY_PADDED"
mkdir -p "data/inputs/$DAY_PADDED"

# Create src/days directory
mkdir -p "src/days/$DAY_PADDED"

# Create example data files
touch "data/examples/$DAY_PADDED/part1.txt"
touch "data/examples/$DAY_PADDED/part2.txt"

# Create input data files
touch "data/inputs/$DAY_PADDED/part1.txt"
touch "data/inputs/$DAY_PADDED/part2.txt"

# Create index.ts template
cat > "src/days/$DAY_PADDED/index.ts" << 'EOF'
/**
 * Advent of Code 2025 - Day DAY_NUM
 */

export function part1(input: string): number {
  // Parse input
  const lines = input.trim().split('\n');

  // TODO: Implement solution for part 1

  return 0;
}

export function part2(input: string): number {
  // Parse input
  const lines = input.trim().split('\n');

  // TODO: Implement solution for part 2

  return 0;
}
EOF

# Replace DAY_NUM placeholder with actual day number
sed -i '' "s/DAY_NUM/$DAY_NUM/g" "src/days/$DAY_PADDED/index.ts"

echo "✅ Successfully created structure for $DAY_PADDED!"
echo ""
echo "Created:"
echo "  - data/examples/$DAY_PADDED/part1.txt"
echo "  - data/examples/$DAY_PADDED/part2.txt"
echo "  - data/inputs/$DAY_PADDED/part1.txt"
echo "  - data/inputs/$DAY_PADDED/part2.txt"
echo "  - src/days/$DAY_PADDED/index.ts"
