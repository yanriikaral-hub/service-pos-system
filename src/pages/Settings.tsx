import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/lib/supabase';
import { Eye, EyeOff } from 'lucide-react';

export default function Settings() {
  const { toast } = useToast();

  // Store Settings State
  const [storeName, setStoreName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [footerNote, setFooterNote] = useState('');
  const [storeSettingId, setStoreSettingId] = useState<string | null>(null);

  // AI Config State
  const [apiKey, setApiKey] = useState('');
  const [showApiKey, setShowApiKey] = useState(false);
  const [provider, setProvider] = useState('openai');
  const [modelName, setModelName] = useState('gpt-4');
  const [systemPrompt, setSystemPrompt] = useState('');
  const [aiConfigId, setAiConfigId] = useState<string | null>(null);

  // Loading states
  const [isLoadingStore, setIsLoadingStore] = useState(true);
  const [isLoadingAI, setIsLoadingAI] = useState(true);
  const [isSavingStore, setIsSavingStore] = useState(false);
  const [isSavingAI, setIsSavingAI] = useState(false);

  // Load Store Settings
  useEffect(() => {
    loadStoreSettings();
  }, []);

  // Load AI Config
  useEffect(() => {
    loadAIConfig();
  }, []);

  const loadStoreSettings = async () => {
    try {
      setIsLoadingStore(true);
      const { data, error } = await supabase
        .from('store_settings')
        .select('*')
        .limit(1)
        .single();

      if (error && error.code !== 'PGRST116') {
        throw error;
      }

      if (data) {
        setStoreSettingId(data.id);
        setStoreName(data.store_name || '');
        setAddress(data.address || '');
        setPhone(data.phone || '');
        setEmail(data.email || '');
        setFooterNote(data.footer_note || '');
      }
    } catch (error) {
      console.error('Error loading store settings:', error);
      toast({
        title: 'Error',
        description: 'Failed to load store settings',
        variant: 'destructive',
      });
    } finally {
      setIsLoadingStore(false);
    }
  };

  const loadAIConfig = async () => {
    try {
      setIsLoadingAI(true);
      const { data, error } = await supabase
        .from('ai_configs')
        .select('*')
        .eq('is_active', true)
        .limit(1)
        .single();

      if (error && error.code !== 'PGRST116') {
        throw error;
      }

      if (data) {
        setAiConfigId(data.id);
        setApiKey(data.api_key || '');
        setProvider(data.provider || 'openai');
        setModelName(data.model_name || 'gpt-4');
        setSystemPrompt(data.system_prompt || '');
      }
    } catch (error) {
      console.error('Error loading AI config:', error);
      toast({
        title: 'Error',
        description: 'Failed to load AI configuration',
        variant: 'destructive',
      });
    } finally {
      setIsLoadingAI(false);
    }
  };

  const handleSaveStoreSettings = async () => {
    try {
      setIsSavingStore(true);

      const storeData = {
        store_name: storeName,
        address,
        phone,
        email,
        footer_note: footerNote,
      };

      if (storeSettingId) {
        const { error } = await supabase
          .from('store_settings')
          .update(storeData)
          .eq('id', storeSettingId);

        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from('store_settings')
          .insert([storeData])
          .select()
          .single();

        if (error) throw error;
        if (data) setStoreSettingId(data.id);
      }

      toast({
        title: 'Success',
        description: 'Store settings saved successfully',
      });
    } catch (error) {
      console.error('Error saving store settings:', error);
      toast({
        title: 'Error',
        description: 'Failed to save store settings',
        variant: 'destructive',
      });
    } finally {
      setIsSavingStore(false);
    }
  };

  const handleSaveAIConfig = async () => {
    try {
      setIsSavingAI(true);

      const aiData = {
        api_key: apiKey,
        provider,
        model_name: modelName,
        system_prompt: systemPrompt,
        is_active: true,
      };

      if (aiConfigId) {
        const { error } = await supabase
          .from('ai_configs')
          .update(aiData)
          .eq('id', aiConfigId);

        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from('ai_configs')
          .insert([aiData])
          .select()
          .single();

        if (error) throw error;
        if (data) setAiConfigId(data.id);
      }

      toast({
        title: 'Success',
        description: 'AI configuration saved successfully',
      });
    } catch (error) {
      console.error('Error saving AI config:', error);
      toast({
        title: 'Error',
        description: 'Failed to save AI configuration',
        variant: 'destructive',
      });
    } finally {
      setIsSavingAI(false);
    }
  };

  if (isLoadingStore || isLoadingAI) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-lg">Loading settings...</div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your store and AI configuration</p>
      </div>

      {/* Store Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Store Information</CardTitle>
          <CardDescription>
            Configure your store details for invoices and receipts
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="storeName">Store Name</Label>
            <Input
              id="storeName"
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              placeholder="My Garage"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="123 Main St, City, Country"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1234567890"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="contact@mygarage.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="footerNote">Invoice Footer Note</Label>
            <Textarea
              id="footerNote"
              value={footerNote}
              onChange={(e) => setFooterNote(e.target.value)}
              placeholder="Thank you for your business!"
              rows={3}
            />
          </div>

          <Button onClick={handleSaveStoreSettings} disabled={isSavingStore}>
            {isSavingStore ? 'Saving...' : 'Save Store Settings'}
          </Button>
        </CardContent>
      </Card>

      {/* AI Configuration */}
      <Card>
        <CardHeader>
          <CardTitle>AI Configuration</CardTitle>
          <CardDescription>
            Configure AI provider and model for the AI Chat feature
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="provider">AI Provider</Label>
            <Select value={provider} onValueChange={setProvider}>
              <SelectTrigger id="provider">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="openai">OpenAI</SelectItem>
                <SelectItem value="gemini">Google Gemini</SelectItem>
                <SelectItem value="claude">Anthropic Claude</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="apiKey">API Key</Label>
            <div className="relative">
              <Input
                id="apiKey"
                type={showApiKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-..."
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowApiKey(!showApiKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="modelName">Model Name</Label>
            <Input
              id="modelName"
              value={modelName}
              onChange={(e) => setModelName(e.target.value)}
              placeholder="gpt-4, gemini-pro, claude-3-opus"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="systemPrompt">System Prompt</Label>
            <Textarea
              id="systemPrompt"
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              placeholder="You are a helpful assistant for a garage management system..."
              rows={6}
            />
          </div>

          <Button onClick={handleSaveAIConfig} disabled={isSavingAI}>
            {isSavingAI ? 'Saving...' : 'Save AI Configuration'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
