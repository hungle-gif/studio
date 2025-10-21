import { Calendar, DollarSign, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import type { Project, ProjectStatus } from '@/lib/types';
import { formatCurrency, formatDateShort } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
  onClick?: () => void;
}

const statusColors: Record<ProjectStatus, 'default' | 'warning' | 'success' | 'secondary' | 'destructive'> = {
  planning: 'secondary',
  in_progress: 'warning',
  completed: 'success',
  on_hold: 'default',
  cancelled: 'destructive',
};

const statusLabels: Record<ProjectStatus, string> = {
  planning: 'Lên kế hoạch',
  in_progress: 'Đang thực hiện',
  completed: 'Hoàn thành',
  on_hold: 'Tạm dừng',
  cancelled: 'Đã hủy',
};

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  const progress = project.budget > 0
    ? Math.min((project.actual_cost / project.budget) * 100, 100)
    : 0;

  return (
    <Card
      className="hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg">{project.name}</CardTitle>
          <Badge variant={statusColors[project.status]}>
            {statusLabels[project.status]}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground mt-2">
          {project.client_name}
        </p>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm line-clamp-2">{project.description}</p>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>
              {formatDateShort(project.start_date)}
              {project.end_date && ` - ${formatDateShort(project.end_date)}`}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <DollarSign className="h-4 w-4" />
            <span>
              Ngân sách: {formatCurrency(project.budget)}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>{project.team_members.length} thành viên</span>
          </div>
        </div>

        {/* Budget progress */}
        <div className="pt-2">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-muted-foreground">Chi phí thực tế</span>
            <span className="font-medium">
              {formatCurrency(project.actual_cost)}
            </span>
          </div>
          <div className="w-full bg-secondary rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all ${
                progress > 100 ? 'bg-destructive' : 'bg-primary'
              }`}
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
