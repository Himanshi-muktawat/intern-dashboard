import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { rewards, InternData } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface RewardsSectionProps {
  user: InternData;
}

export function RewardsSection({ user }: RewardsSectionProps) {
  return (
    <Card className="bg-gradient-card shadow-elevation border-0">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>🏆</span>
          <span>Rewards & Achievements</span>
        </CardTitle>
        <CardDescription>
          Unlock rewards as you reach fundraising milestones
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {rewards.map((reward, index) => {
            const progress = Math.min((user.totalRaised / reward.requirement) * 100, 100);
            const isUnlocked = user.totalRaised >= reward.requirement;
            
            return (
              <div
                key={reward.id}
                className={cn(
                  "p-4 rounded-lg border transition-all duration-300 animate-fade-up",
                  isUnlocked
                    ? "bg-success/5 border-success/20 shadow-soft"
                    : "bg-muted/30 border-border/50",
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl" role="img" aria-label={reward.title}>
                      {reward.icon}
                    </span>
                    <div>
                      <h3 className={cn(
                        "font-medium",
                        isUnlocked ? "text-foreground" : "text-muted-foreground"
                      )}>
                        {reward.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {reward.description}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant={isUnlocked ? "default" : "secondary"}
                    className={cn(
                      isUnlocked && "bg-success hover:bg-success text-success-foreground"
                    )}
                  >
                    {isUnlocked ? "Unlocked" : "Locked"}
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      ${user.totalRaised.toLocaleString()} / ${reward.requirement.toLocaleString()}
                    </span>
                    <span className={cn(
                      "font-medium",
                      isUnlocked ? "text-success" : "text-muted-foreground"
                    )}>
                      {Math.round(progress)}%
                    </span>
                  </div>
                  <Progress
                    value={progress}
                    className={cn(
                      "h-2",
                      isUnlocked && "[&>div]:bg-success"
                    )}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}