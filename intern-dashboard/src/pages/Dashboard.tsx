import { useState, useEffect } from "react";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { StatsGrid } from "@/components/dashboard/StatsGrid";
import { RewardsSection } from "@/components/dashboard/RewardsSection";
import { LeaderboardTable } from "@/components/leaderboard/LeaderboardTable";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Copy, ExternalLink, BarChart3, Gift } from "lucide-react";
import { InternData, mockAPI, LeaderboardEntry } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";

interface DashboardProps {
  user: InternData;
  onLogout: () => void;
}

export default function Dashboard({ user, onLogout }: DashboardProps) {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    setLoading(true);
    try {
      const data = await mockAPI.getLeaderboard();
      setLeaderboard(data);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to load leaderboard data.",
      });
    } finally {
      setLoading(false);
    }
  };

  const copyReferralCode = () => {
    navigator.clipboard.writeText(user.referralCode);
    toast({
      title: "Copied!",
      description: "Referral code copied to clipboard.",
    });
  };

  const shareLink = `https://donate.example.com/?ref=${user.referralCode}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-primary/5">
      <DashboardHeader user={user} onLogout={onLogout} />
      
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Welcome Section */}
        <div className="text-center space-y-4 animate-fade-up">
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground">
            Welcome back, <span className="bg-gradient-primary bg-clip-text text-transparent">{user.name.split(' ')[0]}</span>!
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Track your fundraising progress, view rewards, and see how you rank among other interns.
          </p>
        </div>

        {/* Quick Actions */}
        <Card className="bg-gradient-card shadow-soft border-0 animate-fade-up [animation-delay:100ms]">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <span>🚀</span>
              <span>Quick Actions</span>
            </CardTitle>
            <CardDescription>
              Share your referral code and start collecting donations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 p-4 bg-muted/30 rounded-lg border border-border/50">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Your Referral Code</p>
                    <p className="text-lg font-mono font-bold text-foreground">{user.referralCode}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={copyReferralCode}
                    className="flex items-center space-x-2"
                  >
                    <Copy className="h-4 w-4" />
                    <span>Copy</span>
                  </Button>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button className="bg-gradient-primary hover:opacity-90 shadow-soft">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Share Link
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs for different sections */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
            <TabsTrigger value="overview" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span>Overview</span>
            </TabsTrigger>
            <TabsTrigger value="rewards" className="flex items-center space-x-2">
              <Gift className="h-4 w-4" />
              <span>Rewards</span>
            </TabsTrigger>
            <TabsTrigger value="leaderboard" className="flex items-center space-x-2">
              <span>🏆</span>
              <span>Leaderboard</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <StatsGrid user={user} />
          </TabsContent>

          <TabsContent value="rewards" className="space-y-6">
            <RewardsSection user={user} />
          </TabsContent>

          <TabsContent value="leaderboard" className="space-y-6">
            <LeaderboardTable data={leaderboard} currentUserId={user.id} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}