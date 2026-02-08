import { useState } from 'react';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/app/components/ui/table';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { categories as initialCategories, Category } from '@/app/data/mockData';
import { DeleteConfirmationModal } from '@/app/components/DeleteConfirmationModal';
import { toast } from 'sonner';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [categoryName, setCategoryName] = useState('');
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    category: Category | null;
  }>({ isOpen: false, category: null });

  const handleAdd = () => {
    if (!categoryName.trim()) {
      toast.error('Please enter a category name');
      return;
    }

    const newCategory: Category = {
      id: `cat-${String(categories.length + 1).padStart(3, '0')}`,
      name: categoryName.trim(),
    };

    setCategories(prev => [...prev, newCategory]);
    setCategoryName('');
    setIsAdding(false);
    toast.success('Category added successfully');
  };

  const handleEdit = (category: Category) => {
    setEditingId(category.id);
    setCategoryName(category.name);
  };

  const handleUpdate = () => {
    if (!categoryName.trim()) {
      toast.error('Please enter a category name');
      return;
    }

    setCategories(prev => prev.map(cat => 
      cat.id === editingId 
        ? { ...cat, name: categoryName.trim() } 
        : cat
    ));
    setCategoryName('');
    setEditingId(null);
    toast.success('Category updated successfully');
  };

  const handleDelete = () => {
    if (!deleteModal.category) return;
    
    setCategories(prev => prev.filter(cat => cat.id !== deleteModal.category!.id));
    toast.success('Category deleted successfully');
    setDeleteModal({ isOpen: false, category: null });
  };

  const handleCancel = () => {
    setCategoryName('');
    setIsAdding(false);
    setEditingId(null);
  };

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6 md:mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Categories</h1>
          <p className="text-sm md:text-base text-gray-600">Organize your menu items</p>
        </div>
        {!isAdding && !editingId && (
          <Button 
            onClick={() => setIsAdding(true)}
            className="bg-orange-500 hover:bg-orange-600 w-full sm:w-auto"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Category
          </Button>
        )}
      </div>

      {(isAdding || editingId) && (
        <Card className="shadow-sm mb-6">
          <CardHeader>
            <CardTitle>
              {isAdding ? 'Add New Category' : 'Edit Category'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-end">
              <div className="flex-1 space-y-2">
                <Label htmlFor="category-name">Category Name</Label>
                <Input
                  id="category-name"
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  placeholder="e.g., Burgers, Pizza, Beverages"
                />
              </div>
              <Button 
                onClick={isAdding ? handleAdd : handleUpdate}
                className="bg-orange-500 hover:bg-orange-600"
              >
                {isAdding ? 'Add' : 'Update'}
              </Button>
              <Button variant="outline" onClick={handleCancel}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="shadow-sm overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Category Name</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((category) => (
              <TableRow key={category.id}>
                <TableCell className="font-mono text-sm">
                  {category.id}
                </TableCell>
                <TableCell className="font-medium">
                  {category.name}
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(category)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setDeleteModal({ isOpen: true, category })}
                      className="hover:bg-red-50 hover:text-red-600 hover:border-red-200"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {deleteModal.category && (
        <DeleteConfirmationModal
          isOpen={deleteModal.isOpen}
          onClose={() => setDeleteModal({ isOpen: false, category: null })}
          onConfirm={handleDelete}
          itemName={deleteModal.category.name}
        />
      )}
    </div>
  );
}