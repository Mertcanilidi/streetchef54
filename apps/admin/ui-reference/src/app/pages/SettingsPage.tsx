import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { toast } from 'sonner';

export default function SettingsPage() {
  const [username, setUsername] = useState('admin');
  const [currentPasswordError, setCurrentPasswordError] = useState(false);

  const handleSaveSecurityChanges = () => {
    // Example validation: simulate incorrect password check
    const currentPasswordInput = document.getElementById('current-password') as HTMLInputElement;
    
    if (!currentPasswordInput?.value) {
      setCurrentPasswordError(true);
      return;
    }
    
    // Simulate password validation (in real app, this would be backend validation)
    // For demo purposes, let's say the correct password is "admin123"
    if (currentPasswordInput.value !== 'admin123') {
      setCurrentPasswordError(true);
      return;
    }
    
    setCurrentPasswordError(false);
    toast.success('Security settings updated successfully');
  };

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-sm md:text-base text-gray-600">Manage your restaurant settings and preferences</p>
      </div>

      <div className="space-y-4 md:space-y-6 max-w-2xl">
        {/* Account Security */}
        <Card>
          <CardHeader>
            <CardTitle>Account Security</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="current-password">
                Current Password <span className="text-red-500">*</span>
              </Label>
              <Input
                id="current-password"
                type="password"
                placeholder="Enter current password"
                className={currentPasswordError ? 'border-red-500 focus-visible:ring-red-500' : ''}
                onChange={() => setCurrentPasswordError(false)}
              />
              {currentPasswordError && (
                <p className="text-sm text-red-500">Current Password doğru değil</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-password">New Password</Label>
              <Input
                id="new-password"
                type="password"
                placeholder="Enter new password"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-password">Confirm New Password</Label>
              <Input
                id="confirm-password"
                type="password"
                placeholder="Confirm new password"
              />
            </div>
            <Button 
              onClick={handleSaveSecurityChanges}
              className="bg-orange-500 hover:bg-orange-600 w-full sm:w-auto"
            >
              Save Security Changes
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}