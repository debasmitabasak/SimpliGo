import { getDateRange, getDayOfWeek } from './dateUtils'
import { entryFees } from '../data/entryFees'
import { localFood } from '../data/localFood'

let actCounter = 0
const nextId = (day) => `act_${day}_${++actCounter}`

const dayTitles = [
  'Arrival & First Impressions',
  'Exploring the Heart',
  'Discovering Hidden Gems',
  'Deep Dive & Culture',
  'Nature & Adventure',
  'Local Life & Markets',
  'Scenic Routes & Memories'
]

const mealTimes = {
  breakfast: { time: '8:30 AM', endTime: '9:15 AM' },
  lunch: { time: '12:30 PM', endTime: '1:30 PM' },
  teaBreak: { time: '4:00 PM', endTime: '4:30 PM' },
  dinner: { time: '7:30 PM', endTime: '8:30 PM' }
}

function buildMeal(day, slot, destId, usedDishes) {
  const dishes = localFood[destId] || []
  const available = dishes.filter(d => !usedDishes.has(d.name))
  const dish = available.length > 0
    ? available[Math.floor(Math.random() * available.length)]
    : dishes[0]

  const labels = { breakfast: 'Breakfast', lunch: 'Lunch', teaBreak: 'Tea Break', dinner: 'Dinner' }
  const name = dish
    ? `${labels[slot]} — Try ${dish.name}`
    : `${labels[slot]}`
  const desc = dish?.description || `Enjoy local ${labels[slot].toLowerCase()}`
  const cost = dish?.estimatedCost || (slot === 'teaBreak' ? 50 : 300)

  if (dish) usedDishes.add(dish.name)

  return {
    id: nextId(day),
    time: mealTimes[slot].time,
    endTime: mealTimes[slot].endTime,
    name,
    type: 'food',
    description: desc,
    cost,
    icon: slot === 'teaBreak' ? 'coffee' : 'utensils',
    placeId: null
  }
}

function buildAttraction(day, place, fee, startHour, duration = 1.5) {
  const startH = Math.floor(startHour)
  const startM = startHour % 1 >= 0.5 ? '30' : '00'
  const endHour = startHour + duration
  const endH = Math.floor(endHour)
  const endM = endHour % 1 >= 0.5 ? '30' : '00'
  const fmt = (h, m) => `${h > 12 ? h - 12 : h}:${m} ${h >= 12 ? 'PM' : 'AM'}`

  return {
    id: nextId(day),
    time: fmt(startH, startM),
    endTime: fmt(endH, endM),
    name: place.name,
    type: 'attraction',
    description: `Visit ${place.name}${place.vicinity ? ` — ${place.vicinity}` : ''}`,
    cost: fee?.indianFee || 0,
    icon: 'map-pin',
    placeId: place.placeId
  }
}

/**
 * Generate a day-wise itinerary
 */
