import { RegExpMatcher, englishDataset, englishRecommendedTransformers } from "obscenity";

// Shared by the leaderboard form and its API so a rude set of initials is
// caught before posting and still refused if someone posts directly
const matcher = new RegExpMatcher({ ...englishDataset.build(), ...englishRecommendedTransformers });

export const isRude = (initials: string) => matcher.hasMatch(initials);
