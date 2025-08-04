import { StatCard } from "@/components/ui/stat-card";
import { DollarSign, Users, Target, TrendingUp, Calendar, Share2 } from "lucide-react";
import { InternData } from "@/lib/mock-data";

interface StatsGridProps {
  user: InternData;
}

export function StatsGrid({ user }: StatsGridProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const progressToNext = user.totalRaised >= 2500 ? 100 : ((user.totalRaised / 2500) * 100);

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <StatCard
        title="Total Raised"
        value={formatCurrency(user.totalRaised)}
        description="Lifetime donations collected"
        icon={<DollarSign className="h-5 w-5" />}
        variant="success"
        className="animate-fade-up"
      />
      
      <StatCard
        title="Referral Code"
        value={user.referralCode}
        description="Share with potential donors"
        icon={<Share2 className="h-5 w-5" />}
        className="animate-fade-up [animation-delay:100ms]"
      />
      
      <StatCard
        title="Join Date"
        value={formatDate(user.joinDate)}
        description="Member since"
        icon={<Calendar className="h-5 w-5" />}
        className="animate-fade-up [animation-delay:200ms]"
      />
      
      <StatCard
        title="Active Donors"
        value="12"
        description="People who donated via your code"
        icon={<Users className="h-5 w-5" />}
        className="animate-fade-up [animation-delay:300ms]"
      />
      
      <StatCard
        title="Next Milestone"
        value={`${Math.round(progressToNext)}%`}
        description={`${formatCurrency(2500 - user.totalRaised)} to Champion badge`}
        icon={<Target className="h-5 w-5" />}
        variant={progressToNext >= 100 ? "success" : "warning"}
        className="animate-fade-up [animation-delay:400ms]"
      />
      
      <StatCard
        title="Monthly Growth"
        value="+23%"
        description="Compared to last month"
        icon={<TrendingUp className="h-5 w-5" />}
        variant="success"
        className="animate-fade-up [animation-delay:500ms]"
      />
    </div>
  );
}