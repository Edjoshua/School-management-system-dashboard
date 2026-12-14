import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface DashboardCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: LucideIcon;
  iconElement?: React.ReactNode;
  className?: string;
  image?: string;
}

const DashboardCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  iconElement,
  className,
  image,
}: DashboardCardProps) => {
  return (
    <Card className={cn("p-6 hover:shadow-lg transition-shadow", className)}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-2">{title}</p>
          {subtitle && (
            <p className="text-xs text-muted-foreground mb-1">{subtitle}</p>
          )}
          <p className="text-2xl font-bold">{value}</p>
        </div>
        <div className="flex-shrink-0">
          {image && (
            <img
              src={image}
              alt={title}
              className="w-16 h-16 rounded-lg object-cover"
            />
          )}
          {Icon && (
            <div className="w-14 h-14 rounded-lg bg-muted flex items-center justify-center">
              <Icon className="w-7 h-7 text-primary" />
            </div>
          )}
          {iconElement && iconElement}
        </div>
      </div>
    </Card>
  );
};

export default DashboardCard;
