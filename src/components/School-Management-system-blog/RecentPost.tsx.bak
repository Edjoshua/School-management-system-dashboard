import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Card } from "../components/ui/card";
import { MoreHorizontal } from "lucide-react";
import { Button } from "../components/ui/button";

interface RecentPostProps {
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  image: string;
  caption: string;
  tags: string[];
}

const RecentPost = ({ author, image, caption, tags }: RecentPostProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Avatar className="w-9 h-9">
              <AvatarImage src={author.avatar} />
              <AvatarFallback>{author.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium text-sm">{author.name}</p>
              <p className="text-xs text-muted-foreground">{author.role}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>

        <img
          src={image}
          alt={caption}
          className="w-full aspect-[4/3] object-cover rounded-lg mb-3"
        />

        <p className="text-sm mb-2">{caption}</p>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="text-xs bg-tag-bg text-tag-text"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default RecentPost;
