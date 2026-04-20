import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { Shield, AlertTriangle, Ban, Search, Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cyberStore } from "@/lib/mockData";
import jsPDF from "jspdf";

const CHART_COLORS = {
  green: "hsl(160, 100%, 45%)",
  blue: "hsl(200, 100%, 50%)",
  red: "hsl(0, 72%, 51%)",
  yellow: "hsl(45, 100%, 55%)",
};

const Dashboard = () => {
  const [stats] = useState(cyberStore.getStats());
  const chartData = useMemo(() => cyberStore.getChartData(), []);

  const pieData = [
    { name: "Failed", value: stats.failedAttempts, color: CHART_COLORS.red },
    { name: "Success", value: stats.successAttempts, color: CHART_COLORS.green },
  ];

  const statCards = [
    { label: "Failed Logins", value: stats.failedAttempts, icon: AlertTriangle, color: "text-cyber-red" },
    { label: "Blocked IPs", value: stats.blockedIPs, icon: Ban, color: "text-cyber-yellow" },
    { label: "Total Scans", value: stats.totalScans, icon: Search, color: "text-cyber-blue" },
    { label: "Critical Findings", value: stats.criticalFindings, icon: Shield, color: "text-primary" },
  ];

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("CyberShield Security Report", 20, 20);
    doc.setFontSize(11);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 20, 30);
    doc.text("", 20, 40);

    doc.setFontSize(14);
    doc.text("Summary Statistics", 20, 45);
    doc.setFontSize(11);
    doc.text(`Failed Login Attempts: ${stats.failedAttempts}`, 20, 55);
    doc.text(`Successful Logins: ${stats.successAttempts}`, 20, 63);
    doc.text(`Blocked IPs: ${stats.blockedIPs}`, 20, 71);
    doc.text(`Total Scans: ${stats.totalScans}`, 20, 79);
    doc.text(`Critical Findings: ${stats.criticalFindings}`, 20, 87);

    doc.setFontSize(14);
    doc.text("Blocked IP Addresses", 20, 102);
    doc.setFontSize(10);
    cyberStore.blockedIPs.forEach((ip, i) => {
      doc.text(`${ip.ip} — Blocked at ${ip.blockedAt.toLocaleString()} (${ip.attempts} attempts)`, 20, 112 + i * 8);
    });

    let y = 120 + cyberStore.blockedIPs.length * 8;
    doc.setFontSize(14);
    doc.text("Recent Login Attempts", 20, y);
    y += 10;
    doc.setFontSize(9);
    cyberStore.loginAttempts.slice(0, 15).forEach((a) => {
      doc.text(
        `[${a.timestamp.toLocaleString()}] ${a.ip} — ${a.username} — ${a.success ? "SUCCESS" : "FAILED"}`,
        20, y
      );
      y += 7;
    });

    doc.save("cybershield-report.pdf");
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
            <div>
              <h1 className="font-heading text-3xl font-bold">
                <span className="text-primary text-glow-green">Security</span> Dashboard
              </h1>
              <p className="text-muted-foreground">Real-time threat monitoring and analytics</p>
            </div>
            <Button onClick={exportPDF} variant="outline" className="gap-2 cyber-border">
              <Download className="h-4 w-4" />
              Export PDF
            </Button>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {statCards.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="rounded-xl bg-card cyber-border p-4"
              >
                <s.icon className={`h-5 w-5 ${s.color} mb-2`} />
                <p className="text-2xl font-heading font-bold">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            <div className="rounded-xl bg-card cyber-border p-6">
              <h3 className="font-heading font-semibold mb-4">Login Attempts (Weekly)</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 14%, 18%)" />
                  <XAxis dataKey="name" stroke="hsl(215, 12%, 55%)" fontSize={12} />
                  <YAxis stroke="hsl(215, 12%, 55%)" fontSize={12} />
                  <Tooltip contentStyle={{ background: "hsl(220, 18%, 10%)", border: "1px solid hsl(220, 14%, 18%)", borderRadius: 8 }} />
                  <Bar dataKey="failed" fill={CHART_COLORS.red} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="success" fill={CHART_COLORS.green} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="rounded-xl bg-card cyber-border p-6">
              <h3 className="font-heading font-semibold mb-4">Login Success vs Failure</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value">
                    {pieData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "hsl(220, 18%, 10%)", border: "1px solid hsl(220, 14%, 18%)", borderRadius: 8 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-6 mt-2">
                {pieData.map(d => (
                  <div key={d.name} className="flex items-center gap-2 text-sm">
                    <span className="h-3 w-3 rounded-full" style={{ background: d.color }} />
                    {d.name}: {d.value}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Scan trend */}
          <div className="rounded-xl bg-card cyber-border p-6 mb-8">
            <h3 className="font-heading font-semibold mb-4">Scan Activity Trend</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 14%, 18%)" />
                <XAxis dataKey="name" stroke="hsl(215, 12%, 55%)" fontSize={12} />
                <YAxis stroke="hsl(215, 12%, 55%)" fontSize={12} />
                <Tooltip contentStyle={{ background: "hsl(220, 18%, 10%)", border: "1px solid hsl(220, 14%, 18%)", borderRadius: 8 }} />
                <Line type="monotone" dataKey="scans" stroke={CHART_COLORS.blue} strokeWidth={2} dot={{ fill: CHART_COLORS.blue }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Logs */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="rounded-xl bg-card cyber-border overflow-hidden">
              <div className="p-4 border-b border-border flex items-center gap-2">
                <FileText className="h-4 w-4 text-primary" />
                <h3 className="font-heading font-semibold">Recent Login Attempts</h3>
              </div>
              <div className="max-h-72 overflow-y-auto">
                {cyberStore.loginAttempts.slice(0, 15).map(a => (
                  <div key={a.id} className="px-4 py-2 border-b border-border/50 text-xs font-mono flex items-center justify-between hover:bg-secondary/30 transition-colors">
                    <span className="text-muted-foreground">{a.timestamp.toLocaleTimeString()}</span>
                    <span>{a.ip}</span>
                    <span>{a.username}</span>
                    <span className={a.success ? "text-primary" : "text-destructive"}>
                      {a.success ? "OK" : "FAIL"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-card cyber-border overflow-hidden">
              <div className="p-4 border-b border-border flex items-center gap-2">
                <Ban className="h-4 w-4 text-cyber-yellow" />
                <h3 className="font-heading font-semibold">Blocked IPs</h3>
              </div>
              <div className="max-h-72 overflow-y-auto">
                {cyberStore.blockedIPs.length === 0 ? (
                  <p className="p-4 text-sm text-muted-foreground">No blocked IPs.</p>
                ) : (
                  cyberStore.blockedIPs.map(b => (
                    <div key={b.ip} className="px-4 py-3 border-b border-border/50 hover:bg-secondary/30 transition-colors">
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-sm">{b.ip}</span>
                        <span className="text-xs text-destructive font-mono">{b.attempts} attempts</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Blocked at {b.blockedAt.toLocaleString()}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
