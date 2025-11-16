
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, Lock, Mail, Eye, EyeOff, Building } from 'lucide-react';
import binaryLogo from '@/assets/binarylogo.png';

const AuthPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-full min-h-screen lg:grid lg:grid-cols-2">
      {/* Branding Section */}
      <div className="hidden lg:flex flex-col items-center justify-center bg-gradient-to-br from-primary/5 via-background to-background p-12 text-center relative">
        <div className="max-w-md">
          <img src={binaryLogo} alt="Sangharsh Graphics" className="w-32 mx-auto mb-8" />
          <h1 className="text-4xl font-bold text-gradient mb-4">
            Design Beyond Limits
          </h1>
          <p className="text-lg text-foreground/80">
            Fuel your creativity and bring your ideas to life. Welcome to the hub of digital artistry.
          </p>
        </div>
        <div className="absolute bottom-8 left-0 right-0 text-sm text-foreground/50">
          © 2025 Binary Tech Buddies. All Rights Reserved.
        </div>
      </div>

      {/* Form Section */}
      <div className="flex items-center justify-center p-4 min-h-screen bg-gradient-to-br from-primary/5 via-background to-background lg:bg-background">
        <div className="w-full max-w-md">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-background/80 backdrop-blur-sm border border-border/20">
              <TabsTrigger value="login" className="py-3">Login</TabsTrigger>
              <TabsTrigger value="register" className="py-3">Register</TabsTrigger>
            </TabsList>

            {/* Login Form */}
            <TabsContent value="login">
              <Card className="bg-background/80 backdrop-blur-sm border-border/20 shadow-2xl animate-fade-in">
                <CardHeader className="text-center">
                  <Building className="mx-auto h-12 w-12 text-primary" />
                  <CardTitle className="text-3xl font-bold text-gradient pt-4">Welcome Back!</CardTitle>
                  <CardDescription className="pt-2 text-foreground/70">Sign in to continue to Sangharsh Graphics</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/50" />
                    <Input id="login-email" type="email" placeholder="Email" className="pl-10 h-12" />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/50" />
                    <Input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Password"
                      className="pl-10 h-12 pr-12"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-3 top-1/2 -translate-y-1/2 h-8 w-8 text-foreground/50 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff /> : <Eye />}
                    </Button>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                  <Button className="w-full h-12 text-lg bg-gradient-primary shadow-glow animate-glow">Login</Button>
                  <div className="relative w-full">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-border/20"></span>
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-background px-2 text-foreground/50">Or continue with</span>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full h-12 text-lg">
                    <span className="mr-2">G</span> Continue with Google
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* Registration Form */}
            <TabsContent value="register">
              <Card className="bg-background/80 backdrop-blur-sm border-border/20 shadow-2xl animate-fade-in">
                <CardHeader className="text-center">
                  <Building className="mx-auto h-12 w-12 text-primary" />
                  <CardTitle className="text-3xl font-bold text-gradient pt-4">Create an Account</CardTitle>
                  <CardDescription className="pt-2 text-foreground/70">Join us and start your design journey!</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/50" />
                    <Input id="register-username" placeholder="Username" className="pl-10 h-12" />
                  </div>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/50" />
                    <Input id="register-email" type="email" placeholder="Email" className="pl-10 h-12" />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/50" />
                    <Input
                      id="register-password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Password"
                      className="pl-10 h-12 pr-12"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-3 top-1/2 -translate-y-1/2 h-8 w-8 text-foreground/50 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff /> : <Eye />}
                    </Button>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                  <Button className="w-full h-12 text-lg bg-gradient-primary shadow-glow animate-glow">Register</Button>
                  <div className="relative w-full">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-border/20"></span>
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-background px-2 text-foreground/50">Or continue with</span>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full h-12 text-lg">
                    <span className="mr-2">G</span> Continue with Google
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
