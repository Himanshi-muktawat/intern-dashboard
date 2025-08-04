import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Trophy, Medal, Award } from "lucide-react";
import { LeaderboardEntry } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface LeaderboardTableProps {
  data: LeaderboardEntry[];
  currentUserId?: string;
}

export function LeaderboardTable({ data, currentUserId }: LeaderboardTableProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />;
      default:
        return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  return (
    <Card className="bg-gradient-card shadow-elevation border-0">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>🏆</span>
          <span>Fundraising Leaderboard</span>
        </CardTitle>
        <CardDescription>
          Top performing interns this quarter
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {data.map((entry, index) => {
            const isCurrentUser = entry.intern.id === currentUserId;
            
            return (
              <div
                key={entry.intern.id}
                className={cn(
                  "flex items-center justify-between p-4 rounded-lg border transition-all duration-300 animate-fade-up",
                  isCurrentUser
                    ? "bg-primary/5 border-primary/20 shadow-soft ring-1 ring-primary/10"
                    : "bg-muted/30 border-border/50 hover:bg-muted/50",
                  entry.rank <= 3 && "bg-gradient-to-r from-yellow-50/50 to-orange-50/50 border-yellow-200/30"
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-10 h-10">
                    {getRankIcon(entry.rank)}
                  </div>
                  
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className={cn(
                      "text-sm font-medium",
                      isCurrentUser ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                    )}>
                      {entry.intern.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className={cn(
                        "font-medium",
                        isCurrentUser ? "text-primary" : "text-foreground"
                      )}>
                        {entry.intern.name}
                      </h3>
                      {isCurrentUser && (
                        <Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/20">
                          You
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Code: {entry.intern.referralCode}
                    </p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className={cn(
                    "text-lg font-bold",
                    isCurrentUser ? "text-primary" : "text-foreground"
                  )}>
                    {formatCurrency(entry.raised)}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Raised
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}