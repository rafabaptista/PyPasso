#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const testsDir = path.join(rootDir, 'src', '__tests__');

const requiredMappings = [
  { source: 'src/engine/errorTranslator.ts', test: 'src/__tests__/errorTranslator.test.ts' },
  { source: 'src/engine/pythonicCoach.ts', test: 'src/__tests__/pythonicCoach.test.ts' },
  { source: 'src/engine/fallbackPython.ts', test: 'src/__tests__/fallbackPython.test.ts' },
  { source: 'src/engine/pythonRuntime.ts', test: 'src/__tests__/pythonRuntime.test.ts' },
  { source: 'src/data/curriculum.ts', test: 'src/__tests__/curriculum.test.ts' },
  { source: 'src/data/lessonDeepDives.ts', test: 'src/__tests__/curriculum.test.ts' },
  { source: 'serverHelpers.ts', test: 'src/__tests__/serverHelpers.test.ts' },
];

const errors = [];

// 1. Verify required core module mappings exist
for (const { source, test } of requiredMappings) {
  const sourcePath = path.join(rootDir, source);
  const testPath = path.join(rootDir, test);
  if (fs.existsSync(sourcePath) && !fs.existsSync(testPath)) {
    errors.push(`Missing test file "${test}" for module "${source}".`);
  }
}

// 2. Verify every file in src/engine/ has a matching test file
const engineDir = path.join(rootDir, 'src', 'engine');
if (fs.existsSync(engineDir)) {
  for (const entry of fs.readdirSync(engineDir)) {
    if (!entry.endsWith('.ts') || entry.endsWith('.d.ts')) continue;
    const baseName = entry.replace(/\.ts$/, '');
    const expectedTest = path.join(testsDir, `${baseName}.test.ts`);
    if (!fs.existsSync(expectedTest)) {
      errors.push(`New engine module "src/engine/${entry}" is missing "src/__tests__/${baseName}.test.ts".`);
    }
  }
}

// 3. Scan all test files for forbidden .only / .skip / empty suites
if (!fs.existsSync(testsDir)) {
  errors.push('Test directory "src/__tests__" does not exist.');
} else {
  const testFiles = fs.readdirSync(testsDir).filter((file) => file.endsWith('.test.ts') || file.endsWith('.test.tsx'));
  if (testFiles.length === 0) {
    errors.push('No *.test.ts files found in "src/__tests__".');
  }

  for (const file of testFiles) {
    const content = fs.readFileSync(path.join(testsDir, file), 'utf8');
    if (/\b(?:describe|it|test)\.only\s*\(/.test(content)) {
      errors.push(`Forbidden ".only" found in "src/__tests__/${file}".`);
    }
    if (/\b(?:describe|it|test)\.skip\s*\(/.test(content)) {
      errors.push(`Forbidden ".skip" found in "src/__tests__/${file}".`);
    }
    if (!/\b(?:it|test)\s*\(/.test(content)) {
      errors.push(`Test file "src/__tests__/${file}" contains no test cases.`);
    }
  }
}

if (errors.length > 0) {
  console.error('Unit test coverage skill check FAILED:\n');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log('Unit test coverage skill check PASSED: all core modules have valid test suites.');
