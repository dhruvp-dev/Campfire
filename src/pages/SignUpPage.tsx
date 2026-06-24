import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { useToast } from '../components/ui/Toast';
import { Logo } from '../components/ui/Logo';
import { useDocumentTitle } from '../hooks/useDocumentTitle';


export default function SignUpPage() {
  useDocumentTitle('Sign Up | Campfire');
  const { signUp, currentUser } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [role, setRole] = useState('');
  const [bio, setBio] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // If already logged in, redirect
  useEffect(() => {
    if (currentUser) {
      navigate('/feed');
    }
  }, [currentUser, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !username.trim() || !role.trim()) {
      toast('Name, username, and role are required', 'error');
      return;
    }

    setIsLoading(true);
    // Simulate minor network delay
    setTimeout(() => {
      signUp(name, username, role, bio);
      setIsLoading(false);
      toast('Account created! Welcome to Campfire.', 'success');
      navigate('/feed');
    }, 450);
  };

  return (
    <PageWrapper>
      <div className="flex-1 flex items-center justify-center py-8">
        <Card className="w-full max-w-md shadow-lg border-border/80">
          <CardHeader className="space-y-1 text-center">
            <Logo variant="icon" size="lg" className="mx-auto mb-2" />
            <CardTitle>Create an account</CardTitle>
            <CardDescription>
              Join the Campfire creator community
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="signup-name" className="block text-xs font-bold text-foreground mb-1">
                  Full Name
                </label>
                <Input
                  id="signup-name"
                  type="text"
                  placeholder="Sarah Jenkins"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isLoading}
                />
              </div>

              <div>
                <label htmlFor="signup-username" className="block text-xs font-bold text-foreground mb-1">
                  Username
                </label>
                <Input
                  id="signup-username"
                  type="text"
                  placeholder="sarah_j"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={isLoading}
                />
              </div>

              <div>
                <label htmlFor="signup-role" className="block text-xs font-bold text-foreground mb-1">
                  Role / Occupation
                </label>
                <Input
                  id="signup-role"
                  type="text"
                  placeholder="Software Engineer @ Linear"
                  required
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  disabled={isLoading}
                />
              </div>

              <div>
                <label htmlFor="signup-bio" className="block text-xs font-bold text-foreground mb-1">
                  Short Bio
                </label>
                <Textarea
                  id="signup-bio"
                  placeholder="Tell the community who you are and what you build..."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  disabled={isLoading}
                  className="min-h-[80px]"
                />
              </div>

              <Button type="submit" className="w-full" isLoading={isLoading}>
                Sign Up
              </Button>
            </form>

            <div className="text-center text-xs text-muted-foreground pt-4 border-t border-border/40">
              Already have an account?{' '}
              <Link to="/signin" className="font-semibold text-primary hover:underline">
                Sign in
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageWrapper>
  );
}
