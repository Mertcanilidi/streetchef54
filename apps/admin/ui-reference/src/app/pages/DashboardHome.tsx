import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Package, PackageCheck, PackageX, FolderTree, Plus } from 'lucide-react';
import { products, categories } from '@/app/data/mockData';
import { CategoryProductsModal } from '@/app/components/CategoryProductsModal';

export default function DashboardHome() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalProducts: 0,
    activeProducts: 0,
    passiveProducts: 0,
    totalCategories: 0,
  });

  const [categoryStats, setCategoryStats] = useState<{ id: string; name: string; itemCount: number }[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<{ id: string; name: string } | null>(null);

  useEffect(() => {
    // Calculate stats from mock data
    const activeCount = products.filter(p => p.status === 'active').length;
    const passiveCount = products.filter(p => p.status === 'passive').length;

    setStats({
      totalProducts: products.length,
      activeProducts: activeCount,
      passiveProducts: passiveCount,
      totalCategories: categories.length,
    });

    // Calculate item count per category
    const categoryCounts = categories.map(category => ({
      id: category.id,
      name: category.name,
      itemCount: products.filter(p => p.categoryId === category.id).length,
    }));
    setCategoryStats(categoryCounts);
  }, []);

  const statCards = [
    {
      title: 'Total Products',
      value: stats.totalProducts,
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Active Products',
      value: stats.activeProducts,
      icon: PackageCheck,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Passive Products',
      value: stats.passiveProducts,
      icon: PackageX,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50',
    },
    {
      title: 'Total Categories',
      value: stats.totalCategories,
      icon: FolderTree,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-sm md:text-base text-gray-600">Welcome to your restaurant menu management system</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <Button 
            onClick={() => navigate('/dashboard/products/new')}
            className="bg-orange-500 hover:bg-orange-600"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add New Product
          </Button>
        </CardContent>
      </Card>

      {/* Categories Overview */}
      <Card className="shadow-sm mt-6 md:mt-8">
        <CardHeader>
          <CardTitle>Categories Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {categoryStats.map((category) => (
              <div
                key={category.id}
                onClick={() => setSelectedCategory({ id: category.id, name: category.name })}
                className="flex items-center gap-2 px-4 py-3 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg transition-colors cursor-pointer"
              >
                <span className="font-medium text-gray-900">{category.name}</span>
                <Badge variant="secondary" className="bg-orange-100 text-orange-700 hover:bg-orange-100">
                  {category.itemCount} {category.itemCount === 1 ? 'item' : 'items'}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Category Products Modal */}
      {selectedCategory && (
        <CategoryProductsModal
          isOpen={!!selectedCategory}
          onClose={() => setSelectedCategory(null)}
          categoryName={selectedCategory.name}
          products={products.filter(p => p.categoryId === selectedCategory.id)}
        />
      )}
    </div>
  );
}