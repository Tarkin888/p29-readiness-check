/// <reference types="node" />
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getLeadDeliveryActions } from './leadRules.ts';

test('an initial submission always sends the notification email and only sends the webhook with consent', () => {
  assert.deepEqual(getLeadDeliveryActions(false, false, false), { email: true, webhook: false });
  assert.deepEqual(getLeadDeliveryActions(false, false, true), { email: true, webhook: true });
});

test('an ordinary details update sends neither email nor webhook', () => {
  assert.deepEqual(getLeadDeliveryActions(true, false, false), { email: false, webhook: false });
  assert.deepEqual(getLeadDeliveryActions(true, true, true), { email: false, webhook: false });
});

test('an update sends the email and consent-gated webhook only when consent changes from false to true', () => {
  assert.deepEqual(getLeadDeliveryActions(true, false, true), { email: true, webhook: true });
});

test('withdrawing consent on an update sends neither email nor webhook', () => {
  assert.deepEqual(getLeadDeliveryActions(true, true, false), { email: false, webhook: false });
});
