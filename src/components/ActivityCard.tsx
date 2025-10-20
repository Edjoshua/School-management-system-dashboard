import { Card } from "@/components/ui/card";
import { MoreVertical } from "lucide-react";

interface Activity {
  id: number;
  title: string;
  description: string;
  time: string;
  icon: string;
  color: string;
}

interface ActivityCardProps {
  activities: Activity[];
}

const ActivityCard = ({ activities }: ActivityCardProps) => {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Student Activity</h3>
        <button className="text-muted-foreground hover:text-foreground">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-4 pb-4 border-b last:border-0 last:pb-0">
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-2xl ${activity.color}`}
            >
              {activity.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-sm mb-1">{activity.title}</h4>
              <p className="text-xs text-muted-foreground">{activity.description}</p>
            </div>
            <span className="text-xs text-muted-foreground flex-shrink-0">
              {activity.time}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default ActivityCard;
