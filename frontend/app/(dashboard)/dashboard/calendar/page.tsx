'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';

interface Project {
  id: string;
  customer_name: string;
  package_name: string;
  shoot_date: string;
  shoot_time: string;
  location: string;
  status: string;
  package_price: number;
  team: {
    main_photographer: { name: string };
  };
}

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      if (!token) return;

      const response = await fetch('http://localhost:8000/api/projects/', {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        const data = await response.json();
        setProjects(data.items || []);
      }
    } catch (error) {
      console.error('Error loading projects:', error);
    } finally {
      setLoading(false);
    }
  };

  // Get days in month
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  // Get projects for a specific date
  const getProjectsForDate = (date: number) => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth() + 1;
    const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(date).padStart(2, '0')}`;

    return projects.filter(p => p.shoot_date === dateStr);
  };

  // Get selected date projects
  const getSelectedDateProjects = () => {
    if (!selectedDate) return [];
    return projects.filter(p => p.shoot_date === selectedDate);
  };

  // Change month
  const changeMonth = (offset: number) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + offset);
    setCurrentDate(newDate);
    setSelectedDate(null);
  };

  // Status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return '#4caf50';
      case 'in_progress': return '#ff9800';
      case 'pending': return '#2196f3';
      case 'cancelled': return '#9e9e9e';
      default: return '#757575';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Hoàn thành';
      case 'in_progress': return 'Đang thực hiện';
      case 'pending': return 'Chưa bắt đầu';
      case 'cancelled': return 'Đã hủy';
      default: return status;
    }
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate);
  const monthName = currentDate.toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' });

  return (
    <div style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{ marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1976d2' }}>📅 Lịch Dự Án</h1>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <Button onClick={() => setCurrentDate(new Date())} variant="outline" size="sm">
            Hôm nay
          </Button>
          <Button onClick={loadProjects} variant="outline" size="sm">
            🔄 Tải lại
          </Button>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          Đang tải dữ liệu...
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '20px' }}>
          {/* Calendar */}
          <div style={{ background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            {/* Month Navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <Button onClick={() => changeMonth(-1)} variant="outline" size="sm">
                ← Tháng trước
              </Button>
              <h2 style={{ fontSize: '20px', fontWeight: 'bold', textTransform: 'capitalize', color: '#333' }}>
                {monthName}
              </h2>
              <Button onClick={() => changeMonth(1)} variant="outline" size="sm">
                Tháng sau →
              </Button>
            </div>

            {/* Weekday Headers */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '5px', marginBottom: '10px' }}>
              {['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'].map(day => (
                <div key={day} style={{ textAlign: 'center', fontWeight: 'bold', padding: '10px', color: '#666', fontSize: '14px' }}>
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '5px' }}>
              {/* Empty cells before first day */}
              {Array.from({ length: startingDayOfWeek }).map((_, i) => (
                <div key={`empty-${i}`} style={{ aspectRatio: '1', background: '#f5f5f5', borderRadius: '8px' }} />
              ))}

              {/* Days of month */}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const dayProjects = getProjectsForDate(day);
                const year = currentDate.getFullYear();
                const month = currentDate.getMonth() + 1;
                const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const isSelected = selectedDate === dateStr;
                const isToday = new Date().toDateString() === new Date(year, month - 1, day).toDateString();

                return (
                  <div
                    key={day}
                    onClick={() => setSelectedDate(dateStr)}
                    style={{
                      aspectRatio: '1',
                      background: isSelected ? '#e3f2fd' : '#fff',
                      border: isToday ? '2px solid #2196f3' : '1px solid #e0e0e0',
                      borderRadius: '8px',
                      padding: '8px',
                      cursor: dayProjects.length > 0 ? 'pointer' : 'default',
                      position: 'relative',
                      transition: 'all 0.2s',
                      ':hover': {
                        background: '#f5f5f5'
                      }
                    }}
                  >
                    <div style={{ fontSize: '14px', fontWeight: isToday ? 'bold' : 'normal', color: isToday ? '#2196f3' : '#333' }}>
                      {day}
                    </div>
                    {dayProjects.length > 0 && (
                      <div style={{ marginTop: '4px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        {dayProjects.slice(0, 3).map((project, idx) => (
                          <div
                            key={idx}
                            style={{
                              height: '4px',
                              borderRadius: '2px',
                              background: getStatusColor(project.status),
                              opacity: 0.8
                            }}
                          />
                        ))}
                        {dayProjects.length > 3 && (
                          <div style={{ fontSize: '10px', color: '#666', textAlign: 'center', marginTop: '2px' }}>
                            +{dayProjects.length - 3}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div style={{ marginTop: '20px', padding: '15px', background: '#f5f5f5', borderRadius: '8px' }}>
              <div style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '8px', color: '#666' }}>
                Chú thích trạng thái:
              </div>
              <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                {[
                  { status: 'pending', label: 'Chưa bắt đầu' },
                  { status: 'in_progress', label: 'Đang thực hiện' },
                  { status: 'completed', label: 'Hoàn thành' },
                  { status: 'cancelled', label: 'Đã hủy' }
                ].map(({ status, label }) => (
                  <div key={status} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '2px', background: getStatusColor(status) }} />
                    <span style={{ fontSize: '12px', color: '#666' }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar - Project Details */}
          <div style={{ background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', maxHeight: '800px', overflow: 'auto' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px', color: '#333' }}>
              {selectedDate ? `Dự án ngày ${new Date(selectedDate).toLocaleDateString('vi-VN')}` : 'Chọn ngày để xem chi tiết'}
            </h3>

            {selectedDate ? (
              getSelectedDateProjects().length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  {getSelectedDateProjects().map(project => (
                    <div
                      key={project.id}
                      style={{
                        padding: '15px',
                        background: '#f9f9f9',
                        borderRadius: '8px',
                        borderLeft: `4px solid ${getStatusColor(project.status)}`
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px' }}>
                        <div>
                          <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#333', marginBottom: '4px' }}>
                            {project.customer_name}
                          </div>
                          <div style={{ fontSize: '13px', color: '#666' }}>
                            {project.package_name}
                          </div>
                        </div>
                        <div
                          style={{
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontSize: '11px',
                            fontWeight: '600',
                            background: getStatusColor(project.status),
                            color: '#fff'
                          }}
                        >
                          {getStatusText(project.status)}
                        </div>
                      </div>

                      <div style={{ fontSize: '12px', color: '#666', lineHeight: '1.6' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                          <span>⏰</span>
                          <span>{project.shoot_time || 'Chưa xác định'}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                          <span>📍</span>
                          <span>{project.location || 'Chưa có địa điểm'}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                          <span>📸</span>
                          <span>{project.team?.main_photographer?.name || 'Chưa có photographer'}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span>💰</span>
                          <span>{project.package_price.toLocaleString('vi-VN')} VNĐ</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '40px 20px', color: '#999' }}>
                  <div style={{ fontSize: '48px', marginBottom: '10px' }}>📭</div>
                  <div>Không có dự án nào trong ngày này</div>
                </div>
              )
            ) : (
              <div style={{ textAlign: 'center', padding: '40px 20px', color: '#999' }}>
                <div style={{ fontSize: '48px', marginBottom: '10px' }}>📅</div>
                <div>Nhấp vào ngày trong lịch để xem chi tiết dự án</div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
