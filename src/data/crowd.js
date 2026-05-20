export const crowdData = {
  goa: {
    peakMonths: [11, 12, 1], moderateMonths: [2, 3, 10], offPeakMonths: [4, 5, 6, 7, 8, 9],
    festivals: [{ name: 'Christmas & New Year', month: 12, crowdLevel: 'extreme' }, { name: 'Carnival', month: 2, crowdLevel: 'high' }, { name: 'Sunburn Festival', month: 12, crowdLevel: 'high' }],
    weekendMultiplier: 1.3, bestHours: '7:00 AM - 10:00 AM', bestDays: ['Tuesday', 'Wednesday', 'Thursday']
  },
  jaipur: {
    peakMonths: [10, 11, 12, 1, 2], moderateMonths: [3, 9], offPeakMonths: [4, 5, 6, 7, 8],
    festivals: [{ name: 'Diwali', month: 10, crowdLevel: 'extreme' }, { name: 'Jaipur Literature Festival', month: 1, crowdLevel: 'high' }, { name: 'Teej Festival', month: 8, crowdLevel: 'high' }],
    weekendMultiplier: 1.2, bestHours: '8:00 AM - 10:00 AM', bestDays: ['Monday', 'Tuesday', 'Wednesday']
  },
  manali: {
    peakMonths: [5, 6, 12, 1], moderateMonths: [3, 4, 10], offPeakMonths: [7, 8, 9, 11, 2],
    festivals: [{ name: 'Winter Carnival', month: 1, crowdLevel: 'high' }, { name: 'Dussehra', month: 10, crowdLevel: 'extreme' }],
    weekendMultiplier: 1.4, bestHours: '7:00 AM - 9:00 AM', bestDays: ['Monday', 'Tuesday', 'Wednesday']
  },
  varanasi: {
    peakMonths: [10, 11, 12, 1, 2, 3], moderateMonths: [9], offPeakMonths: [4, 5, 6, 7, 8],
    festivals: [{ name: 'Dev Deepavali', month: 11, crowdLevel: 'extreme' }, { name: 'Maha Shivaratri', month: 2, crowdLevel: 'extreme' }, { name: 'Holi', month: 3, crowdLevel: 'high' }],
    weekendMultiplier: 1.2, bestHours: '5:00 AM - 7:00 AM', bestDays: ['Monday', 'Tuesday', 'Thursday']
  },
  kerala: {
    peakMonths: [12, 1, 2], moderateMonths: [9, 10, 11, 3], offPeakMonths: [4, 5, 6, 7, 8],
    festivals: [{ name: 'Onam', month: 8, crowdLevel: 'extreme' }, { name: 'Nehru Trophy Boat Race', month: 8, crowdLevel: 'high' }, { name: 'Thrissur Pooram', month: 4, crowdLevel: 'high' }],
    weekendMultiplier: 1.2, bestHours: '6:00 AM - 9:00 AM', bestDays: ['Monday', 'Tuesday', 'Wednesday']
  },
  udaipur: {
    peakMonths: [10, 11, 12, 1, 2], moderateMonths: [3, 9], offPeakMonths: [4, 5, 6, 7, 8],
    festivals: [{ name: 'Mewar Festival', month: 3, crowdLevel: 'high' }, { name: 'Diwali', month: 10, crowdLevel: 'high' }],
    weekendMultiplier: 1.3, bestHours: '8:00 AM - 10:00 AM', bestDays: ['Monday', 'Tuesday', 'Wednesday']
  },
  rishikesh: {
    peakMonths: [9, 10, 11, 3, 4, 5], moderateMonths: [2, 6], offPeakMonths: [7, 8, 12, 1],
    festivals: [{ name: 'International Yoga Festival', month: 3, crowdLevel: 'extreme' }, { name: 'Ganga Dussehra', month: 5, crowdLevel: 'high' }],
    weekendMultiplier: 1.4, bestHours: '6:00 AM - 9:00 AM', bestDays: ['Monday', 'Tuesday', 'Wednesday']
  },
  agra: {
    peakMonths: [10, 11, 12, 1, 2, 3], moderateMonths: [9], offPeakMonths: [4, 5, 6, 7, 8],
    festivals: [{ name: 'Taj Mahotsav', month: 2, crowdLevel: 'high' }, { name: 'Diwali', month: 10, crowdLevel: 'high' }],
    weekendMultiplier: 1.5, bestHours: '6:00 AM - 8:00 AM', bestDays: ['Monday', 'Tuesday', 'Thursday']
  },
  shimla: {
    peakMonths: [5, 6, 12, 1], moderateMonths: [3, 4, 10], offPeakMonths: [7, 8, 9, 11, 2],
    festivals: [{ name: 'Summer Festival', month: 5, crowdLevel: 'high' }, { name: 'Ice Skating Carnival', month: 1, crowdLevel: 'high' }],
    weekendMultiplier: 1.5, bestHours: '7:00 AM - 9:00 AM', bestDays: ['Monday', 'Tuesday', 'Wednesday']
  },
  darjeeling: {
    peakMonths: [3, 4, 5, 10, 11], moderateMonths: [2, 9, 12], offPeakMonths: [6, 7, 8, 1],
    festivals: [{ name: 'Tihar/Diwali', month: 10, crowdLevel: 'high' }],
    weekendMultiplier: 1.3, bestHours: '4:00 AM - 6:00 AM', bestDays: ['Monday', 'Tuesday', 'Wednesday']
  },
  hyderabad: {
    peakMonths: [10, 11, 12, 1, 2], moderateMonths: [3, 9], offPeakMonths: [4, 5, 6, 7, 8],
    festivals: [{ name: 'Bonalu', month: 7, crowdLevel: 'high' }, { name: 'Eid', month: 3, crowdLevel: 'extreme' }],
    weekendMultiplier: 1.3, bestHours: '8:00 AM - 10:00 AM', bestDays: ['Monday', 'Tuesday', 'Thursday']
  },
  mysore: {
    peakMonths: [10, 11, 12, 1], moderateMonths: [2, 9], offPeakMonths: [3, 4, 5, 6, 7, 8],
    festivals: [{ name: 'Dasara', month: 10, crowdLevel: 'extreme' }],
    weekendMultiplier: 1.3, bestHours: '9:00 AM - 11:00 AM', bestDays: ['Tuesday', 'Wednesday', 'Thursday']
  },
  ooty: {
    peakMonths: [4, 5, 10], moderateMonths: [3, 6, 11], offPeakMonths: [7, 8, 9, 12, 1, 2],
    festivals: [{ name: 'Summer Festival', month: 5, crowdLevel: 'high' }, { name: 'Tea Festival', month: 1, crowdLevel: 'moderate' }],
    weekendMultiplier: 1.4, bestHours: '7:00 AM - 9:00 AM', bestDays: ['Monday', 'Tuesday', 'Wednesday']
  },
  andaman: {
    peakMonths: [11, 12, 1, 2, 3], moderateMonths: [4, 10], offPeakMonths: [5, 6, 7, 8, 9],
    festivals: [{ name: 'Island Tourism Festival', month: 1, crowdLevel: 'high' }],
    weekendMultiplier: 1.1, bestHours: '7:00 AM - 10:00 AM', bestDays: ['Monday', 'Tuesday', 'Wednesday']
  },
  'leh-ladakh': {
    peakMonths: [6, 7, 8, 9], moderateMonths: [5, 10], offPeakMonths: [11, 12, 1, 2, 3, 4],
    festivals: [{ name: 'Hemis Festival', month: 6, crowdLevel: 'extreme' }, { name: 'Ladakh Festival', month: 9, crowdLevel: 'high' }],
    weekendMultiplier: 1.1, bestHours: '6:00 AM - 9:00 AM', bestDays: ['Monday', 'Tuesday', 'Wednesday']
  }
}
