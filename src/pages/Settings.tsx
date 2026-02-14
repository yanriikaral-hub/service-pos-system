import { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@animaapp/playground-react-sdk';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Settings as SettingsIcon, Save, Building } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Settings() {
  const { toast } = useToast();
  const [storeInfo, setStoreInfo] = useState({
    storeName: 'NEVRA POS SERVICE',
    address: 'Jl. Contoh No. 123, Jakarta',
    phone: '0812-3456-7890',
    email: 'admin@nevra.com',
    footerNote: 'Terima kasih atas kepercayaan Anda'
  });

  // Fetch settings from backend
  const { data: settings, isPending } = useQuery('StoreSetting');
  const { create, update, isPending: isSaving } = useMutation('StoreSetting');

  useEffect(() => {
    if (settings && settings.length > 0) {
      const current = settings[0];
      setStoreInfo({
        storeName: current.storeName,
        address: current.address,
        phone: current.phone,
        email: current.email,
        footerNote: current.footerNote
      });
    }
  }, [settings]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (settings && settings.length > 0) {
        // Update existing
        await update(settings[0].id, storeInfo);
      } else {
        // Create new
        await create(storeInfo);
      }

      // Also save to localStorage for offline fallback/quick access
      localStorage.setItem('storeSettings', JSON.stringify({
        name: storeInfo.storeName, // Map storeName to name for legacy compatibility
        address: storeInfo.address,
        phone: storeInfo.phone,
        email: storeInfo.email,
        footerNote: storeInfo.footerNote
      }));

      toast({
        title: 'Settings Saved',
        description: 'Store information has been updated in the database.',
      });
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to save settings.',
        variant: 'destructive',
      });
    }
  };

  if (isPending) return <div className="p-8 text-center">Loading settings...</div>;

  return (
    <div className="max-w-[1440px] mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-card-foreground text-h1 font-semibold mb-2 flex items-center gap-2">
          <SettingsIcon className="w-8 h-8 text-primary" />
          Settings
        </h1>
        <p className="text-muted-foreground text-body font-normal">Manage application and store configuration</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-card border-border">
          <div className="flex items-center gap-2 mb-6">
            <Building className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-semibold">Store Information</h2>
          </div>
          
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <Label>Store Name</Label>
              <Input 
                value={storeInfo.storeName} 
                onChange={e => setStoreInfo({...storeInfo, storeName: e.target.value})} 
              />
            </div>
            <div>
              <Label>Address</Label>
              <Input 
                value={storeInfo.address} 
                onChange={e => setStoreInfo({...storeInfo, address: e.target.value})} 
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Phone / WhatsApp</Label>
                <Input 
                  value={storeInfo.phone} 
                  onChange={e => setStoreInfo({...storeInfo, phone: e.target.value})} 
                />
              </div>
              <div>
                <Label>Email</Label>
                <Input 
                  value={storeInfo.email} 
                  onChange={e => setStoreInfo({...storeInfo, email: e.target.value})} 
                />
              </div>
            </div>
            <div>
              <Label>Invoice Footer Note</Label>
              <Input 
                value={storeInfo.footerNote} 
                onChange={e => setStoreInfo({...storeInfo, footerNote: e.target.value})} 
                placeholder="e.g. Barang yang sudah dibeli tidak dapat dikembalikan"
              />
            </div>
            
            <Button type="submit" className="w-full mt-4" disabled={isSaving}>
              <Save className="w-4 h-4 mr-2" /> 
              {isSaving ? 'Saving...' : 'Save Changes'}
            </Button>
          </form>
        </Card>

        <Card className="p-6 bg-card border-border">
          <h2 className="text-xl font-semibold mb-4">Application Info</h2>
          <div className="space-y-4 text-sm">
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-muted-foreground">Version</span>
              <span>1.0.0 (Enterprise)</span>
            </div>
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-muted-foreground">Build Date</span>
              <span>{new Date().toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-muted-foreground">License</span>
              <span>Pro / Self-Hosted</span>
            </div>
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-muted-foreground">Database Status</span>
              <span className="text-green-500 font-medium">Connected (Real Data)</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
