/**
 * Brute Force Awareness Page
 * 
 * This page educates users about password security and brute force attacks.
 * It includes:
 * - Password Strength Checker with real-time analysis
 * - Progress bar showing strength level
 * - Suggestions for improving password security
 * - Brute force login simulation (from the original BruteForce page)
 * 
 * Password strength is calculated based on: length, uppercase, lowercase,
 * numbers, special characters, and common patterns.
 */
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Lock, Eye, EyeOff, Shield, AlertTriangle, ShieldOff, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { cyberStore } from "@/lib/mockData";
import { useToast } from "@/hooks/use-toast";

// Common weak passwords to check against
const COMMON_PASSWORDS = [
  "password", "123456", "qwerty", "admin", "letmein",
  "welcome", "monkey", "dragon", "master", "abc123",
];

/**
 * Analyzes password strength and returns a score, label, and suggestions.
 * Score ranges from 0-100.
 */
const analyzePassword = (password: string) => {
  if (!password) return { score: 0, label: "Enter a password", color: "text-muted-foreground", suggestions: [] };

  let score = 0;
  const suggestions: string[] = [];

  // Length checks
  if (password.length >= 8) score += 20;
  else suggestions.push("Use at least 8 characters");
  if (password.length >= 12) score += 10;
  if (password.length >= 16) score += 10;

  // Character variety checks
  if (/[a-z]/.test(password)) score += 10;
  else suggestions.push("Add lowercase letters");
  if (/[A-Z]/.test(password)) score += 10;
  else suggestions.push("Add uppercase letters");
  if (/[0-9]/.test(password)) score += 10;
  else suggestions.push("Add numbers");
  if (/[^a-zA-Z0-9]/.test(password)) score += 15;
  else suggestions.push("Add special characters (!@#$%^&*)");

  // Variety bonus
  const uniqueChars = new Set(password).size;
  if (uniqueChars >= 8) score += 10;
  else suggestions.push("Use more unique characters");

  // Penalty for common passwords
  if (COMMON_PASSWORDS.includes(password.toLowerCase())) {
    score = Math.min(score, 10);
    suggestions.unshift("⚠️ This is a commonly used password!");
  }

  // Penalty for repeated characters
  if (/(.)\1{2,}/.test(password)) {
    score -= 10;
    suggestions.push("Avoid repeating characters");
  }

  // Clamp score
  score = Math.max(0, Math.min(100, score));

  // Determine label and color
  let label: string;
  let color: string;
  if (score >= 80) { label = "Strong"; color = "text-primary"; }
  else if (score >= 50) { label = "Medium"; color = "text-cyber-yellow"; }
  else { label = "Weak"; color = "text-destructive"; }

  return { score, label, color, suggestions };
};

// Simulated IP for brute force demo
const SIMULATED_IP = "192.168.1." + Math.floor(Math.random() * 254 + 1);

