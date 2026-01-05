/**
 * ExpensesOverview Component
 * Summary view of expenses and balance
 */

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { type ExpenseStats } from '@/hooks/useExpenses';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

interface ExpensesOverviewProps {
  stats: ExpenseStats;
}

export default function ExpensesOverview({ stats }: ExpensesOverviewProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
    }).format(amount);
  };

  const getBalanceLabel = () => {
    if (stats.balance > 0) {
      return `Le père doit ${formatCurrency(Math.abs(stats.balance))} à la mère`;
    } else if (stats.balance < 0) {
      return `La mère doit ${formatCurrency(Math.abs(stats.balance))} au père`;
    } else {
      return 'Comptes équilibrés';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Total Expenses */}
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Dépenses totales</p>
            <p className="text-2xl font-bold">{formatCurrency(stats.totalExpenses)}</p>
          </div>
          <DollarSign className="w-8 h-8 text-primary opacity-20" />
        </div>
      </Card>

      {/* Father Share */}
      <Card className="p-4 border-parent-father/30">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Part du père</p>
            <p className="text-2xl font-bold text-parent-father">
              {formatCurrency(stats.fatherTotal)}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Payé: {formatCurrency(stats.fatherPaid)}
            </p>
          </div>
          <div className="text-parent-father opacity-20">
            <TrendingUp className="w-8 h-8" />
          </div>
        </div>
      </Card>

      {/* Mother Share */}
      <Card className="p-4 border-parent-mother/30">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Part de la mère</p>
            <p className="text-2xl font-bold text-parent-mother">
              {formatCurrency(stats.motherTotal)}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Payé: {formatCurrency(stats.motherPaid)}
            </p>
          </div>
          <div className="text-parent-mother opacity-20">
            <TrendingUp className="w-8 h-8" />
          </div>
        </div>
      </Card>

      {/* Balance */}
      <Card className={`p-4 ${stats.balance > 0 ? 'bg-blue-50' : stats.balance < 0 ? 'bg-orange-50' : 'bg-green-50'}`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Solde</p>
            <p className={`text-lg font-bold ${
              stats.balance > 0 ? 'text-parent-father' :
              stats.balance < 0 ? 'text-parent-mother' :
              'text-green-600'
            }`}>
              {formatCurrency(Math.abs(stats.balance))}
            </p>
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
              {getBalanceLabel()}
            </p>
          </div>
          <div className={`opacity-20 ${
            stats.balance > 0 ? 'text-parent-father' :
            stats.balance < 0 ? 'text-parent-mother' :
            'text-green-600'
          }`}>
            <TrendingDown className="w-8 h-8" />
          </div>
        </div>
      </Card>
    </div>
  );
}
