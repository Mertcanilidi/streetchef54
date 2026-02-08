import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Separator } from '@/app/components/ui/separator';
import { ArrowLeft, Plus, X, Upload } from 'lucide-react';
import { products, categories, generateProductId, Product, AddOnIngredient, RemovableIngredient, PortionOption } from '@/app/data/mockData';
import { toast } from 'sonner';

export default function ProductFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;

  const [formData, setFormData] = useState<Partial<Product>>({
    id: '',
    name: '',
    categoryId: '',
    basePrice: 0,
    image: '',
    mainIngredients: [],
    addOnIngredients: [],
    removableIngredients: [],
    portionOptions: [],
    status: 'active',
  });

  const [newMainIngredient, setNewMainIngredient] = useState('');
  const [newAddOn, setNewAddOn] = useState({ name: '', price: '' });
  const [newRemovable, setNewRemovable] = useState('');
  const [newPortion, setNewPortion] = useState({ grams: '', price: '' });

  useEffect(() => {
    if (isEditMode && id) {
      const product = products.find(p => p.id === id);
      if (product) {
        setFormData(product);
      } else {
        toast.error('Product not found');
        navigate('/dashboard/products');
      }
    } else {
      // Generate new ID for new product
      setFormData(prev => ({ ...prev, id: generateProductId() }));
    }
  }, [id, isEditMode, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.categoryId || !formData.basePrice) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (isEditMode) {
      toast.success('Product updated successfully');
    } else {
      toast.success('Product created successfully');
    }
    
    navigate('/dashboard/products');
  };

  const addMainIngredient = () => {
    if (newMainIngredient.trim()) {
      setFormData(prev => ({
        ...prev,
        mainIngredients: [...(prev.mainIngredients || []), newMainIngredient.trim()],
      }));
      setNewMainIngredient('');
    }
  };

  const removeMainIngredient = (index: number) => {
    setFormData(prev => ({
      ...prev,
      mainIngredients: prev.mainIngredients?.filter((_, i) => i !== index) || [],
    }));
  };

  const addAddOnIngredient = () => {
    if (newAddOn.name.trim() && newAddOn.price) {
      setFormData(prev => ({
        ...prev,
        addOnIngredients: [
          ...(prev.addOnIngredients || []),
          { name: newAddOn.name.trim(), price: parseFloat(newAddOn.price) },
        ],
      }));
      setNewAddOn({ name: '', price: '' });
    }
  };

  const removeAddOnIngredient = (index: number) => {
    setFormData(prev => ({
      ...prev,
      addOnIngredients: prev.addOnIngredients?.filter((_, i) => i !== index) || [],
    }));
  };

  const addRemovableIngredient = () => {
    if (newRemovable.trim()) {
      setFormData(prev => ({
        ...prev,
        removableIngredients: [
          ...(prev.removableIngredients || []),
          { name: newRemovable.trim() },
        ],
      }));
      setNewRemovable('');
    }
  };

  const removeRemovableIngredient = (index: number) => {
    setFormData(prev => ({
      ...prev,
      removableIngredients: prev.removableIngredients?.filter((_, i) => i !== index) || [],
    }));
  };

  const addPortionOption = () => {
    if (newPortion.grams && newPortion.price) {
      setFormData(prev => ({
        ...prev,
        portionOptions: [
          ...(prev.portionOptions || []),
          { grams: parseInt(newPortion.grams), price: parseFloat(newPortion.price) },
        ],
      }));
      setNewPortion({ grams: '', price: '' });
    }
  };

  const removePortionOption = (index: number) => {
    setFormData(prev => ({
      ...prev,
      portionOptions: prev.portionOptions?.filter((_, i) => i !== index) || [],
    }));
  };

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <Button 
        variant="ghost" 
        onClick={() => navigate('/dashboard/products')}
        className="mb-4 md:mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Products
      </Button>

      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          {isEditMode ? 'Edit Product' : 'Add New Product'}
        </h1>
        <p className="text-sm md:text-base text-gray-600">
          {isEditMode ? 'Update product information' : 'Create a new menu item'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6 max-w-3xl">
        {/* Product ID */}
        <Card>
          <CardHeader>
            <CardTitle>Product ID</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 p-4 rounded-lg">
              <span className="font-mono text-lg font-medium">{formData.id}</span>
              <p className="text-sm text-gray-500 mt-1">Auto-generated product ID</p>
            </div>
          </CardContent>
        </Card>

        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Product Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="e.g., Classic Beef Burger"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select
                value={formData.categoryId}
                onValueChange={(value) => setFormData(prev => ({ ...prev, categoryId: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="basePrice">Base Price ($) *</Label>
              <Input
                id="basePrice"
                type="number"
                min="0"
                step="0.01"
                value={formData.basePrice || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, basePrice: parseFloat(e.target.value) || 0 }))}
                placeholder="0.00"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="image">Product Image URL</Label>
              <div className="flex gap-2">
                <Input
                  id="image"
                  value={formData.image}
                  onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                  placeholder="https://example.com/image.jpg"
                />
                <Button type="button" variant="outline">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload
                </Button>
              </div>
              {formData.image && (
                <img 
                  src={formData.image} 
                  alt="Preview" 
                  className="mt-2 w-32 h-32 object-cover rounded-lg"
                />
              )}
            </div>
          </CardContent>
        </Card>

        {/* Main Ingredients */}
        <Card>
          <CardHeader>
            <CardTitle>Main Ingredients</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                value={newMainIngredient}
                onChange={(e) => setNewMainIngredient(e.target.value)}
                placeholder="e.g., Beef patty"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addMainIngredient())}
              />
              <Button type="button" onClick={addMainIngredient}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {formData.mainIngredients && formData.mainIngredients.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.mainIngredients.map((ingredient, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-orange-50 text-orange-700 px-3 py-1 rounded-full"
                  >
                    <span>{ingredient}</span>
                    <button
                      type="button"
                      onClick={() => removeMainIngredient(index)}
                      className="hover:text-orange-900"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Add-on Ingredients */}
        <Card>
          <CardHeader>
            <CardTitle>Optional Add-on Ingredients</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                value={newAddOn.name}
                onChange={(e) => setNewAddOn(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Ingredient name"
                className="flex-1"
              />
              <Input
                type="number"
                min="0"
                step="0.01"
                value={newAddOn.price}
                onChange={(e) => setNewAddOn(prev => ({ ...prev, price: e.target.value }))}
                placeholder="Price"
                className="w-32"
              />
              <Button type="button" onClick={addAddOnIngredient}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {formData.addOnIngredients && formData.addOnIngredients.length > 0 && (
              <div className="space-y-2">
                {formData.addOnIngredients.map((addon, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
                  >
                    <div>
                      <span className="font-medium">{addon.name}</span>
                      <span className="text-gray-500 ml-2">+${addon.price.toFixed(2)}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeAddOnIngredient(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Removable Ingredients */}
        <Card>
          <CardHeader>
            <CardTitle>Removable Ingredients</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                value={newRemovable}
                onChange={(e) => setNewRemovable(e.target.value)}
                placeholder="e.g., Onion"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addRemovableIngredient())}
              />
              <Button type="button" onClick={addRemovableIngredient}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {formData.removableIngredients && formData.removableIngredients.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.removableIngredients.map((ingredient, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
                  >
                    <span>{ingredient.name}</span>
                    <button
                      type="button"
                      onClick={() => removeRemovableIngredient(index)}
                      className="hover:text-gray-900"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Portion Options */}
        <Card>
          <CardHeader>
            <CardTitle>Portion Options</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                type="number"
                min="0"
                value={newPortion.grams}
                onChange={(e) => setNewPortion(prev => ({ ...prev, grams: e.target.value }))}
                placeholder="Grams"
                className="flex-1"
              />
              <Input
                type="number"
                min="0"
                step="0.01"
                value={newPortion.price}
                onChange={(e) => setNewPortion(prev => ({ ...prev, price: e.target.value }))}
                placeholder="Price"
                className="flex-1"
              />
              <Button type="button" onClick={addPortionOption}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {formData.portionOptions && formData.portionOptions.length > 0 && (
              <div className="space-y-2">
                {formData.portionOptions.map((portion, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
                  >
                    <div>
                      <span className="font-medium">{portion.grams}g</span>
                      <span className="text-gray-500 ml-2">${portion.price.toFixed(2)}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removePortionOption(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Form Actions */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <Button 
            type="submit"
            className="bg-orange-500 hover:bg-orange-600 w-full sm:w-auto"
          >
            {isEditMode ? 'Update Product' : 'Create Product'}
          </Button>
          <Button 
            type="button"
            variant="outline"
            onClick={() => navigate('/dashboard/products')}
            className="w-full sm:w-auto"
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}