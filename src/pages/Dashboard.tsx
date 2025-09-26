import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { 
  MousePointerClick, 
  MessageCircle, 
  UserMinus, 
  Brain, 
  ThumbsDown, 
  Clock,
  LogOut,
  TrendingUp,
  AlertTriangle,
  ShoppingCart
} from "lucide-react";

// Mock data
const interactionData = [
  { month: "Jan", clicks: 2400, interactions: 1800, abandono: 240 },
  { month: "Fev", clicks: 1398, interactions: 1200, abandono: 180 },
  { month: "Mar", clicks: 9800, interactions: 7200, abandono: 980 },
  { month: "Abr", clicks: 3908, interactions: 2800, abandono: 390 },
  { month: "Mai", clicks: 4800, interactions: 3600, abandono: 480 },
  { month: "Jun", clicks: 3800, interactions: 2900, abandono: 380 },
];

const responseTimeData = [
  { hour: "00:00", tempo: 1.2 },
  { hour: "04:00", tempo: 0.8 },
  { hour: "08:00", tempo: 2.1 },
  { hour: "12:00", tempo: 3.2 },
  { hour: "16:00", tempo: 2.8 },
  { hour: "20:00", tempo: 1.9 },
];

const satisfactionData = [
  { name: "Satisfeitos", value: 75, color: "#10b981" },
  { name: "Neutros", value: 15, color: "#f59e0b" },
  { name: "Insatisfeitos", value: 10, color: "#ef4444" },
];

const blocklistCourses = [
  { name: "Python Básico", count: 156 },
  { name: "JavaScript Avançado", count: 134 },
  { name: "React Fundamentals", count: 98 },
];

const topCourses = [
  { name: "Machine Learning", count: 289 },
  { name: "Data Science", count: 245 },
  { name: "DevOps", count: 198 },
];

export default function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    if (!isAuthenticated) {
      navigate("/");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-dashboard-bg">
      {/* Header */}
      <header className="border-b bg-card shadow-sm">
        <div className="flex h-16 items-center justify-between px-6">
          <h1 className="text-2xl font-bold">Dashboard Analytics</h1>
          <Button variant="outline" onClick={handleLogout} className="gap-2">
            <LogOut className="h-4 w-4" />
            Sair
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 space-y-6">
        {/* Metrics Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            title="Total de Cliques"
            value="24,563"
            trendValue="+12%"
            trend="up"
            variant="dark"
            icon={<MousePointerClick className="h-6 w-6 text-dashboard-metric" />}
          />
          <MetricCard
            title="Interações"
            value="18,432"
            trendValue="+8%"
            trend="up"
            variant="dark"
            icon={<MessageCircle className="h-6 w-6 text-dashboard-metric" />}
          />
          <MetricCard
            title="Taxa de Abandono"
            value="12.5%"
            trendValue="-3%"
            trend="down"
            variant="dark"
            icon={<UserMinus className="h-6 w-6 text-dashboard-danger" />}
          />
          <MetricCard
            title="Tempo de Resposta"
            value="1.8s"
            trendValue="+0.2s"
            trend="up"
            variant="dark"
            icon={<Clock className="h-6 w-6 text-dashboard-warning" />}
          />
        </div>

        {/* Secondary Metrics */}
        <div className="grid gap-6 md:grid-cols-3">
          <MetricCard
            title="Alucinações Detectadas"
            value="47"
            trendValue="-15%"
            trend="down"
            variant="primary"
            icon={<Brain className="h-6 w-6 text-primary-foreground" />}
          />
          <MetricCard
            title="Insatisfação"
            value="8.3%"
            trendValue="-2%"
            trend="down"
            variant="dark"
            icon={<ThumbsDown className="h-6 w-6 text-dashboard-danger" />}
          />
          <MetricCard
            title="Performance Score"
            value="94.2"
            trendValue="+3.1"
            trend="up"
            variant="dark"
            icon={<TrendingUp className="h-6 w-6 text-dashboard-success" />}
          />
        </div>

        {/* Charts Section */}
        <div className="grid gap-6 lg:grid-cols-2">
          <ChartCard title="Interações vs Cliques vs Abandono">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={interactionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="clicks" stroke="#22d3ee" strokeWidth={2} />
                <Line type="monotone" dataKey="interactions" stroke="#10b981" strokeWidth={2} />
                <Line type="monotone" dataKey="abandono" stroke="#ef4444" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Tempo de Resposta (24h)">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={responseTimeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="tempo" fill="#22d3ee" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Rankings and Satisfaction */}
        <div className="grid gap-6 lg:grid-cols-3">
          <ChartCard title="Top 3 Cursos - Blocklist" className="lg:col-span-1">
            <div className="space-y-4">
              {blocklistCourses.map((course, index) => (
                <div key={course.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-dashboard-danger/10">
                      <AlertTriangle className="h-4 w-4 text-dashboard-danger" />
                    </div>
                    <div>
                      <p className="font-medium">{course.name}</p>
                      <p className="text-sm text-muted-foreground">#{index + 1}</p>
                    </div>
                  </div>
                  <span className="font-bold text-dashboard-danger">{course.count}</span>
                </div>
              ))}
            </div>
          </ChartCard>

          <ChartCard title="Top 3 Cursos - Mais Procurados" className="lg:col-span-1">
            <div className="space-y-4">
              {topCourses.map((course, index) => (
                <div key={course.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-dashboard-success/10">
                      <ShoppingCart className="h-4 w-4 text-dashboard-success" />
                    </div>
                    <div>
                      <p className="font-medium">{course.name}</p>
                      <p className="text-sm text-muted-foreground">#{index + 1}</p>
                    </div>
                  </div>
                  <span className="font-bold text-dashboard-success">{course.count}</span>
                </div>
              ))}
            </div>
          </ChartCard>

          <ChartCard title="Satisfação Geral" className="lg:col-span-1">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={satisfactionData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                >
                  {satisfactionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {satisfactionData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded" style={{ backgroundColor: item.color }} />
                    <span className="text-sm">{item.name}</span>
                  </div>
                  <span className="font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </ChartCard>
        </div>
      </main>
    </div>
  );
}