'use client';

import { useEffect, useState } from 'react';
import { Plus, Package as PackageIcon } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Modal, ModalFooter } from '@/components/ui/Modal';
import { AddPackageModal } from '@/components/packages/AddPackageModal';
import type { Package } from '@/lib/types';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';

export default function PackagesPage() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const response = await api.get<{ items: Package[] }>('/packages/');
      setPackages(response.items || []);
    } catch (error) {
      console.error('Failed to fetch packages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePackageClick = (pkg: Package) => {
    setSelectedPackage(pkg);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Gói dịch vụ</h1>
          <p className="text-muted-foreground mt-2">
            Quản lý gói dịch vụ và giá cả
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Thêm gói
        </Button>
      </div>

      {loading ? (
        <div>Đang tải...</div>
      ) : packages.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Chưa có gói dịch vụ nào</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => (
            <Card
              key={pkg.id}
              className="hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => handlePackageClick(pkg)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <PackageIcon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{pkg.name}</CardTitle>
                  </div>
                  <Badge variant={pkg.is_active ? 'success' : 'secondary'}>
                    {pkg.is_active ? 'Hoạt động' : 'Tạm dừng'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {pkg.description}
                </p>
                <div className="pt-2 border-t">
                  <p className="text-2xl font-bold text-primary">
                    {formatCurrency(pkg.price)}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Thời gian: {pkg.details?.time || 'N/A'}
                  </p>
                </div>
                <div className="pt-2">
                  <p className="text-sm font-medium mb-2">Tính năng:</p>
                  <ul className="space-y-1">
                    {(pkg.includes || []).slice(0, 3).map((feature, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                    {(pkg.includes || []).length > 3 && (
                      <li className="text-sm text-muted-foreground">
                        +{(pkg.includes || []).length - 3} tính năng khác
                      </li>
                    )}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Add/Edit Package Modal */}
      {isModalOpen && !selectedPackage && (
        <AddPackageModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSuccess={() => {
            setIsModalOpen(false);
            fetchPackages();
          }}
        />
      )}

      {/* Package Detail Modal */}
      {selectedPackage && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedPackage(null);
          }}
          title={selectedPackage.name}
          size="lg"
        >
          <div className="space-y-4">
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Mô tả</p>
                <p className="mt-1">{selectedPackage.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Giá</p>
                  <p className="font-medium mt-1">{formatCurrency(selectedPackage.price)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Thời gian</p>
                  <p className="font-medium mt-1">{selectedPackage.details?.time || 'N/A'}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Tính năng</p>
                <ul className="space-y-2">
                  {(selectedPackage.includes || []).map((feature: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <ModalFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setIsModalOpen(false);
                  setSelectedPackage(null);
                }}
              >
                Đóng
              </Button>
              <Button onClick={() => {
                setIsModalOpen(false);
                setSelectedPackage(null);
                // Open edit modal
                setTimeout(() => {
                  setSelectedPackage(null);
                  setIsModalOpen(true);
                }, 100);
              }}>
                Chỉnh sửa
              </Button>
            </ModalFooter>
          </div>
        </Modal>
      )}
    </div>
  );
}
