import { AppShell } from '../components/AppShell';
import { StrategyLeaderboard } from '../components/StrategyLeaderboard';
import { TopTrades } from '../components/TopTrades';
import { UserProfile } from '../components/UserProfile';

export default function HomePage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <UserProfile />
        <TopTrades />
        <StrategyLeaderboard />
      </div>
    </AppShell>
  );
}
