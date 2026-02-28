import { useQuery } from '@animaapp/playground-react-sdk';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Mail, Phone, Calendar, TrendingUp, DollarSign, FileText } from 'lucide-react';

interface CustomerDetailDrawerProps {
  customerId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CustomerDetailDrawer({
  customerId,
  open,
  onOpenChange,
}: CustomerDetailDrawerProps) {
  const { data: customer, isPending, error } = useQuery('Customer', customerId || '');

  if (!open) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="bg-card text-card-foreground border-border w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="text-card-foreground text-h2 font-semibold">
            Customer Details
          </SheetTitle>
          <SheetDescription className="text-muted-foreground text-body font-normal">
            View customer information and order history
          </SheetDescription>
        </SheetHeader>

        {isPending && (
          <div className="flex items-center justify-center py-12">
            <div className="text-muted-foreground">Loading customer details...</div>
          </div>
        )}

        {error && (
          <div className="flex items-center justify-center py-12">
            <div className="text-destructive">Error loading customer: {error.message}</div>
          </div>
        )}

        {customer && (
          <div className="mt-6 space-y-6">
            {/* Customer Info */}
            <div>
              <h3 className="text-card-foreground text-h3 font-semibold mb-4">
                {customer.name}
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span className="text-foreground text-body font-normal">{customer.phone}</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span className="text-foreground text-body font-normal">{customer.email}</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-foreground text-body font-normal">
                    Last Visit: {new Date(customer.lastVisit).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            <Separator className="bg-border" />

            {/* Statistics */}
            <div>
              <h4 className="text-card-foreground text-h4 font-semibold mb-4">Statistics</h4>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-secondary rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground text-body-sm font-normal">Total Orders</span>
                  </div>
                  <p className="text-card-foreground text-h3 font-semibold">{customer.totalOrders}</p>
                </div>
                
                <div className="p-4 bg-secondary rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="w-4 h-4 text-success" />
                    <span className="text-muted-foreground text-body-sm font-normal">Total Spent</span>
                  </div>
                  <p className="text-card-foreground text-h3 font-semibold">
                    ${customer.totalSpent.toFixed(2)}
                  </p>
                </div>
              </div>

              {customer.trend !== 0 && (
                <div className="mt-4 p-4 bg-secondary rounded-lg border border-border">
                  <div className="flex items-center gap-2">
                    <TrendingUp className={`w-4 h-4 ${customer.trend > 0 ? 'text-success' : 'text-destructive'}`} />
                    <span className="text-muted-foreground text-body-sm font-normal">Trend</span>
                    <Badge className={customer.trend > 0 ? 'bg-success/20 text-success' : 'bg-destructive/20 text-destructive'}>
                      {customer.trend > 0 ? '+' : ''}{customer.trend}%
                    </Badge>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
