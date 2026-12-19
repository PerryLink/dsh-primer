import { describe, expect, it } from 'vitest';
import { PRIMER_V2_BASELINE, routeNewPluginAuthor } from '../src/v2-primer-routing.js';

describe('dsh-primer v2 routing and baseline', () => {
  it('routes authors cleanly across guide, scaffold, and standards', () => {
    expect(PRIMER_V2_BASELINE.targetDsh).toBe('0.3.0-rc.3');
    expect(routeNewPluginAuthor('learn')).toBe('dsh-plugin-guide');
    expect(routeNewPluginAuthor('scaffold')).toBe('dsh-dev init');
    expect(routeNewPluginAuthor('audit')).toBe('dsh-standards');
  });
});
