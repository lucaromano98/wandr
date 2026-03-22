import { useTrips } from '../hooks/useTrips'
import TripCard from '../components/TripCard'

export default function Home() {
  const { trips, loading, error } = useTrips()

  return (
    <main>
      {/* HERO */}
      <section className="px-8 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-surface border border-border rounded-full px-4 py-1.5 text-xs text-accent tracking-wider mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          Esperienze di gruppo uniche al mondo
        </div>
        <h1 className="font-display text-5xl leading-tight mb-4 max-w-2xl mx-auto">
          Viaggia con <em className="text-accent">stile,</em><br />
          vivi con gli altri
        </h1>
        <p className="text-muted text-base max-w-md mx-auto leading-relaxed font-light mb-8">
          Dai castelli scozzesi alle aurore boreali — ogni viaggio WANDR è un'esperienza di gruppo curata nei minimi dettagli.
        </p>
        <button className="bg-accent text-bg font-medium px-8 py-3 rounded-xl hover:bg-accent-dim transition-colors">
          Esplora i viaggi →
        </button>
      </section>

      {/* VIAGGI */}
      <section className="px-8 py-10 border-t border-border">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="font-display text-2xl">Prossime partenze</h2>
          <span className="text-sm text-accent cursor-pointer">Vedi tutti →</span>
        </div>

        {loading ? (
          <div className="text-center text-muted py-20">Caricamento viaggi...</div>
        ) : error ? (
          <div className="text-center text-red-400 py-20">
            Errore nel caricamento: {error}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trips.map(trip => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}