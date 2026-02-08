import { Menu, UtensilsCrossed } from 'lucide-react';
import { Button } from '@/app/components/ui/button';

interface MobileHeaderProps {
  onMenuClick: () => void;
}

export function MobileHeader({ onMenuClick }: MobileHeaderProps) {
  return (
    <div className="lg:hidden bg-white border-b border-gray-200 p-4 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <div className="bg-orange-500 p-2 rounded-lg">
          <UtensilsCrossed className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="font-bold text-base">QR Menu</h1>
          <p className="text-xs text-gray-500">Admin Dashboard</p>
        </div>
      </div>
      <Button variant="ghost" size="sm" onClick={onMenuClick}>
        <Menu className="h-6 w-6" />
      </Button>
    </div>
  );
}
