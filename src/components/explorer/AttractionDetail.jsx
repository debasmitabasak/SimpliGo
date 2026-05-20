import { useState, useEffect } from 'react'
import { MapPin, Clock, DollarSign, Phone, Globe, ExternalLink } from 'lucide-react'
import { getPlaceDetails } from '../../utils/placesApi'
import { getWikiSummary } from '../../utils/wikiApi'
import { entryFees } from '../../data/entryFees'
import Modal from '../common/Modal'
import Rating from '../common/Rating'
import Badge from '../common/Badge'
import Button from '../common/Button'

export default function AttractionDetail({ placeId, destinationId, isOpen, onClose }) {
  const [place, setPlace] = useState(null)
  const [wiki, setWiki] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isOpen || !placeId) return
    setLoading(true)
    Promise.allSettled([
      getPlaceDetails(placeId),
      getWikiSummary(placeId) // will try, may fail gracefully
    ]).then(([placeRes, wikiRes]) => {
      if (placeRes.status === 'fulfilled') {
        setPlace(placeRes.value)
        // Try wiki with actual name
        getWikiSummary(placeRes.value.name).then(setWiki)
      }
      setLoading(false)
    })
  }, [isOpen, placeId])

  const fee = entryFees[destinationId]?.find(f =>
    place?.name?.toLowerCase().includes(f.name.toLowerCase())
  )

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={place?.name || 'Loading...'} size="large">
      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div className="skeleton" style={{ height: 140 }} />
          <div className="skeleton" style={{ height: 20, width: '60%' }} />
          <div className="skeleton" style={{ height: 80 }} />
        </div>
      ) : place ? (
        <>
          {/* Photo Gallery */}
          {place.photos?.length > 0 && (
            <div className="detail-photos">
              {place.photos.map((url, i) => (
                <img key={i} src={url} alt={`${place.name} ${i + 1}`} loading="lazy" />
              ))}
            </div>
          )}

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
            <Rating value={place.rating} count={place.userRatingsTotal} />
            {place.isOpenNow !== null && (
              <Badge variant={place.isOpenNow ? 'success' : 'danger'}>
                {place.isOpenNow ? 'Open Now' : 'Closed'}
              </Badge>
            )}
          </div>

          {/* Wikipedia Description */}
          {wiki?.extract && wiki.extract !== 'Description not available.' && (
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)', lineHeight: 'var(--lh-relaxed)', marginBottom: 'var(--space-4)' }}>
              {wiki.extract.split('.').slice(0, 3).join('.') + '.'}
            </p>
          )}

          {/* Details Grid */}
          <div className="detail-grid">
            <div className="detail-grid__item">
              <MapPin size={16} />
              <div><strong>Address</strong><br />{place.address}</div>
            </div>
            {place.openingHours?.length > 0 && (
              <div className="detail-grid__item">
                <Clock size={16} />
                <div>
                  <strong>Hours</strong><br />
                  {place.openingHours.map((h, i) => <div key={i} style={{ fontSize: 'var(--fs-xs)' }}>{h}</div>)}
                </div>
              </div>
            )}
            {fee && (
              <div className="detail-grid__item">
                <DollarSign size={16} />
                <div>
                  <strong>Entry Fee</strong><br />
                  ₹{fee.indianFee} (Indian) / ₹{fee.foreignerFee} (Foreign)
                  {fee.note && <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)' }}>{fee.note}</div>}
                </div>
              </div>
            )}
            {place.phone && (
              <div className="detail-grid__item">
                <Phone size={16} />
                <div><strong>Phone</strong><br />{place.phone}</div>
              </div>
            )}
            {place.website && (
              <div className="detail-grid__item">
                <Globe size={16} />
                <div><strong>Website</strong><br />
                  <a href={place.website} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)' }}>Visit Website</a>
                </div>
              </div>
            )}
          </div>

          {/* Reviews */}
          {place.reviews?.length > 0 && (
            <div className="detail-reviews">
              <h4 style={{ marginBottom: 'var(--space-3)' }}>Reviews</h4>
              {place.reviews.slice(0, 3).map((r, i) => (
                <div key={i} className="detail-review">
                  <div className="detail-review__author">{r.author} · <Rating value={r.rating} size="sm" /></div>
                  <div className="detail-review__text">{r.text}</div>
                </div>
              ))}
            </div>
          )}

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-6)', flexWrap: 'wrap' }}>
            {place.googleMapsUrl && (
              <a href={place.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" icon={ExternalLink} iconPosition="right">View on Google Maps</Button>
              </a>
            )}
          </div>
        </>
      ) : (
        <p style={{ color: 'var(--text-secondary)' }}>Could not load place details.</p>
      )}
    </Modal>
  )
}
