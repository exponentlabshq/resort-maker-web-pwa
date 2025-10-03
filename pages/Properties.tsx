import PropertyCard from "../components/PropertyCard";
import { useResorts } from "../hooks/useResorts";
import { useNavigate } from "react-router-dom";
import { RefreshCw } from "lucide-react";

function Properties() {
  const navigate = useNavigate();
  const { resorts, loading, error, refetch } = useResorts();

  return (
    <div className="flex-1 bg-background-0 overflow-y-auto mb-32">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="px-6 pt-16 pb-8 relative">
          <div className="flex justify-between items-center mb-8 animate-[fadeIn_0.5s_ease-out]">
            <div>
              <h1 className="text-[rgb(187,218,80)] text-5xl tracking-wide font-clash font-bold mb-2">Resort Maker</h1>
              <p className="text-typography-600">Invest in premium resort properties on Aptos</p>
            </div>
            <button
              onClick={() => refetch()}
              disabled={loading}
              className="p-2 rounded-lg bg-background-100 hover:bg-background-200 transition-all duration-300 border border-background-300 hover:scale-105 active:scale-95"
              aria-label="Refresh resorts"
            >
              <RefreshCw
                className={`w-5 h-5 text-typography-900 transition-transform ${loading ? "animate-spin" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="mx-6 mb-6 p-4 bg-error-50 border border-error-200 rounded-xl">
            <p className="text-error-700">Failed to load resorts. Please try again.</p>
          </div>
        )}

        {/* Loading State */}
        {loading && resorts.length === 0 && (
          <div className="px-6 pb-8">
            <div className="text-center py-12">
              <RefreshCw className="w-12 h-12 text-primary-500 animate-spin mx-auto mb-4" />
              <p className="text-typography-600">Loading properties...</p>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && resorts.length === 0 && !error && (
          <div className="px-6 pb-8">
            <div className="text-center py-12 bg-background-100 rounded-2xl border border-background-300">
              <p className="text-typography-600 mb-4">No properties available yet.</p>
              <p className="text-typography-500 text-sm">Check back later for investment opportunities.</p>
            </div>
          </div>
        )}

        {/* Properties List */}
        {resorts.length > 0 && (
          <div className="px-6 pb-8 grid grid-cols-1 gap-4">
            {resorts.map((resort, index) => (
              <PropertyCard
                key={index}
                resort={resort}
                resortId={index + 1}
                onClick={() => navigate(`/property/${index + 1}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Properties;
