import { asyncHandler } from '../middleware/asyncHandler.js';
import { experience, portfolioProfile, portfolioStats, skills } from '../data/portfolioSeed.js';

export const getPortfolioData = asyncHandler(async (req, res) => {
  res.json({ profile: portfolioProfile, stats: portfolioStats, skills, experience });
});
