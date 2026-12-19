import english from './english';
import logic from './logic';
import personality from './personality';
import ai from './ai';

// Order: English -> Logical & Numerical -> Personality -> AI Self-Efficacy
export const PHASES = [english, logic, personality, ai];
export const DURATION_MS = 30 * 60 * 1000;
export const POSITION = '...';
