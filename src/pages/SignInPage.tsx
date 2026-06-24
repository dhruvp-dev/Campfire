import { useState, useEffect, type FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { useToast } from '../components/ui/Toast';
import { Logo } from '../components/ui/Logo';
import { useDocumentTitle } from '../hooks/useDocumentTitle';


export default function SignInPage() {
  useDocumentTitle('Sign In | Campfire');
  const { login, currentUser } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // If already logged in, redirect
  useEffect(() => {
    if (currentUser) {
      navigate('/feed');
    }
  }, [currentUser, navigate]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!usernameOrEmail.trim()) return;

    setIsLoading(true);
    // Simulate minor network delay
    setTimeout(() => {
      const success = login(usernameOrEmail);
      setIsLoading(false);
      if (success) {
        toast('Logged in successfully!', 'success');
        navigate('/feed');
      } else {
        toast('Login failed. Please verify credentials.', 'error');
      }
    }, 400);
  };

  const handleDemoSignIn = (username: string) => {
    setUsernameOrEmail(username);
    setIsLoading(true);
    setTimeout(() => {
      login(username);
      setIsLoading(false);
      toast(`Logged in as demo user: @${username}`, 'success');
      navigate('/feed');
    }, 300);
  };

  return (
    <PageWrapper>
      <div className="flex-1 flex items-center justify-center py-10">
        <Card className="w-full max-w-md shadow-lg border-border/80">
          <CardHeader className="space-y-1 text-center">
            <Logo variant="icon" size="lg" className="mx-auto mb-2" />
            <CardTitle>Sign in to Campfire</CardTitle>
            <CardDescription>
              Enter your username or email address below to access the community
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="username-email" className="block text-xs font-bold text-foreground mb-1">
                  Username or Email
                </label>
                <Input
                  id="username-email"
                  type="text"
                  placeholder="e.g. david_k"
                  required
                  value={usernameOrEmail}
                  onChange={(e) => setUsernameOrEmail(e.target.value)}
                  disabled={isLoading}
                />
              </div>

              <Button type="submit" className="w-full" isLoading={isLoading}>
                Sign In
              </Button>
            </form>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-border/40"></div>
              <span className="flex-shrink mx-4 text-[10px] text-muted-foreground uppercase font-bold tracking-wider">
                Demo Accounts
              </span>
              <div className="flex-grow border-t border-border/40"></div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-left">
              <button
                type="button"
                onClick={() => handleDemoSignIn('sarah_j')}
                className="focus-ring text-[11px] font-semibold p-2.5 rounded-lg border border-border/80 bg-secondary/35 text-foreground hover:bg-secondary transition-all text-center cursor-pointer"
              >
                Sarah Jenkins (Product)
              </button>
              <button
                type="button"
                onClick={() => handleDemoSignIn('david_k')}
                className="focus-ring text-[11px] font-semibold p-2.5 rounded-lg border border-border/80 bg-secondary/35 text-foreground hover:bg-secondary transition-all text-center cursor-pointer"
              >
                David Kael (Founder)
              </button>
            </div>

            <div className="text-center text-xs text-muted-foreground pt-4 border-t border-border/40">
              Don't have an account?{' '}
              <Link to="/signup" className="font-semibold text-primary hover:underline">
                Create one
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageWrapper>
  );
}
