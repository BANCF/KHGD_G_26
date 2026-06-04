#!/usr/bin/env node
/**
 * Apply all exercise upgrades from JSON files to index.js
 * Usage: node apply_all_upgrades.js
 */

const fs = require('fs');
const path = require('path');

const BASE_DIR = 'f:\\ag';
const INDEX_FILE = path.join(BASE_DIR, 'index.js');

// Load all upgrade files
const upgradeFiles = [
  'upgrades_week2.json',
  'upgrades_week3.json',
  'upgrades_week4_6.json',
  'upgrades_week7_8.json'
];

let allUpgrades = {};

// Combine all upgrades
for (const file of upgradeFiles) {
  const filePath = path.join(BASE_DIR, file);
  if (fs.existsSync(filePath)) {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    allUpgrades = { ...allUpgrades, ...data };
    console.log(`✓ Loaded ${file}`);
  }
}

// Read index.js
let content = fs.readFileSync(INDEX_FILE, 'utf-8');
let updated = 0;

// Apply each upgrade
for (const [exerciseId, upgrade] of Object.entries(allUpgrades)) {
  // Find the exercise block
  const escapedId = exerciseId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  
  // Pattern: id: "TT2.G1", title: "...", text: "...", sample: "..."
  const pattern = new RegExp(
    `(id:\\s*"${escapedId}"[^}]*?text:\\s*)"([^"]*?)(".*?sample:\\s*)"([^"]*?)"`,
    'gs'
  );
  
  const newText = upgrade.text.replace(/"/g, '\\"');
  const newSample = upgrade.sample.replace(/"/g, '\\"');
  
  if (content.includes(`id: "${exerciseId}"`)) {
    // Do targeted replacement
    const oldPattern = new RegExp(
      `(id:\\s*"${escapedId}"[\\s\\S]*?)text:\\s*"[^"]*?"([\\s\\S]*?)sample:\\s*"[^"]*?"`,
      'g'
    );
    
    content = content.replace(oldPattern, 
      `$1text: "${newText}"$2sample: "${newSample}"`
    );
    
    console.log(`✓ Updated ${exerciseId}`);
    updated++;
  } else {
    console.log(`✗ NOT FOUND: ${exerciseId}`);
  }
}

// Write updated content
fs.writeFileSync(INDEX_FILE, content, 'utf-8');
console.log(`\n✓✓✓ Total updated: ${updated} exercises\n✓ Saved to index.js`);
