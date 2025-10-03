import { MapPin, TrendingUp, Coins } from "lucide-react";
import { ResortInfo } from "../view-functions/getAllResorts";

interface PropertyCardProps {
  resort: ResortInfo;
  resortId: number;
  onClick?: () => void;
}

function PropertyCard({ resort, resortId, onClick }: PropertyCardProps) {
  const fundedPercent = (resort.currentInvestment / resort.totalInvestmentNeeded) * 100;
  const remainingPool = resort.totalInvestmentNeeded - resort.currentInvestment;

  return (
    <button
      onClick={onClick}
      className="w-full bg-background-100 rounded-2xl overflow-hidden border border-background-300 hover:shadow-lg transition-shadow cursor-pointer text-left"
    >
      {/* Single Image */}
      <div className="relative">
        <img
          src={resort.imageUri || "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800"}
          className="h-56 w-full object-cover"
          alt={resort.name}
          onError={(e) => {
            e.currentTarget.src = "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800";
          }}
        />
        {!resort.isActive && (
          <div className="absolute top-2 right-2 bg-error-500 text-white px-2 py-1 rounded-md text-xs font-semibold">
            Inactive
          </div>
        )}
      </div>

      {/* Property Info */}
      <div className="p-4 flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h3 className="text-typography-950 text-xl font-clash font-semibold">{resort.name}</h3>
          <p className="text-primary-500 text-2xl font-clash font-semibold">
            {resort.totalInvestmentNeeded.toLocaleString()} RESORT{" "}
            <p className="text-xs text-typography-600">MKT CAP</p>
          </p>
        </div>

        <div className="flex items-center gap-1">
          <MapPin className="text-typography-600 w-4 h-4" />
          <span className="text-typography-600 text-sm">{resort.location}</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-background-200 rounded-full h-2">
          <div
            className="bg-primary-500 h-2 rounded-full transition-all"
            style={{ width: `${Math.min(fundedPercent, 100)}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-typography-500">
          <span>{fundedPercent.toFixed(1)}% claimed</span>
          <span>
            {resort.currentInvestment.toLocaleString()} / {resort.totalInvestmentNeeded.toLocaleString()}
          </span>
        </div>

        {/* Stats */}
        <div className="flex gap-4">
          <div className="flex-1 bg-background-200 rounded-xl p-3 flex flex-col items-center">
            <span className="text-typography-600 text-xs">Minimum Stake</span>
            <span className="text-typography-950 font-semibold">{resort.minimumInvestment.toLocaleString()}</span>
          </div>

          <div className="flex-1 bg-background-200 rounded-xl p-3 flex flex-col items-center">
            <div className="flex items-center gap-1">
              <TrendingUp className="text-primary-500 w-3 h-3" />
              <span className="text-typography-600 text-xs">Claimed</span>
            </div>
            <span className="text-primary-500 font-semibold">{fundedPercent.toFixed(1)}%</span>
          </div>

          <div className="flex-1 bg-background-200 rounded-xl p-3 flex flex-col items-center">
            <div className="flex items-center gap-1">
              <Coins className="text-primary-500 w-3 h-3" />
              <span className="text-typography-600 text-xs">Pool Left</span>
            </div>
            <span className="text-typography-950 font-semibold">{remainingPool.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </button>
  );
}

export default PropertyCard;