const BruteForceAwareness = () => {
  // Password checker state
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const analysis = useMemo(() => analyzePassword(password), [password]);

  // Brute force login simulation state
  const [username, setUsername] = useState("");
  const [loginPw, setLoginPw] = useState("");
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [alerts, setAlerts] = useState<{ message: string; type: "warning" | "danger" | "success" }[]>([]);
  const [blocked, setBlocked] = useState(false);
  const { toast } = useToast();

  /**
   * Handles login attempt simulation.
   * After 5 failed attempts, the simulated IP is blocked.
   */
  const handleLogin = async () => {
    if (!username.trim() || !loginPw.trim()) {
      toast({ title: "Validation Error", description: "Username and password are required.", variant: "destructive" });
      return;
    }
    if (username.length > 100 || loginPw.length > 100) {
      toast({ title: "Input too long", description: "Max 100 characters.", variant: "destructive" });
      return;
    }

    setLoading(true);
    await new Promise(r => setTimeout(r, 800));

    const result = cyberStore.attemptLogin(username, loginPw, SIMULATED_IP);

    if (result.blocked) {
      setBlocked(true);
      setAlerts(prev => [
        { message: `⛔ IP ${SIMULATED_IP} has been BLOCKED after too many failed attempts.`, type: "danger" },
        ...prev,
      ]);
    } else if (result.success) {
      setAlerts(prev => [
        { message: `✅ Login successful for "${username}".`, type: "success" },
        ...prev,
      ]);
    } else {
      setAlerts(prev => [
        { message: `⚠️ Failed login for "${username}" from ${SIMULATED_IP}. ${result.attemptsLeft} attempts left.`, type: "warning" },
        ...prev,
      ]);
    }

    setLoading(false);
    setLoginPw("");
  };

  // Password strength criteria for the checklist
  const criteria = [
    { label: "At least 8 characters", met: password.length >= 8 },
    { label: "Contains uppercase letter", met: /[A-Z]/.test(password) },
    { label: "Contains lowercase letter", met: /[a-z]/.test(password) },
    { label: "Contains number", met: /[0-9]/.test(password) },
    { label: "Contains special character", met: /[^a-zA-Z0-9]/.test(password) },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-heading text-3xl font-bold mb-2">
            <span className="text-primary text-glow-green">Brute Force</span> Awareness
          </h1>
          <p className="text-muted-foreground mb-8">
            Learn about password security and see brute force detection in action.
          </p>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Password Strength Checker */}
            <div className="rounded-xl bg-card cyber-border p-6">
              <div className="flex items-center gap-2 mb-6">
                <Shield className="h-5 w-5 text-primary" />
                <h2 className="font-heading font-semibold">Password Strength Checker</h2>
              </div>

              {/* Password Input */}
              <div className="relative mb-4">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter a password to test..."
                  className="bg-background font-mono text-sm pr-10"
                  maxLength={128}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              {/* Strength Bar */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-muted-foreground">Strength</span>
                  <span className={`text-xs font-mono font-bold ${analysis.color}`}>
                    {analysis.label} ({analysis.score}%)
                  </span>
                </div>
                <Progress
                  value={analysis.score}
                  className={`h-3 ${
                    analysis.score >= 80 ? "[&>div]:bg-primary" :
                    analysis.score >= 50 ? "[&>div]:bg-cyber-yellow" :
                    "[&>div]:bg-destructive"
                  }`}
                />
              </div>

              {/* Criteria Checklist */}
              <div className="space-y-2 mb-4">
                {criteria.map((c, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-mono">
                    {c.met ? (
                      <CheckCircle className="h-3.5 w-3.5 text-primary flex-shrink-0" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                    )}
                    <span className={c.met ? "text-foreground" : "text-muted-foreground"}>
                      {c.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Suggestions */}
              {analysis.suggestions.length > 0 && password.length > 0 && (
                <div className="rounded-lg bg-secondary/50 p-3 space-y-1">
                  <p className="text-xs font-heading font-semibold text-muted-foreground">Suggestions:</p>
                  {analysis.suggestions.map((s, i) => (
                    <p key={i} className="text-xs text-muted-foreground font-mono">• {s}</p>
                  ))}
                </div>
              )}
            </div>

            {/* Brute Force Login Simulation */}
            <div className="space-y-6">
              <div className="rounded-xl bg-card cyber-border p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Lock className="h-5 w-5 text-primary" />
                  <h2 className="font-heading font-semibold">Login Simulation</h2>
                </div>

                <p className="text-xs text-muted-foreground font-mono mb-4">
                  Your IP: {SIMULATED_IP} — IP blocked after 5 failed attempts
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
                      type={showLoginPw ? "text" : "password"}
                      placeholder="Password"
                      value={loginPw}
                      onChange={e => setLoginPw(e.target.value)}
                      disabled={blocked}
                      maxLength={100}
                      className="bg-background font-mono text-sm pr-10"
                      onKeyDown={e => e.key === "Enter" && handleLogin()}
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPw(!showLoginPw)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showLoginPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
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

              {/* Blocked Banner */}
              {blocked && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-xl bg-destructive/10 cyber-border border-destructive/30 p-6 text-center"
                >
                  <ShieldOff className="h-10 w-10 text-destructive mx-auto mb-2" />
                  <h3 className="font-heading font-bold text-destructive">Access Denied</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    IP {SIMULATED_IP} blocked due to suspicious activity.
                  </p>
                </motion.div>
              )}

              {/* Activity Log */}
              {alerts.length > 0 && (
                <div className="space-y-2">
                  <h3 className="font-heading font-semibold flex items-center gap-2 text-sm">
                    <AlertTriangle className="h-4 w-4 text-cyber-yellow" />
                    Activity Log
                  </h3>
                  <div className="max-h-48 overflow-y-auto space-y-2">
                    {alerts.map((alert, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={`rounded-lg p-2.5 text-xs font-mono cyber-border ${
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
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BruteForceAwareness;
