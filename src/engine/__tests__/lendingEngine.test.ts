import { describe, expect, it } from 'vitest';
import { CLOUDKAPTAN_LENDING_TRACKS } from '../../data/lendingTracks';
import { evaluateLendingModel } from '../lendingEngine';

describe('evaluateLendingModel', () => {
  const track = CLOUDKAPTAN_LENDING_TRACKS[0];

  it('produces 6 credit risk bands with decreasing approval and valid KPIs', () => {
    const summary = evaluateLendingModel(track, track.defaultLevers);
    expect(summary.bands).toHaveLength(6);
    expect(summary.autoDecisionPct).toBeGreaterThan(50);
    expect(summary.defaultRiskPct).toBeGreaterThan(0);

    for (let i = 1; i < summary.bands.length; i += 1) {
      expect(summary.bands[i].approvalPct).toBeLessThanOrEqual(summary.bands[i - 1].approvalPct);
    }
  });

  it('cuts decision time when MuleSoft real-time sync is enabled', () => {
    const manual = evaluateLendingModel(track, {
      ...track.defaultLevers,
      muleSoftSyncEnabled: false,
    });
    const synced = evaluateLendingModel(track, {
      ...track.defaultLevers,
      muleSoftSyncEnabled: true,
    });

    expect(synced.decisionTimeMins).toBeLessThan(manual.decisionTimeMins);
  });
});
