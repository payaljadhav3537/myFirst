import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { 
  Inbox, 
  Hourglass, 
  CheckCircle2, 
  Smile, 
  Calendar, 
  TrendingUp, 
  MessageSquare, 
  Check, 
  UserCheck, 
  ArrowUpRight,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { Ticket, Activity } from "../types";

interface DashboardViewProps {
  tickets: Ticket[];
  activities: Activity[];
  onViewTicket: (ticketId: string) => void;
  setActiveTab: (tab: string) => void;
}

const slides = [
  {
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1600",
    title: "Support Overview",
    description: "Empowering your enterprise with real-time ticket queue visibility and analytics."
  },
  {
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600",
    title: "Team Collaboration",
    description: "Streamline communication workflows and resolve critical user inquiries together."
  },
  {
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1600",
    title: "AI-Assisted Resolutions",
    description: "Utilize official Gemini SDK smart drafts to formulate fast, empathetic answers."
  },
  {
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600",
    title: "Operational Efficiency",
    description: "Monitor SLA compliance, average resolution times, and team performance metrics."
  }
];

export default function DashboardView({ tickets, activities, onViewTicket, setActiveTab }: DashboardViewProps) {
  // Compute dynamic stats
  const openCount = tickets.filter(t => t.status === "open").length;
  const inProgressCount = tickets.filter(t => t.status === "in-progress").length;
  const pendingCount = tickets.filter(t => t.status === "pending").length;
  const resolvedCount = tickets.filter(t => t.status === "resolved").length;

  const totalOpenAndInProgress = openCount + inProgressCount;

  // Slideshow States
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isPaused) {
      autoPlayRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 5000);
    }
    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isPaused]);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleDotClick = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide(index);
  };

  // Let's create realistic trends data
  const trendData = [
    { name: "Mon", Received: 65, Resolved: 45 },
    { name: "Tue", Received: 59, Resolved: 62 },
    { name: "Wed", Received: 80, Resolved: 70 },
    { name: "Thu", Received: 81, Resolved: 85 },
    { name: "Fri", Received: 56, Resolved: 60 },
    { name: "Sat", Received: 35, Resolved: 40 },
    { name: "Sun", Received: 40, Resolved: 45 }
  ];

  // Category chart data
  const categoryData = [
    { name: "Software", value: 45, color: "#0051d5" },
    { name: "Hardware", value: 30, color: "#316bf3" },
    { name: "Access", value: 15, color: "#b4c5ff" },
    { name: "Other", value: 10, color: "#e4e2e4" }
  ];

  const getIconForActivity = (type: string) => {
    switch (type) {
      case "comment":
        return <MessageSquare className="w-4 h-4 text-[#0051d5]" />;
      case "resolve":
        return <Check className="w-4 h-4 text-green-600" />;
      case "assignment":
        return <UserCheck className="w-4 h-4 text-amber-600" />;
      default:
        return <ArrowUpRight className="w-4 h-4 text-gray-500" />;
    }
  };

  const getBgForActivity = (type: string) => {
    switch (type) {
      case "comment":
        return "bg-blue-50";
      case "resolve":
        return "bg-green-50";
      case "assignment":
        return "bg-amber-50";
      default:
        return "bg-gray-50";
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-white animate-fade-in-up">
      {/* Hero Banner Section with Slideshow Animation */}
      <div 
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative w-full h-56 rounded-2xl overflow-hidden mb-8 shadow-sm bg-neutral-950 group"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <img 
              alt={slides[currentSlide].title} 
              className="absolute inset-0 w-full h-full object-cover brightness-[0.55]" 
              src={slides[currentSlide].image}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-end p-8">
              <div className="flex justify-between items-end w-full">
                <motion.div 
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.4 }}
                  className="text-white max-w-xl"
                >
                  <h2 className="text-3xl font-bold tracking-tight mb-2 select-none">
                    {slides[currentSlide].title}
                  </h2>
                  <p className="text-sm text-gray-200 select-none opacity-90 leading-relaxed">
                    {slides[currentSlide].description}
                  </p>
                </motion.div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg text-xs font-semibold text-white hover:bg-white/20 transition-all flex items-center gap-2 select-none cursor-pointer">
                    <Calendar className="w-4 h-4" />
                    Last 7 Days
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/30 hover:bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm cursor-pointer z-10"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/30 hover:bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm cursor-pointer z-10"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dots Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10 bg-black/20 px-3 py-1.5 rounded-full backdrop-blur-sm">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={(e) => handleDotClick(idx, e)}
              className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentSlide ? "bg-white w-4" : "bg-white/50 hover:bg-white/80"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 select-none">
        {/* Open Tickets */}
        <div 
          onClick={() => setActiveTab("tickets")}
          className="bg-[#F6F3F5] hover:bg-[#eae7e9] border border-[#C6C6CD]/40 p-6 rounded-2xl transition-all shadow-sm flex flex-col justify-between cursor-pointer group hover:-translate-y-0.5"
        >
          <div className="flex justify-between items-start">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#45464D]">Open Tickets</p>
            <Inbox className="w-5 h-5 text-[#0051d5] group-hover:scale-110 transition-transform" />
          </div>
          <div className="mt-4 flex items-end gap-3">
            <span className="text-4xl font-bold text-[#1B1B1D]">{120 + totalOpenAndInProgress}</span>
            <span className="text-xs font-semibold text-red-600 flex items-center mb-1 gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> +12%
            </span>
          </div>
        </div>

        {/* Pending Response */}
        <div 
          onClick={() => setActiveTab("tickets")}
          className="bg-[#F6F3F5] hover:bg-[#eae7e9] border border-[#C6C6CD]/40 p-6 rounded-2xl transition-all shadow-sm flex flex-col justify-between cursor-pointer group hover:-translate-y-0.5"
        >
          <div className="flex justify-between items-start">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#45464D]">Pending Response</p>
            <Hourglass className="w-5 h-5 text-amber-500 group-hover:scale-110 transition-transform" />
          </div>
          <div className="mt-4 flex items-end gap-3">
            <span className="text-4xl font-bold text-[#1B1B1D]">{42 + pendingCount}</span>
            <span className="text-xs text-[#45464D] mb-1">vs 42 yesterday</span>
          </div>
        </div>

        {/* Resolved Today */}
        <div 
          onClick={() => setActiveTab("tickets")}
          className="bg-[#F6F3F5] hover:bg-[#eae7e9] border border-[#C6C6CD]/40 p-6 rounded-2xl transition-all shadow-sm flex flex-col justify-between cursor-pointer group hover:-translate-y-0.5"
        >
          <div className="flex justify-between items-start">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#45464D]">Resolved Today</p>
            <CheckCircle2 className="w-5 h-5 text-green-600 group-hover:scale-110 transition-transform" />
          </div>
          <div className="mt-4 flex items-end gap-3">
            <span className="text-4xl font-bold text-[#1B1B1D]">{85 + resolvedCount}</span>
            <span className="text-xs font-semibold text-green-600 flex items-center mb-1 gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> +8%
            </span>
          </div>
        </div>

        {/* Customer Satisfaction */}
        <div className="bg-[#F6F3F5] border border-[#C6C6CD]/40 p-6 rounded-2xl shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#45464D]">Customer Sat.</p>
            <Smile className="w-5 h-5 text-indigo-500" />
          </div>
          <div className="mt-4 flex items-end gap-3">
            <span className="text-4xl font-bold text-[#1B1B1D]">94%</span>
            <span className="text-xs text-[#45464D] mb-1 font-medium">Stable</span>
          </div>
        </div>
      </div>

      {/* Main Content Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Charts Section */}
        <div className="lg:col-span-2 space-y-8">
          {/* Trend Chart */}
          <div className="bg-[#F6F3F5]/40 border border-[#C6C6CD]/30 p-6 rounded-2xl shadow-sm">
            <h3 className="text-base font-semibold text-[#1B1B1D] mb-4 select-none">Ticket Volume Trends</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e4e2e4" vertical={false} />
                  <XAxis dataKey="name" stroke="#818486" fontSize={11} tickLine={false} />
                  <YAxis stroke="#818486" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                  <Legend iconType="circle" iconSize={6} wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                  <Line 
                    type="monotone" 
                    dataKey="Received" 
                    stroke="#0051d5" 
                    strokeWidth={2} 
                    dot={false}
                    activeDot={{ r: 6 }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="Resolved" 
                    stroke="#22c55e" 
                    strokeWidth={2} 
                    strokeDasharray="5 5" 
                    dot={false}
                    activeDot={{ r: 6 }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Category Chart */}
          <div className="bg-[#F6F3F5]/40 border border-[#C6C6CD]/30 p-6 rounded-2xl shadow-sm">
            <h3 className="text-base font-semibold text-[#1B1B1D] mb-4 select-none">Tickets by Category</h3>
            <div className="h-48 w-full flex items-center justify-center">
              <div className="w-1/2 h-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={75}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="w-1/2 flex flex-col gap-2 select-none">
                {categoryData.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <span 
                      className="w-3 h-3 rounded-full flex-shrink-0" 
                      style={{ backgroundColor: item.color }} 
                    />
                    <span className="text-xs font-medium text-[#1B1B1D]">{item.name}</span>
                    <span className="text-xs text-[#45464D] ml-auto font-mono">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity Sidebar */}
        <div className="lg:col-span-1 bg-[#F6F3F5]/40 border border-[#C6C6CD]/30 p-6 rounded-2xl shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-6 select-none">
            <h3 className="text-base font-semibold text-[#1B1B1D]">Recent Activity</h3>
            <button 
              onClick={() => setActiveTab("tickets")}
              className="text-xs font-semibold text-[#0051d5] hover:underline cursor-pointer"
            >
              View All
            </button>
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto custom-scrollbar pr-1 max-h-[460px]">
            {activities.map((activity) => (
              <div key={activity.id} className="flex gap-3 text-sm animate-fade-in-up">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${getBgForActivity(activity.type)}`}>
                  {getIconForActivity(activity.type)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-[#1B1B1D] leading-relaxed">
                    <span className="font-semibold">{activity.user}</span>{" "}
                    {activity.action}{" "}
                    <span 
                      onClick={() => {
                        const numericId = activity.ticketId.replace("#", "");
                        onViewTicket(numericId);
                      }}
                      className="text-[#0051d5] font-semibold hover:underline cursor-pointer"
                    >
                      {activity.ticketId}
                    </span>
                  </p>
                  {activity.details && (
                    <p className="text-xs text-[#45464D] italic mt-0.5 truncate bg-white/50 px-2 py-1 rounded border border-[#C6C6CD]/20">
                      {activity.details}
                    </p>
                  )}
                  <p className="text-[10px] text-[#818486] mt-1">{activity.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
