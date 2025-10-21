'use client';

import { useEffect, useState } from 'react';
import { Plus, Search, Grid, List } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { ProjectCard } from '@/components/features/ProjectCard';
import { Modal, ModalFooter } from '@/components/ui/Modal';
import { AddProjectModal } from '@/components/projects/AddProjectModal';
import type { Project } from '@/lib/types';
import { api, buildQueryString } from '@/lib/api';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    fetchProjects();
  }, [searchTerm, statusFilter]);

  const fetchProjects = async () => {
    try {
      const params = buildQueryString({
        search: searchTerm,
        status: statusFilter,
      });
      const response = await api.get<{ results: Project[] }>(`/projects/${params}`);
      setProjects(response.results || []);
    } catch (error) {
      console.error('Failed to fetch projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const statusOptions = [
    { value: '', label: 'Tất cả trạng thái' },
    { value: 'planning', label: 'Lên kế hoạch' },
    { value: 'in_progress', label: 'Đang thực hiện' },
    { value: 'completed', label: 'Hoàn thành' },
    { value: 'on_hold', label: 'Tạm dừng' },
    { value: 'cancelled', label: 'Đã hủy' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dự án</h1>
          <p className="text-muted-foreground mt-2">
            Quản lý danh sách dự án
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Thêm dự án
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Tìm kiếm dự án..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        <Select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          options={statusOptions}
          className="w-48"
        />
        <div className="flex gap-2">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="icon"
            onClick={() => setViewMode('grid')}
          >
            <Grid className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="icon"
            onClick={() => setViewMode('list')}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Projects Grid/List */}
      {loading ? (
        <div>Đang tải...</div>
      ) : projects.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Không tìm thấy dự án</p>
        </div>
      ) : (
        <div className={viewMode === 'grid' ? 'grid gap-6 md:grid-cols-2 lg:grid-cols-3' : 'space-y-4'}>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => handleProjectClick(project)}
            />
          ))}
        </div>
      )}

      {/* Add/Edit Project Modal */}
      {isModalOpen && !selectedProject && (
        <AddProjectModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSuccess={() => {
            setIsModalOpen(false);
            fetchProjects();
          }}
        />
      )}

      {/* Project Detail Modal */}
      {selectedProject && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedProject(null);
          }}
          title={selectedProject.name}
          size="xl"
        >
          <div className="space-y-4">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Mô tả</p>
                <p className="mt-1">{selectedProject.description}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Khách hàng</p>
                <p className="font-medium mt-1">{selectedProject.client_name}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Ngày bắt đầu</p>
                  <p className="font-medium mt-1">{selectedProject.start_date}</p>
                </div>
                {selectedProject.end_date && (
                  <div>
                    <p className="text-sm text-muted-foreground">Ngày kết thúc</p>
                    <p className="font-medium mt-1">{selectedProject.end_date}</p>
                  </div>
                )}
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Thành viên</p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.team_members?.map((member: any) => (
                    <span
                      key={member.id}
                      className="px-3 py-1 bg-secondary rounded-full text-sm"
                    >
                      {member.full_name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <ModalFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setIsModalOpen(false);
                  setSelectedProject(null);
                }}
              >
                Đóng
              </Button>
              <Button>Cập nhật</Button>
            </ModalFooter>
          </div>
        </Modal>
      )}
    </div>
  );
}
