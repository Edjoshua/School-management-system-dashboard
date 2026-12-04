import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Card } from "../components/ui/card";

interface ArticleCardProps {
  title: string;
  excerpt: string;
  image: string;
  author: {
    name: string;
    avatar: string;
  };
  tags: string[];
}

const ArticleCard = ({ title, excerpt, image, author, tags }: ArticleCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
      <div className="flex gap-3 p-3 sm:gap-4 sm:p-4">
        <img
          src={image}
          alt={title}
          className="h-20 w-20 flex-shrink-0 rounded-lg object-cover sm:h-24 sm:w-24"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2">{title}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{excerpt}</p>
          <div className="flex flex-wrap gap-2 mb-3">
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
          <div className="flex items-center gap-2">
            <Avatar className="w-6 h-6">
              <AvatarImage src={author.avatar} />
              <AvatarFallback>{author.name[0]}</AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground">{author.name}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ArticleCard;
