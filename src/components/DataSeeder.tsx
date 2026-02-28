import { useState } from 'react';
import { useQuery, useMutation } from '@animaapp/playground-react-sdk';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Database, Loader2 } from 'lucide-react';

export default function DataSeeder() {
  const { toast } = useToast();
  const [isSeeding, setIsSeeding] = useState(false);

  const { data: services } = useQuery('Service');
  const { data: products } = useQuery('Product');
  const { data: staff } = useQuery('Staff');

  const { create: createService } = useMutation('Service');
  const { create: createProduct } = useMutation('Product');
  const { create: createStaff } = useMutation('Staff');

  const hasData = (services && services.length > 0) || 
                  (products && products.length > 0) || 
                  (staff && staff.length > 0);

  const seedData = async () => {
    setIsSeeding(true);

    try {
      // Seed Services
      const sampleServices = [
        { name: 'Screen Replacement', price: 150, duration: '1-2 hours', category: 'Repair', isActive: true },
        { name: 'Battery Replacement', price: 80, duration: '30 mins', category: 'Repair', isActive: true },
        { name: 'Water Damage Repair', price: 200, duration: '2-3 hours', category: 'Repair', isActive: true },
        { name: 'Software Update', price: 30, duration: '30 mins', category: 'Software', isActive: true },
        { name: 'Data Recovery', price: 120, duration: '1-2 days', category: 'Data', isActive: true },
      ];

      for (const service of sampleServices) {
        await createService(service);
      }

      // Seed Products
      const sampleProducts = [
        { name: 'iPhone 13 Screen', sku: 'SCRN-IP13-001', category: 'Screens', stock: 15, price: 180, costPrice: 120, lowStockThreshold: 5, isActive: true },
        { name: 'Samsung S21 Battery', sku: 'BATT-SS21-001', category: 'Batteries', stock: 20, price: 90, costPrice: 60, lowStockThreshold: 10, isActive: true },
        { name: 'USB-C Cable', sku: 'CABL-USBC-001', category: 'Accessories', stock: 50, price: 15, costPrice: 8, lowStockThreshold: 20, isActive: true },
        { name: 'Phone Case', sku: 'CASE-GEN-001', category: 'Accessories', stock: 30, price: 25, costPrice: 12, lowStockThreshold: 15, isActive: true },
        { name: 'Screen Protector', sku: 'PROT-GEN-001', category: 'Accessories', stock: 40, price: 10, costPrice: 5, lowStockThreshold: 20, isActive: true },
      ];

      for (const product of sampleProducts) {
        await createProduct(product);
      }

      // Seed Staff
      const sampleStaff = [
        { name: 'John Smith', role: 'Senior Technician', status: 'active', completedJobs: 145, activeJobs: 3, commission: 2400, commissionTarget: 3000, commissionRate: 15, phone: '555-0101', email: 'john@garage.com' },
        { name: 'Sarah Johnson', role: 'Technician', status: 'active', completedJobs: 98, activeJobs: 2, commission: 1800, commissionTarget: 2500, commissionRate: 12, phone: '555-0102', email: 'sarah@garage.com' },
        { name: 'Mike Davis', role: 'Junior Technician', status: 'active', completedJobs: 56, activeJobs: 1, commission: 1200, commissionTarget: 2000, commissionRate: 10, phone: '555-0103', email: 'mike@garage.com' },
      ];

      for (const member of sampleStaff) {
        await createStaff(member);
      }

      toast({
        title: 'Data Seeded Successfully',
        description: 'Sample services, products, and staff have been added.',
      });
    } catch (err) {
      toast({
        title: 'Seeding Failed',
        description: 'Failed to seed data. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSeeding(false);
    }
  };

  if (hasData) {
    return null;
  }

  return (
    <Card className="p-6 bg-card border-border max-w-2xl mx-auto mt-8">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
          <Database className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="text-card-foreground text-h3 font-semibold mb-2">
            No Data Found
          </h3>
          <p className="text-muted-foreground text-body font-normal mb-4">
            It looks like your database is empty. Would you like to add some sample data to get started?
          </p>
          <Button
            onClick={seedData}
            disabled={isSeeding}
            className="bg-primary text-primary-foreground hover:bg-primary-hover font-normal"
          >
            {isSeeding ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Seeding Data...
              </>
            ) : (
              <>
                <Database className="w-4 h-4 mr-2" />
                Seed Sample Data
              </>
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
}
