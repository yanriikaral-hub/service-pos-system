import { useState } from 'react';
import { useMutation } from '@animaapp/playground-react-sdk';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

interface AddProductDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AddProductDialog({ open, onOpenChange }: AddProductDialogProps) {
  const { toast } = useToast();
  const { create, isPending } = useMutation('Product');
  
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    category: '',
    stock: 0,
    price: 0,
    cost_price: 0,
    low_stock_threshold: 10,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.sku || !formData.category) {
      toast({
        title: 'Validation Error',
        description: 'Please fill in all required fields.',
        variant: 'destructive',
      });
      return;
    }

    try {
      await create({
        name: formData.name,
        sku: formData.sku,
        category: formData.category,
        stock: formData.stock,
        price: formData.price,
        costPrice: formData.cost_price,
        lowStockThreshold: formData.low_stock_threshold,
        isActive: true,
      });

      toast({
        title: 'Product Added',
        description: 'New product has been added successfully.',
      });

      setFormData({
        name: '',
        sku: '',
        category: '',
        stock: 0,
        price: 0,
        cost_price: 0,
        low_stock_threshold: 10,
      });
      onOpenChange(false);
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to add product. Please try again.',
        variant: 'destructive',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card text-card-foreground border-border max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-card-foreground text-h2 font-semibold">Add New Product</DialogTitle>
          <DialogDescription className="text-muted-foreground text-body font-normal">
            Enter product information to add to inventory.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="product-name" className="text-foreground text-body-sm font-normal mb-2 block">
                Product Name *
              </Label>
              <Input
                id="product-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="iPhone Screen"
                className="bg-background text-foreground border-input"
                required
              />
            </div>

            <div>
              <Label htmlFor="product-sku" className="text-foreground text-body-sm font-normal mb-2 block">
                SKU *
              </Label>
              <Input
                id="product-sku"
                value={formData.sku}
                onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                placeholder="SCRN-IPH-001"
                className="bg-background text-foreground border-input"
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="product-category" className="text-foreground text-body-sm font-normal mb-2 block">
              Category *
            </Label>
            <Input
              id="product-category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              placeholder="Screens"
              className="bg-background text-foreground border-input"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="product-stock" className="text-foreground text-body-sm font-normal mb-2 block">
                Stock Quantity
              </Label>
              <Input
                id="product-stock"
                type="number"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) })}
                placeholder="0"
                className="bg-background text-foreground border-input"
              />
            </div>

            <div>
              <Label htmlFor="product-threshold" className="text-foreground text-body-sm font-normal mb-2 block">
                Low Stock Threshold
              </Label>
              <Input
                id="product-threshold"
                type="number"
                value={formData.low_stock_threshold}
                onChange={(e) => setFormData({ ...formData, low_stock_threshold: parseInt(e.target.value) })}
                placeholder="10"
                className="bg-background text-foreground border-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="product-cost" className="text-foreground text-body-sm font-normal mb-2 block">
                Cost Price
              </Label>
              <Input
                id="product-cost"
                type="number"
                step="0.01"
                value={formData.cost_price}
                onChange={(e) => setFormData({ ...formData, cost_price: parseFloat(e.target.value) })}
                placeholder="0.00"
                className="bg-background text-foreground border-input"
              />
            </div>

            <div>
              <Label htmlFor="product-price" className="text-foreground text-body-sm font-normal mb-2 block">
                Selling Price
              </Label>
              <Input
                id="product-price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                placeholder="0.00"
                className="bg-background text-foreground border-input"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              disabled={isPending}
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary-hover font-normal"
            >
              {isPending ? 'Adding...' : 'Add Product'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1 bg-secondary text-secondary-foreground border-border hover:bg-secondary-hover font-normal"
            >
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
