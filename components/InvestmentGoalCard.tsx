import { MapPin, TrendingUp, CheckCircle2, Building2 } from "lucide-react";
import { UserInvestedResort } from "../view-functions/getUserInvestedResorts";

interface InvestmentGoalCardProps {
  resort: UserInvestedResort;
  resortId: number;
  onClick: () => void;
}

function InvestmentGoalCard({ resort, onClick }: InvestmentGoalCardProps) {
  const progress = (resort.currentInvestment / resort.totalInvestmentNeeded) * 100;

  return (
    <button
      onClick={onClick}
      className="w-full px-5 py-4 flex flex-col gap-4 bg-background-100 rounded-2xl border border-background-400 hover:border-primary-300 hover:shadow-lg transition-all duration-300 text-left group"
    >
      {/* Header */}
      <div className="flex justify-between items-start gap-4">
        <div className="flex gap-3 items-start flex-1">
          <div className="bg-primary-100 rounded-xl p-2.5 mt-0.5">
            <Building2 className="h-5 w-5 text-primary-600" />
          </div>
          <div className="flex flex-col flex-1">
            <p className="text-typography-950 text-base font-bold mb-1">{resort.name}</p>
            <div className="flex items-center gap-1.5 mb-3">
              <MapPin className="h-3.5 w-3.5 text-typography-500" />
              <span className="text-typography-600 text-xs font-medium">{resort.location}</span>
            </div>
          </div>
          {/* Stats */}
          <div className="flex gap-3">
            <div className="flex items-center gap-1.5">
              <div className="bg-success-100 rounded-lg p-1.5">
                <TrendingUp className="h-3.5 w-3.5 text-success-600" />
              </div>
              <div>
                <p className="text-typography-600 text-[10px] font-medium uppercase">Your Position</p>
                <p className="text-typography-950 text-sm font-bold">{resort.userInvestment.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Status indicator */}
        {resort.isActive && (
          <div className="bg-success-100 rounded-lg p-2">
            <CheckCircle2 className="h-5 w-5 text-success-600" />
          </div>
        )}
      </div>

      {/* Pool Progress */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <p className="text-typography-700 text-xs font-medium">Funding Limit</p>
          <p className="text-typography-900 text-xs font-bold">{progress.toFixed(1)}%</p>
        </div>

        {/* Progress Bar */}
        <div className="h-2 w-full rounded-full bg-background-300 overflow-hidden">
          <div
            className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>

        <div className="flex justify-between items-center">
          <p className="text-typography-600 text-xs">{resort.currentInvestment.toLocaleString()} RESORT</p>
          <p className="text-typography-500 text-xs">/ {resort.totalInvestmentNeeded.toLocaleString()}</p>
        </div>
      </div>

      {/* Footer badges */}
      {progress >= 100 && (
        <div className="flex items-center gap-2 pt-2 border-t border-background-300">
          <div className="px-3 py-1.5 bg-gradient-to-r from-primary-50 to-primary-100 rounded-lg border border-primary-200">
            <p className="text-primary-700 text-xs font-semibold">Fully Funded</p>
          </div>
        </div>
      )}
    </button>
  );
}

export default InvestmentGoalCard;