export function generateItinerary({ destinationId, startDate, endDate, interests = [], attractions = [], budgetTier = 'standard' }) {
  actCounter = 0
  const dates = getDateRange(startDate, endDate)
  const totalDays = dates.length
  const fees = entryFees[destinationId] || []
  const usedDishes = new Set()

  // Sort attractions: higher rated first
  const sorted = [...attractions].sort((a, b) => (b.rating || 0) - (a.rating || 0))
  let attrIndex = 0
  const nextAttr = () => sorted[attrIndex++ % Math.max(sorted.length, 1)]

  return dates.map((date, i) => {
    const dayNum = i + 1
    const isFirst = i === 0
    const isLast = i === totalDays - 1
    const title = isFirst ? 'Arrival & First Impressions'
      : isLast ? 'Farewell & Departure'
      : dayTitles[Math.min(i, dayTitles.length - 1)]
    const activities = []

    if (isFirst) {
      // Arrival day
      activities.push({ id: nextId(dayNum), time: '10:00 AM', endTime: '10:30 AM', name: 'Arrive at Destination', type: 'transport', description: 'Arrive and collect luggage', cost: 0, icon: 'plane-landing', placeId: null })
      activities.push({ id: nextId(dayNum), time: '11:00 AM', endTime: '12:00 PM', name: 'Hotel Check-in', type: 'hotel', description: 'Check into hotel and freshen up', cost: 0, icon: 'bed', placeId: null })
      activities.push(buildMeal(dayNum, 'lunch', destinationId, usedDishes))
      // 1-2 attractions
      if (sorted.length > 0) {
        const a = nextAttr()
        const fee = fees.find(f => a.name?.toLowerCase().includes(f.name.toLowerCase()))
        activities.push(buildAttraction(dayNum, a, fee, 14.5))
      }
      activities.push(buildMeal(dayNum, 'teaBreak', destinationId, usedDishes))
      if (sorted.length > 1) {
        const a = nextAttr()
        const fee = fees.find(f => a.name?.toLowerCase().includes(f.name.toLowerCase()))
        activities.push(buildAttraction(dayNum, a, fee, 17))
      }
      activities.push(buildMeal(dayNum, 'dinner', destinationId, usedDishes))
    } else if (isLast) {
      // Departure day
      activities.push(buildMeal(dayNum, 'breakfast', destinationId, usedDishes))
      activities.push({ id: nextId(dayNum), time: '9:30 AM', endTime: '10:30 AM', name: 'Last-Minute Shopping', type: 'shopping', description: 'Pick up souvenirs and local specialties', cost: budgetTier === 'premium' ? 2000 : budgetTier === 'standard' ? 1000 : 500, icon: 'shopping-bag', placeId: null })
      activities.push({ id: nextId(dayNum), time: '11:00 AM', endTime: '11:30 AM', name: 'Hotel Checkout', type: 'hotel', description: 'Check out of hotel', cost: 0, icon: 'bed', placeId: null })
      activities.push(buildMeal(dayNum, 'lunch', destinationId, usedDishes))
      activities.push({ id: nextId(dayNum), time: '2:00 PM', endTime: '2:30 PM', name: 'Depart from Destination', type: 'transport', description: 'Head to airport/station for return journey', cost: 0, icon: 'plane', placeId: null })
    } else {
      // Full day
      activities.push(buildMeal(dayNum, 'breakfast', destinationId, usedDishes))
      // Morning attractions (2)
      for (let j = 0; j < 2 && sorted.length > 0; j++) {
        const a = nextAttr()
        const fee = fees.find(f => a.name?.toLowerCase().includes(f.name.toLowerCase()))
        activities.push(buildAttraction(dayNum, a, fee, 9.5 + j * 1.5))
      }
      activities.push(buildMeal(dayNum, 'lunch', destinationId, usedDishes))
      // Afternoon attractions (1-2)
      for (let j = 0; j < (totalDays <= 3 ? 2 : 1) && sorted.length > 0; j++) {
        const a = nextAttr()
        const fee = fees.find(f => a.name?.toLowerCase().includes(f.name.toLowerCase()))
        activities.push(buildAttraction(dayNum, a, fee, 14 + j * 1.5))
      }
      activities.push(buildMeal(dayNum, 'teaBreak', destinationId, usedDishes))
      // Evening activity
      activities.push({ id: nextId(dayNum), time: '5:00 PM', endTime: '6:30 PM', name: 'Evening Exploration', type: dayNum % 2 === 0 ? 'shopping' : 'attraction', description: 'Explore local markets, streets, or evening attractions', cost: 200, icon: dayNum % 2 === 0 ? 'shopping-bag' : 'compass', placeId: null })
      activities.push(buildMeal(dayNum, 'dinner', destinationId, usedDishes))
    }

    const dailyCost = activities.reduce((sum, a) => sum + (a.cost || 0), 0)
    return { day: dayNum, date, title, activities, dailyCost }
  })
}
