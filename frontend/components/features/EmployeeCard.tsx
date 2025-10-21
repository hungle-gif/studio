import { User, Mail, Phone, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import type { Employee } from '@/lib/types';
import { formatCurrency, formatDateShort, getInitials } from '@/lib/utils';

interface EmployeeCardProps {
  employee: Employee;
  onClick?: () => void;
}

const roleColors = {
  admin: 'destructive' as const,
  manager: 'warning' as const,
  employee: 'default' as const,
  freelancer: 'secondary' as const,
};

export function EmployeeCard({ employee, onClick }: EmployeeCardProps) {
  return (
    <Card
      className="hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
            {employee.avatar ? (
              <img
                src={employee.avatar}
                alt={employee.full_name}
                className="h-full w-full rounded-full object-cover"
              />
            ) : (
              <span className="text-2xl font-semibold text-primary">
                {getInitials(employee.full_name)}
              </span>
            )}
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-lg">{employee.full_name}</h3>
            <Badge variant={roleColors[employee.role]} className="mt-1">
              {employee.role}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Mail className="h-4 w-4" />
          <span>{employee.email}</span>
        </div>
        {employee.phone_number && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="h-4 w-4" />
            <span>{employee.phone_number}</span>
          </div>
        )}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>Tham gia: {formatDateShort(employee.hire_date)}</span>
        </div>
        <div className="pt-2 border-t">
          <p className="text-sm font-medium">
            Lương: {formatCurrency(employee.salary)}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
