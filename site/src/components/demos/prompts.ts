import type { DemoId } from '../../data/site';

export const demoPrompt: Record<DemoId, string> = {
  split: 'Scan the bill, tap what you had',
  event: 'Switch event type and language',
  salon: 'Drag the bookings around',
  rent: 'Mark the car, then return it',
  home: 'Run the house',
  stack: 'Tap to build an empire',
};
