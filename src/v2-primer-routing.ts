export const PRIMER_V2_BASELINE = {
  targetDsh: '0.3.0-rc.3',
  targetCordis: '4.2.1',
  primaryEntryGuide: 'dsh-plugin-guide',
  checkerPackage: 'dsh-standards',
} as const;

export function routeNewPluginAuthor(goal: 'learn' | 'scaffold' | 'audit'): string {
  if (goal === 'learn') return PRIMER_V2_BASELINE.primaryEntryGuide;
  if (goal === 'scaffold') return 'dsh-dev init';
  return PRIMER_V2_BASELINE.checkerPackage;
}
