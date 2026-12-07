/// <reference types="node" />
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getRouteTitle } from './RouteTitle';

test('profile title reflects whether the assessment details are being edited', () => {
  assert.equal(getRouteTitle('/assessment/profile'), 'Your Score | Provision 29 Readiness Assessment');
  assert.equal(getRouteTitle('/assessment/profile', true), 'Update your details | Provision 29 Readiness Assessment');
});
