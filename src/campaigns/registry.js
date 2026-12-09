import { christmasConfig } from './christmas/config';
import { christmasContent } from './christmas/content';

export const DEFAULT_THEME = 'standard';

export const CAMPAIGNS = {
  christmas: {
    ...christmasConfig,
    content: christmasContent,
  },
  // Future seasonal campaigns (e.g. new-year, valentines, summer, diwali, black-friday)
  // can be registered here with { id, label, active, palette, features, content }.
};

export function getActiveCampaign(themeId) {
  const campaign = CAMPAIGNS[themeId];
  if (campaign && campaign.active) {
    return campaign;
  }
  return null;
}

export function isThemeSupported(themeId) {
  if (themeId === 'standard') return true;
  const campaign = CAMPAIGNS[themeId];
  return Boolean(campaign && campaign.active);
}
