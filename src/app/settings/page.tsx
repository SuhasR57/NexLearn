
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Settings, UserCircle, Bell, Palette, ShieldCheck, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";

export default function SettingsPage() {
  const { user, isLoading, updateUser } = useCurrentUser();
  const { toast } = useToast();
  
  const [name, setName] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false); // Local UI state for dark mode toggle

  useEffect(() => {
    if (user) {
      setName(user.name);
      setAvatarUrl(user.avatarUrl || '');
      // In a real app, notification preferences would be part of user object
    }
    // Set dark mode based on current documentElement class (from AppHeader's theme toggle)
    setDarkMode(document.documentElement.classList.contains('dark'));
  }, [user]);

  const handleSaveChanges = () => {
    if (!user) return;
    updateUser({ ...user, name, avatarUrl }); // Update user object (locally for demo)
    toast({
      title: "Settings Saved",
      description: "Your profile information has been updated.",
    });
  };
  
  const handleThemeToggle = () => {
    const newDarkModeState = !darkMode;
    setDarkMode(newDarkModeState);
    document.documentElement.classList.toggle('dark', newDarkModeState);
    localStorage.setItem('theme', newDarkModeState ? 'dark' : 'light');
     toast({
      title: `Theme Changed to ${newDarkModeState ? 'Dark' : 'Light'} Mode`,
    });
  };

  if (isLoading || !user) {
    return (
      <div className="container mx-auto py-8">
        <Card className="max-w-3xl mx-auto p-6">
          <div className="flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-2 text-muted-foreground">Loading settings...</p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <Card className="max-w-3xl mx-auto shadow-lg">
        <CardHeader className="bg-muted/30 p-6">
          <div className="flex items-center gap-3">
            <Settings className="h-8 w-8 text-primary" />
            <div>
              <CardTitle className="text-2xl">Settings</CardTitle>
              <CardDescription>Manage your account and preferences.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-8">
          {/* Profile Settings */}
          <section>
            <h2 className="text-xl font-semibold mb-4 flex items-center"><UserCircle className="mr-2 h-5 w-5 text-primary" /> Profile Information</h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={avatarUrl || user.avatarUrl} alt={user.name} data-ai-hint="profile person" />
                  <AvatarFallback>{user.name?.[0]?.toUpperCase() ?? 'U'}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <Label htmlFor="avatarUrl">Avatar URL</Label>
                  <Input id="avatarUrl" value={avatarUrl} onChange={(e) => setAvatarUrl(e.target.value)} placeholder="https://example.com/avatar.png" />
                </div>
              </div>
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="email">Email Address (Display Only)</Label>
                <Input id="email" value={`${user.id}@example.com`} disabled /> {/* Assuming email is based on ID for demo */}
                <p className="text-xs text-muted-foreground mt-1">Email address cannot be changed here.</p>
              </div>
            </div>
          </section>

          <Separator />

          {/* Notification Settings */}
          <section>
            <h2 className="text-xl font-semibold mb-4 flex items-center"><Bell className="mr-2 h-5 w-5 text-primary" /> Notifications</h2>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-md">
                <Label htmlFor="emailNotifications" className="cursor-pointer">Email Notifications</Label>
                <Switch id="emailNotifications" checked={emailNotifications} onCheckedChange={setEmailNotifications} />
              </div>
              <p className="text-xs text-muted-foreground px-3">Receive updates about new courses and platform announcements.</p>
            </div>
          </section>
          
          <Separator />

          {/* Theme Settings */}
          <section>
            <h2 className="text-xl font-semibold mb-4 flex items-center"><Palette className="mr-2 h-5 w-5 text-primary" /> Appearance</h2>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-md">
                <Label htmlFor="darkMode" className="cursor-pointer">Dark Mode</Label>
                <Switch id="darkMode" checked={darkMode} onCheckedChange={handleThemeToggle} />
              </div>
               <p className="text-xs text-muted-foreground px-3">Toggle between light and dark themes for the application.</p>
            </div>
          </section>

          <Separator />

          {/* Account Security (Placeholder) */}
           <section>
            <h2 className="text-xl font-semibold mb-4 flex items-center"><ShieldCheck className="mr-2 h-5 w-5 text-primary" /> Account Security</h2>
            <div className="space-y-2">
                <Button variant="outline">Change Password</Button>
                <p className="text-xs text-muted-foreground">It's a good practice to use a strong, unique password.</p>
            </div>
          </section>

          <div className="pt-4">
            <Button onClick={handleSaveChanges} className="w-full md:w-auto">Save Changes</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
