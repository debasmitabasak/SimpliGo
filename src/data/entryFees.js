export const entryFees = {
  agra: [
    { name: 'Taj Mahal', indianFee: 50, foreignerFee: 1100, childFee: 0, note: 'Free for children under 15', timings: '6:00 AM - 6:30 PM (Closed on Fridays)' },
    { name: 'Agra Fort', indianFee: 35, foreignerFee: 550, childFee: 0, timings: '6:00 AM - 6:00 PM' },
    { name: 'Fatehpur Sikri', indianFee: 40, foreignerFee: 510, childFee: 0, timings: '6:00 AM - 6:00 PM' },
    { name: 'Itimad-ud-Daulah', indianFee: 25, foreignerFee: 110, childFee: 0, timings: '6:00 AM - 6:00 PM' }
  ],
  jaipur: [
    { name: 'Amber Fort', indianFee: 100, foreignerFee: 500, childFee: 10, timings: '8:00 AM - 5:30 PM' },
    { name: 'Hawa Mahal', indianFee: 50, foreignerFee: 200, childFee: 0, timings: '9:00 AM - 4:30 PM' },
    { name: 'City Palace', indianFee: 200, foreignerFee: 700, childFee: 100, timings: '9:30 AM - 5:00 PM' },
    { name: 'Nahargarh Fort', indianFee: 50, foreignerFee: 200, childFee: 0, timings: '10:00 AM - 5:30 PM' },
    { name: 'Jantar Mantar', indianFee: 40, foreignerFee: 200, childFee: 0, timings: '9:00 AM - 4:30 PM' }
  ],
  goa: [
    { name: 'Basilica of Bom Jesus', indianFee: 0, foreignerFee: 0, childFee: 0, timings: '9:00 AM - 6:30 PM' },
    { name: 'Se Cathedral', indianFee: 0, foreignerFee: 0, childFee: 0, timings: '7:30 AM - 6:00 PM' },
    { name: 'Fort Aguada', indianFee: 0, foreignerFee: 0, childFee: 0, timings: '9:30 AM - 6:00 PM' },
    { name: 'Dudhsagar Falls Trek', indianFee: 400, foreignerFee: 400, childFee: 200, note: 'Jeep safari cost', timings: '7:00 AM - 4:00 PM' }
  ],
  manali: [
    { name: 'Hadimba Temple', indianFee: 0, foreignerFee: 0, childFee: 0, timings: '8:00 AM - 6:00 PM' },
    { name: 'Solang Valley', indianFee: 0, foreignerFee: 0, childFee: 0, note: 'Activities charged separately', timings: '9:00 AM - 5:00 PM' },
    { name: 'Rohtang Pass', indianFee: 550, foreignerFee: 550, childFee: 0, note: 'Permit required', timings: '6:00 AM - 4:00 PM' },
    { name: 'Manali Sanctuary', indianFee: 20, foreignerFee: 100, childFee: 10, timings: '10:00 AM - 5:00 PM' }
  ],
  varanasi: [
    { name: 'Kashi Vishwanath Temple', indianFee: 0, foreignerFee: 0, childFee: 0, timings: '3:00 AM - 11:00 PM' },
    { name: 'Sarnath Museum', indianFee: 25, foreignerFee: 300, childFee: 0, timings: '9:00 AM - 5:00 PM (Closed Fridays)' },
    { name: 'Ramnagar Fort Museum', indianFee: 15, foreignerFee: 150, childFee: 5, timings: '10:00 AM - 5:00 PM' },
    { name: 'Ganga Aarti (Dasaswamedh)', indianFee: 0, foreignerFee: 0, childFee: 0, note: 'Free to watch from ghats', timings: '6:45 PM - 7:45 PM' }
  ],
  kerala: [
    { name: 'Alleppey Houseboat (shared)', indianFee: 1500, foreignerFee: 2000, childFee: 750, note: 'Per person for day cruise', timings: '9:00 AM - 5:00 PM' },
    { name: 'Periyar Wildlife Sanctuary', indianFee: 35, foreignerFee: 450, childFee: 15, timings: '6:00 AM - 6:00 PM' },
    { name: 'Munnar Tea Museum', indianFee: 75, foreignerFee: 125, childFee: 35, timings: '9:00 AM - 4:00 PM' }
  ],
  udaipur: [
    { name: 'City Palace', indianFee: 300, foreignerFee: 300, childFee: 100, timings: '9:30 AM - 5:30 PM' },
    { name: 'Lake Pichola Boat Ride', indianFee: 400, foreignerFee: 700, childFee: 200, timings: '10:00 AM - 6:00 PM' },
    { name: 'Sajjangarh Monsoon Palace', indianFee: 80, foreignerFee: 240, childFee: 40, timings: '9:00 AM - 6:00 PM' }
  ],
  rishikesh: [
    { name: 'Beatles Ashram', indianFee: 25, foreignerFee: 600, childFee: 0, timings: '9:00 AM - 4:00 PM' },
    { name: 'White Water Rafting (16km)', indianFee: 1000, foreignerFee: 1500, childFee: 0, note: 'Min age 14', timings: '8:00 AM - 3:00 PM' },
    { name: 'Bungee Jumping', indianFee: 3550, foreignerFee: 3550, childFee: 0, note: 'Min age 12, max weight 110kg', timings: '9:00 AM - 5:00 PM' }
  ],
  shimla: [
    { name: 'Viceregal Lodge', indianFee: 40, foreignerFee: 120, childFee: 15, timings: '10:00 AM - 5:00 PM' },
    { name: 'Jakhoo Temple', indianFee: 0, foreignerFee: 0, childFee: 0, timings: '5:00 AM - 9:00 PM' },
    { name: 'Toy Train (Kalka-Shimla)', indianFee: 370, foreignerFee: 370, childFee: 185, note: 'Chair car fare', timings: 'Multiple departures' }
  ],
  darjeeling: [
    { name: 'Tiger Hill Sunrise', indianFee: 30, foreignerFee: 30, childFee: 15, note: 'Plus vehicle charges', timings: '4:00 AM - 6:00 AM' },
    { name: 'Darjeeling Himalayan Railway', indianFee: 800, foreignerFee: 800, childFee: 400, note: 'Joy ride 2-hour', timings: '10:00 AM & 2:00 PM' },
    { name: 'Padmaja Naidu Zoo', indianFee: 60, foreignerFee: 100, childFee: 30, timings: '8:30 AM - 4:00 PM (Closed Thursdays)' }
  ],
  hyderabad: [
    { name: 'Charminar', indianFee: 25, foreignerFee: 300, childFee: 0, timings: '9:00 AM - 5:30 PM' },
    { name: 'Golconda Fort', indianFee: 25, foreignerFee: 300, childFee: 0, timings: '8:00 AM - 5:30 PM' },
    { name: 'Salar Jung Museum', indianFee: 20, foreignerFee: 500, childFee: 0, timings: '10:00 AM - 5:00 PM (Closed Fridays)' },
    { name: 'Ramoji Film City', indianFee: 1150, foreignerFee: 1150, childFee: 950, timings: '9:00 AM - 8:00 PM' }
  ],
  mysore: [
    { name: 'Mysore Palace', indianFee: 70, foreignerFee: 200, childFee: 30, timings: '10:00 AM - 5:30 PM' },
    { name: 'Chamundi Hill Temple', indianFee: 0, foreignerFee: 0, childFee: 0, timings: '7:30 AM - 2:00 PM, 3:30 PM - 6:00 PM' },
    { name: 'Brindavan Gardens', indianFee: 20, foreignerFee: 100, childFee: 10, timings: '6:30 AM - 8:00 PM' }
  ],
  ooty: [
    { name: 'Botanical Garden', indianFee: 30, foreignerFee: 50, childFee: 15, timings: '8:00 AM - 6:30 PM' },
    { name: 'Nilgiri Mountain Railway', indianFee: 250, foreignerFee: 250, childFee: 125, note: 'Ooty-Coonoor section', timings: 'Multiple departures' },
    { name: 'Doddabetta Peak', indianFee: 0, foreignerFee: 0, childFee: 0, timings: '7:00 AM - 6:00 PM' }
  ],
  andaman: [
    { name: 'Cellular Jail', indianFee: 30, foreignerFee: 30, childFee: 0, timings: '9:00 AM - 5:00 PM' },
    { name: 'Radhanagar Beach', indianFee: 0, foreignerFee: 0, childFee: 0, timings: '7:00 AM - 5:00 PM' },
    { name: 'Scuba Diving (Havelock)', indianFee: 3500, foreignerFee: 4500, childFee: 0, note: 'Beginner dive, min age 10', timings: '8:00 AM - 3:00 PM' }
  ],
  'leh-ladakh': [
    { name: 'Pangong Lake', indianFee: 100, foreignerFee: 600, childFee: 0, note: 'Inner Line Permit required', timings: 'Daylight hours' },
    { name: 'Nubra Valley', indianFee: 100, foreignerFee: 600, childFee: 0, note: 'Inner Line Permit required', timings: 'Daylight hours' },
    { name: 'Hemis Monastery', indianFee: 50, foreignerFee: 50, childFee: 0, timings: '8:00 AM - 1:00 PM, 2:00 PM - 6:00 PM' },
    { name: 'Leh Palace', indianFee: 25, foreignerFee: 300, childFee: 0, timings: '7:00 AM - 4:00 PM' }
  ]
}
