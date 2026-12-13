import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CLINICAL_IMPACT_HEADER,
  COMMUNITY_ORBIT_NODES,
  DEFAULT_ROI_MILESTONE_INDEX,
  ROI_GROWTH_MILESTONES,
  SOCIAL_ORBIT_PLATFORMS,
  easeOutExpoImpact,
  formatImpactMetric,
  getNearestRoiMilestoneIndex,
} from './clinicalImpact.ts';

test('CLINICAL_IMPACT_HEADER defines exact headline and subline copy', () => {
  assert.equal(CLINICAL_IMPACT_HEADER.headline, 'Verified Clinical Impact & Growth.');
  assert.equal(
    CLINICAL_IMPACT_HEADER.subline,
    'Measurable organic scale across patient acquisition, reach, and practice revenue.'
  );
});

test('SOCIAL_ORBIT_PLATFORMS defines 5 core social channels with bounded bobbing durations', () => {
  assert.equal(SOCIAL_ORBIT_PLATFORMS.length, 5);
  const ids = SOCIAL_ORBIT_PLATFORMS.map((item) => item.id);
  assert.deepEqual(ids, ['youtube', 'instagram', 'linkedin', 'tiktok', 'facebook']);
  for (const platform of SOCIAL_ORBIT_PLATFORMS) {
    assert.ok(platform.bobDuration >= 2.8 && platform.bobDuration <= 3.6);
  }
});

test('COMMUNITY_ORBIT_NODES defines 7 orbiting photographic practitioner and patient portraits', () => {
  assert.equal(COMMUNITY_ORBIT_NODES.length, 7);
  for (const node of COMMUNITY_ORBIT_NODES) {
    assert.equal(node.variant, 'photo');
    assert.ok(node.imageSrc.startsWith('/src/assets/images/'));
  }
});

test('formatImpactMetric formats currency, grouped integers, and decimals accurately', () => {
  assert.equal(
    formatImpactMetric(14.8, { prefix: '$', suffix: 'M+', decimals: 1 }),
    '$14.8M+'
  );
  assert.equal(
    formatImpactMetric(48.5, { suffix: 'M+', decimals: 1 }),
    '48.5M+'
  );
  assert.equal(formatImpactMetric(420, { suffix: 'K+' }), '420K+');
  assert.equal(
    formatImpactMetric(19400, { suffix: '+', useGrouping: true }),
    '19,400+'
  );
  assert.equal(
    formatImpactMetric(1280, { suffix: '+', useGrouping: true }),
    '1,280+'
  );
  assert.equal(easeOutExpoImpact(0), 0);
  assert.equal(easeOutExpoImpact(1), 1);
});

test('ROI_GROWTH_MILESTONES and getNearestRoiMilestoneIndex snap cleanly across Q1–Q4', () => {
  assert.equal(ROI_GROWTH_MILESTONES.length, 4);
  assert.equal(ROI_GROWTH_MILESTONES[DEFAULT_ROI_MILESTONE_INDEX].roiLabel, '+312%');
  assert.equal(getNearestRoiMilestoneIndex(50), 0);
  assert.equal(getNearestRoiMilestoneIndex(100), 1);
  assert.equal(getNearestRoiMilestoneIndex(138), 2);
  assert.equal(getNearestRoiMilestoneIndex(195), 3);
  assert.equal(getNearestRoiMilestoneIndex(Number.NaN), DEFAULT_ROI_MILESTONE_INDEX);
});
