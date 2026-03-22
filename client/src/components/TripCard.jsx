export default function TripCard({ trip }) {
    const spotsLeft = Math.max(0, (trip.total_spots ?? 0) - (trip.booked_spots ?? 0))
    const departure = new Date(trip.departure_date).toLocaleDateString('it-IT', {
      day: 'numeric', month: 'long', year: 'numeric'
    })
  
    return (
      <div className="bg-surface border border-border rounded-2xl overflow-hidden hover:border-accent transition-colors duration-300 cursor-pointer group">
        
        {/* Cover image */}
        <div className="h-48 relative overflow-hidden">
          {trip.cover_image ? (
            <img
              src={trip.cover_image}
              alt={trip.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full bg-surface2 flex items-center justify-center text-5xl">
              {trip.categories?.icon}
            </div>
          )}
  
          {/* Overlay sfumato */}
          <div className="absolute inset-0 bg-gradient-to-t from-bg/60 to-transparent" />
  
          {trip.is_featured && (
            <span className="absolute top-3 left-3 bg-accent text-bg text-xs font-medium px-3 py-1 rounded-full">
              In evidenza
            </span>
          )}
          <span className="absolute top-3 right-3 bg-bg/80 border border-border text-accent text-xs px-3 py-1 rounded-full">
            {spotsLeft} posti rimasti
          </span>
        </div>
  
        {/* Body */}
        <div className="p-5">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-subtle uppercase tracking-wider">
              {trip.categories?.name}
            </span>
            <span className="text-subtle">·</span>
            <span className="text-xs text-subtle">{trip.country ?? ''}</span>
          </div>
  
          <h3 className="font-display text-lg text-text mb-1 group-hover:text-accent transition-colors">
            {trip.title ?? 'Senza titolo'}
          </h3>
  
          <p className="text-sm text-muted leading-relaxed line-clamp-2 mb-4">
            {trip.description ?? 'Nessuna descrizione'}
          </p>
  
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <div>
              <span className="text-xs text-subtle block mb-0.5">Partenza</span>
              <span className="text-sm text-muted">{departure}</span>
            </div>
            <div className="text-right">
              <span className="text-xs text-subtle block mb-0.5">A partire da</span>
              <span className="text-accent font-medium text-lg">€{trip.price ?? '—'}</span>
            </div>
          </div>
        </div>
      </div>
    )
  }