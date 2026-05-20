import { getTransportCost, localTransport } from '../data/transport'
import { destinations } from '../data/destinations'
import { entryFees } from '../data/entryFees'

/**
 * Calculate complete estimated trip budget
 * @param {Object} params
 * @returns {Object} Budget breakdown
 */
export function calculateTotalBudget({
  sourceId, destinationId, days, travelers,
  budgetTier = 'standard',
  transportMode = 'train',
  transportTier = 'ac3',
  roundTrip = true
}) {
  const destination = destinations.find(d => d.id === destinationId)
  if (!destination) return null

  const transport = getTransportCost(sourceId, destinationId)

  // Transport cost
  let transportCost = 0
  if (transport && transport[transportMode]) {
    transportCost = transport[transportMode][transportTier] || 0
    if (roundTrip) transportCost *= 2
    transportCost *= travelers
  }

  // Accommodation (per night × nights × rooms needed)
  const nights = Math.max(days - 1, 1)
  const accommodationPerNight = {
    budget: 800, standard: 2500, premium: 6000
  }[budgetTier]
  const rooms = Math.ceil(travelers / 2)
  const accommodationCost = accommodationPerNight * nights * rooms

  // Food (daily per person)
  const foodPerDay = {
    budget: 500, standard: 1000, premium: 2500
  }[budgetTier]
  const foodCost = foodPerDay * days * travelers

  // Attractions (estimate based on entry fees)
  const fees = entryFees[destinationId] || []
  const attractionsCost = fees.reduce((sum, a) => sum + a.indianFee, 0) * travelers

  // Local transport
  const localCost = (localTransport[destinationId]?.dailyEstimate || 400) * days

  // Shopping estimate
  const shoppingCost = {
    budget: 500, standard: 2000, premium: 5000
  }[budgetTier] * travelers

  // Subtotal
  const subtotal = transportCost + accommodationCost + foodCost + attractionsCost + localCost + shoppingCost

  // Emergency buffer (10%)
  const emergencyBuffer = Math.round(subtotal * 0.1)

  const total = subtotal + emergencyBuffer

  return {
    breakdown: {
      transport: transportCost,
      accommodation: accommodationCost,
      food: foodCost,
      attractions: attractionsCost,
      localTransport: localCost,
      shopping: shoppingCost,
      emergency: emergencyBuffer
    },
    total,
    perPerson: Math.round(total / travelers),
    dailyAverage: Math.round(total / days),
    nights,
    rooms
  }
}
