import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, AlertTriangle, ShieldOff, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cyberStore } from "@/lib/mockData";
import { useToast } from "@/hooks/use-toast";

const SIMULATED_IP = "192.168.1." + Math.floor(Math.random() * 254 + 1);

const BruteForce = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [alerts, setAlerts] = useState<{ message: string; type: "warning" | "danger" | "success" }[]>([]);
  const [blocked, setBlocked] = useState(false);
  const { toast } = useToast();

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      toast({ title: "Validation Error", description: "Username and password are required.", variant: "destructive" });
      return;
    }
    if (username.length > 100 || password.length > 100) {
      toast({ title: "Input too long", description: "Max 100 characters.", variant: "destructive" });
      return;
    }

    setLoading(true);
    await new Promise(r => setTimeout(r, 800));

    const result = cyberStore.attemptLogin(username, password, SIMULATED_IP);

    if (result.blocked) {
      setBlocked(true);
      setAlerts(prev => [
        { message: `⛔ IP ${SIMULATED_IP} has been BLOCKED after too many failed attempts.`, type: "danger" },
        ...prev,
      ]);
      toast({ title: "IP Blocked", description: "Too many failed login attempts.", variant: "destructive" });
    } else if (result.success) {
      setAlerts(prev => [
        { message: `✅ Login successful for user "${username}".`, type: "success" },
        ...prev,
      ]);
      toast({ title: "Login Successful", description: `Welcome, ${username}!` });
    } else {
      setAlerts(prev => [
        { message: `⚠️ Failed login attempt for "${username}" from ${SIMULATED_IP}. ${result.attemptsLeft} attempts remaining before block.`, type: "warning" },
        ...prev,
      ]);
    }

    setLoading(false);
    setPassword("");
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-heading text-3xl font-bold mb-2">
            <span className="text-primary text-glow-green">Brute Force</span> Detection
          </h1>
          <p className="text-muted-foreground mb-8">
            Simulated login with brute force protection. IP is blocked after 5 failed attempts.
          </p>

          <div className="rounded-xl bg-card cyber-border p-6 mb-8">
            <div className="flex items-center gap-2 mb-6">
              <Lock className="h-5 w-5 text-primary" />
              <h2 className="font-heading font-semibold">Secure Login</h2>
            </div>

            <p className="text-xs text-muted-foreground font-mono mb-4">
              Your IP: {SIMULATED_IP}
            </p>

            <div className="space-y-4">
              <Input
                placeholder="Username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                disabled={blocked}
                maxLength={100}
                className="bg-background font-mono text-sm"
              />
              <div className="relative">
                <Input
                  type={showPw ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  disabled={blocked}
                  maxLength={100}
                  className="bg-background font-mono text-sm pr-10"
                  onKeyDown={e => e.key === "Enter" && handleLogin()}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              <Button
                onClick={handleLogin}
                disabled={blocked || loading}
                className="w-full cyber-glow font-heading"
              >
                {blocked ? "IP Blocked" : loading ? "Authenticating..." : "Login"}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Demo credentials: admin / cyber2024
              </p>
            </div>
          </div>

          {/* Alerts */}
          {alerts.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-heading font-semibold flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-cyber-yellow" />
                Activity Log
              </h3>
              {alerts.map((alert, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`rounded-lg p-3 text-sm font-mono cyber-border ${
                    alert.type === "danger"
                      ? "bg-destructive/10 border-destructive/30"
                      : alert.type === "success"
                        ? "bg-primary/10 border-primary/30"
                        : "bg-cyber-yellow/10 border-cyber-yellow/30"
                  }`}
                >
                  {alert.message}
                </motion.div>
              ))}
            </div>
          )}

          {blocked && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-6 rounded-xl bg-destructive/10 cyber-border border-destructive/30 p-6 text-center"
            >
              <ShieldOff className="h-12 w-12 text-destructive mx-auto mb-3" />
              <h3 className="font-heading text-lg font-bold text-destructive">Access Denied</h3>
              <p className="text-sm text-muted-foreground mt-1">
                IP {SIMULATED_IP} has been blocked due to suspicious activity.
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default BruteForce;
