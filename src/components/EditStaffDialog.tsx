import { useState, useEffect } from 'react';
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

interface EditStaffDialogProps {
  staff: any | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function EditStaffDialog({ staff, open, onOpenChange }: EditStaffDialogProps) {
  const { toast } = useToast();
  const { update, isPending } = useMutation('Staff');
  
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    phone: '',
    email: '',
    commission_rate: 0,
    status: 'active',
  });

  useEffect(() => {
    if (staff) {
      setFormData({
        name: staff.name,
        role: staff.role,
        phone: staff.phone,
        email: staff.email,
        commission_rate: staff.commissionRate || 0,
        status: staff.status,
      });
    }
  }, [staff]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!staff) return;

    if (!formData.name || !formData.role || !formData.phone || !formData.email) {
      toast({
        title: 'Validation Error',
        description: 'Please fill in all required fields.',
        variant: 'destructive',
      });
      return;
    }

    try {
      await update(staff.id, {
        name: formData.name,
        role: formData.role,
        phone: formData.phone,
        email: formData.email,
        commissionRate: formData.commission_rate,
        status: formData.status,
      });

      toast({
        title: 'Staff Updated',
        description: 'Staff member has been updated successfully.',
      });

      onOpenChange(false);
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to update staff member. Please try again.',
        variant: 'destructive',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card text-card-foreground border-border">
        <DialogHeader>
          <DialogTitle className="text-card-foreground text-h2 font-semibold">Edit Staff</DialogTitle>
          <DialogDescription className="text-muted-foreground text-body font-normal">
            Update staff member information.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="edit-staff-name" className="text-foreground text-body-sm font-normal mb-2 block">
              Name *
            </Label>
            <Input
              id="edit-staff-name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="John Doe"
              className="bg-background text-foreground border-input"
              required
            />
          </div>

          <div>
            <Label htmlFor="edit-staff-role" className="text-foreground text-body-sm font-normal mb-2 block">
              Role *
            </Label>
            <Input
              id="edit-staff-role"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              placeholder="Senior Technician"
              className="bg-background text-foreground border-input"
              required
            />
          </div>

          <div>
            <Label htmlFor="edit-staff-phone" className="text-foreground text-body-sm font-normal mb-2 block">
              Phone *
            </Label>
            <Input
              id="edit-staff-phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="(555) 123-4567"
              className="bg-background text-foreground border-input"
              required
            />
          </div>

          <div>
            <Label htmlFor="edit-staff-email" className="text-foreground text-body-sm font-normal mb-2 block">
              Email *
            </Label>
            <Input
              id="edit-staff-email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="john@email.com"
              className="bg-background text-foreground border-input"
              required
            />
          </div>

          <div>
            <Label htmlFor="edit-commission-rate" className="text-foreground text-body-sm font-normal mb-2 block">
              Commission Rate (%)
            </Label>
            <Input
              id="edit-commission-rate"
              type="number"
              value={formData.commission_rate}
              onChange={(e) => setFormData({ ...formData, commission_rate: parseFloat(e.target.value) })}
              placeholder="10"
              className="bg-background text-foreground border-input"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              disabled={isPending}
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary-hover font-normal"
            >
              {isPending ? 'Updating...' : 'Update Staff'}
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
