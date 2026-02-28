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

interface QuickAddCustomerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCustomerAdded?: (customer: Customer) => void;
}

export default function QuickAddCustomerDialog({
  open,
  onOpenChange,
  onCustomerAdded,
}: QuickAddCustomerDialogProps) {
  const { toast } = useToast();
  const { create, isPending } = useMutation('Customer');
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone) {
      toast({
        title: 'Validation Error',
        description: 'Name and phone are required.',
        variant: 'destructive',
      });
      return;
    }

    try {
      const newCustomer = await create({
        name: formData.name,
        phone: formData.phone,
        email: formData.email || `${formData.phone}@temp.com`,
        totalOrders: 0,
        totalSpent: 0,
        lastVisit: new Date(),
        trend: 0,
      });

      toast({
        title: 'Customer Added',
        description: 'New customer has been added successfully.',
      });

      setFormData({ name: '', phone: '', email: '' });
      onOpenChange(false);
      
      if (onCustomerAdded) {
        onCustomerAdded(newCustomer as any);
      }
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to add customer. Please try again.',
        variant: 'destructive',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card text-card-foreground border-border">
        <DialogHeader>
          <DialogTitle className="text-card-foreground text-h2 font-semibold">Quick Add Customer</DialogTitle>
          <DialogDescription className="text-muted-foreground text-body font-normal">
            Quickly add a new customer with basic information.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="quick-customer-name" className="text-foreground text-body-sm font-normal mb-2 block">
              Name *
            </Label>
            <Input
              id="quick-customer-name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="John Smith"
              className="bg-background text-foreground border-input"
              required
            />
          </div>

          <div>
            <Label htmlFor="quick-customer-phone" className="text-foreground text-body-sm font-normal mb-2 block">
              Phone *
            </Label>
            <Input
              id="quick-customer-phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="(555) 123-4567"
              className="bg-background text-foreground border-input"
              required
            />
          </div>

          <div>
            <Label htmlFor="quick-customer-email" className="text-foreground text-body-sm font-normal mb-2 block">
              Email (Optional)
            </Label>
            <Input
              id="quick-customer-email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="john@email.com"
              className="bg-background text-foreground border-input"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              disabled={isPending}
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary-hover font-normal"
            >
              {isPending ? 'Adding...' : 'Add Customer'}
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
