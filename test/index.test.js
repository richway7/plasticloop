import test from 'node:test';
import assert from 'node:assert/strict';
import { hello, project, run, status } from '../src/index.js';

test('hello reports early-stage version', () => {
  assert.equal(hello(), 'PlasticLoop 0.1.0 (early-stage)');
});

test('status is honest about stability', () => {
  assert.equal(status().stable, false);
  assert.equal(project.status, 'early-stage');
});

test('run handles --version and --help', () => {
  assert.equal(run(['--version']), '0.1.0');
  assert.match(run(['--help']), /Usage:/);
});
