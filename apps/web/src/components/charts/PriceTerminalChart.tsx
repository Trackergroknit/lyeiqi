// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { Market, PricePoint } from '@pulse/shared';
import { TradingTerminalChart } from './TradingTerminalChart';

interface PriceTerminalChartProps {
  market: Market;
  livePrice: PricePoint | null;
  wsConnected: boolean;
}

export function PriceTerminalChart({
  market,
  livePrice,
  wsConnected,
}: PriceTerminalChartProps) {
  return (
    <TradingTerminalChart
      market={market}
      liveOraclePrice={livePrice}
      wsConnected={wsConnected}
    />
  );
}
