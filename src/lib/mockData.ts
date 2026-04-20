export interface LoginAttempt {
  id: string;
  ip: string;
  username: string;
  timestamp: Date;
  success: boolean;
}

export interface ScanReport {
  id: string;
  url: string;
  type: 'port' | 'header' | 'vulnerability';
  timestamp: Date;
  findings: ScanFinding[];
}

export interface ScanFinding {
  name: string;
  status: 'safe' | 'warning' | 'critical';
  details: string;
}

export interface BlockedIP {
  ip: string;
  blockedAt: Date;
  attempts: number;
}

// Simulated data store
class CyberStore {
  loginAttempts: LoginAttempt[] = [];
  scanReports: ScanReport[] = [];
  blockedIPs: BlockedIP[] = [];
  failedCounts: Record<string, number> = {};

  constructor() {
    // Seed some data
    const ips = ['192.168.1.105', '10.0.0.42', '172.16.0.8', '203.0.113.50'];
    for (let i = 0; i < 20; i++) {
      const ip = ips[Math.floor(Math.random() * ips.length)];
      const success = Math.random() > 0.6;
      this.loginAttempts.push({
        id: `la-${i}`,
        ip,
        username: success ? 'admin' : ['admin', 'root', 'test', 'user'][Math.floor(Math.random() * 4)],
        timestamp: new Date(Date.now() - Math.random() * 86400000 * 7),
        success,
      });
    }
    this.loginAttempts.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

    this.blockedIPs.push(
      { ip: '203.0.113.50', blockedAt: new Date(Date.now() - 3600000), attempts: 7 },
      { ip: '10.0.0.42', blockedAt: new Date(Date.now() - 7200000), attempts: 5 },
    );
  }

  attemptLogin(username: string, password: string, ip: string): { success: boolean; blocked: boolean; attemptsLeft?: number } {
    const isBlocked = this.blockedIPs.some(b => b.ip === ip);
    if (isBlocked) return { success: false, blocked: true };

    const success = username === 'admin' && password === 'cyber2024';
    const attempt: LoginAttempt = {
      id: `la-${Date.now()}`,
      ip,
      username,
      timestamp: new Date(),
      success,
    };
    this.loginAttempts.unshift(attempt);

    if (!success) {
      this.failedCounts[ip] = (this.failedCounts[ip] || 0) + 1;
      if (this.failedCounts[ip] >= 5) {
        this.blockedIPs.push({ ip, blockedAt: new Date(), attempts: this.failedCounts[ip] });
        return { success: false, blocked: true };
      }
      return { success: false, blocked: false, attemptsLeft: 5 - this.failedCounts[ip] };
    }

    this.failedCounts[ip] = 0;
    return { success: true, blocked: false };
  }

  runScan(url: string, type: 'port' | 'header' | 'vulnerability'): ScanReport {
    const findings: ScanFinding[] = [];

    if (type === 'port') {
      const ports = [
        { port: 80, service: 'HTTP' }, { port: 443, service: 'HTTPS' },
        { port: 22, service: 'SSH' }, { port: 3306, service: 'MySQL' },
        { port: 8080, service: 'HTTP-Alt' }, { port: 21, service: 'FTP' },
      ];
      ports.forEach(p => {
        const open = Math.random() > 0.4;
        findings.push({
          name: `Port ${p.port} (${p.service})`,
          status: open ? (p.port === 22 || p.port === 3306 ? 'warning' : 'safe') : 'safe',
          details: open ? `Open - ${p.service} detected` : 'Closed',
        });
      });
    } else if (type === 'header') {
      const headers = [
        'Content-Security-Policy', 'X-Frame-Options', 'X-Content-Type-Options',
        'Strict-Transport-Security', 'X-XSS-Protection', 'Referrer-Policy',
      ];
      headers.forEach(h => {
        const present = Math.random() > 0.5;
        findings.push({
          name: h,
          status: present ? 'safe' : 'critical',
          details: present ? 'Header present and properly configured' : 'Missing - Recommended to add this header',
        });
      });
    } else {
      const vulns = [
        { name: 'SQL Injection', severity: 'critical' as const },
        { name: 'Cross-Site Scripting (XSS)', severity: 'critical' as const },
        { name: 'CSRF Token Missing', severity: 'warning' as const },
        { name: 'Outdated TLS Version', severity: 'warning' as const },
        { name: 'Directory Listing Enabled', severity: 'warning' as const },
        { name: 'Sensitive Data Exposure', severity: 'critical' as const },
      ];
      vulns.forEach(v => {
        const found = Math.random() > 0.6;
        findings.push({
          name: v.name,
          status: found ? v.severity : 'safe',
          details: found ? `Potential ${v.name} vulnerability detected` : 'Not detected',
        });
      });
    }

    const report: ScanReport = {
      id: `sr-${Date.now()}`,
      url,
      type,
      timestamp: new Date(),
      findings,
    };
    this.scanReports.unshift(report);
    return report;
  }

  getStats() {
    const failedAttempts = this.loginAttempts.filter(a => !a.success).length;
    const successAttempts = this.loginAttempts.filter(a => a.success).length;
    const totalScans = this.scanReports.length;
    const criticalFindings = this.scanReports.reduce(
      (acc, r) => acc + r.findings.filter(f => f.status === 'critical').length, 0
    );
    return { failedAttempts, successAttempts, totalScans, criticalFindings, blockedIPs: this.blockedIPs.length };
  }

  getChartData() {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map(day => ({
      name: day,
      failed: Math.floor(Math.random() * 15) + 2,
      success: Math.floor(Math.random() * 8) + 1,
      scans: Math.floor(Math.random() * 5),
    }));
  }
}

export const cyberStore = new CyberStore();
