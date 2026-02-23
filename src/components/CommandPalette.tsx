import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  LayoutDashboard,
  FileText,
  Users,
  Package,
  Wrench,
  UserCircle,
  ShieldCheck,
  TrendingDown,
  BarChart3,
  Bot,
  Settings,
  Plus,
} from 'lucide-react';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const navigate = useNavigate();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [open, onOpenChange]);

  const runCommand = (command: () => void) => {
    onOpenChange(false);
    command();
  };

  const navigationItems = [
    { icon: <LayoutDashboard className="w-4 h-4" />, label: 'Dashboard', path: '/' },
    { icon: <FileText className="w-4 h-4" />, label: 'Orders', path: '/orders' },
    { icon: <Plus className="w-4 h-4" />, label: 'New Order', path: '/orders/new' },
    { icon: <Users className="w-4 h-4" />, label: 'Customers', path: '/customers' },
    { icon: <Package className="w-4 h-4" />, label: 'Inventory / Sparepart', path: '/inventory' },
    { icon: <Wrench className="w-4 h-4" />, label: 'Services', path: '/services' },
    { icon: <UserCircle className="w-4 h-4" />, label: 'Staff', path: '/staff' },
    { icon: <ShieldCheck className="w-4 h-4" />, label: 'Warranty', path: '/warranty' },
    { icon: <TrendingDown className="w-4 h-4" />, label: 'Expenses', path: '/expenses' },
    { icon: <BarChart3 className="w-4 h-4" />, label: 'Reports', path: '/reports' },
    { icon: <Bot className="w-4 h-4" />, label: 'AI Assistant', path: '/ai-chat' },
    { icon: <Settings className="w-4 h-4" />, label: 'Settings', path: '/settings' },
  ];

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigation">
          {navigationItems.map((item) => (
            <CommandItem
              key={item.path}
              onSelect={() => runCommand(() => navigate(item.path))}
              className="cursor-pointer"
            >
              {item.icon}
              <span className="ml-2">{item.label}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
