// src/components/DashboardOverview.jsx
import React, { useState, useEffect } from "react";

import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  CircularProgress,
  Chip,
  Avatar,
  IconButton,
  Tooltip,
  Fade,
  Zoom,
} from "@mui/material";
import {
  RestaurantMenu as MenuIcon,
  TableRestaurant as TableIcon,
  Receipt as OrderIcon,
  Assessment as ReportIcon,
  TrendingUp as TrendingIcon,
  CheckCircle as CompletedIcon,
  Schedule as PendingIcon,
  Restaurant as PreparingIcon,
  Error as ErrorIcon,
  Refresh,
  People,
  AttachMoney,
  LocalOffer,
} from "@mui/icons-material";
import {
  FaUsers,
  FaRupeeSign,
  FaShoppingCart,
  FaUtensils,
  FaChartLine,
  FaChartBar,
  FaChartPie,
} from "react-icons/fa";
import { IoCellularSharp } from "react-icons/io5";
import { dashboardAPI } from "../services/api";
import toast from "react-hot-toast";

// Import Chart.js components
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip as ChartTooltip,
  Legend,
} from "chart.js";
import { Bar, Line, Doughnut } from "react-chartjs-2";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  ChartTooltip,
  Legend
);

const DashboardOverview = () => {
  const [stats, setStats] = useState(null);
  const [todayStats, setTodayStats] = useState(null);
  const [recentActivities, setRecentActivities] = useState([]);
  const [popularItems, setPopularItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [chartData, setChartData] = useState({
    sales: null,
    orderStatus: null,
    categoryWise: null,
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // const fetchDashboardData = async () => {
  //   try {
  //     setLoading(true);

  //     // Fetch both APIs simultaneously
  //     const [mainStatsResponse, todayStatsResponse] = await Promise.all([
  //       dashboardAPI.getStats(),
  //       dashboardAPI.getTodayStats(),
  //     ]);

  //     if (mainStatsResponse.data.success && todayStatsResponse.data.success) {
  //       setStats(mainStatsResponse.data.stats);
  //       setTodayStats(todayStatsResponse.data.stats);
  //       setRecentActivities(mainStatsResponse.data.recentActivities);
  //       setPopularItems(todayStatsResponse.data.popularItems || []);

  //       // Generate chart data from API responses
  //       generateChartData(
  //         todayStatsResponse.data.stats,
  //         todayStatsResponse.data.popularItems
  //       );
  //     } else {
  //       toast.error("Failed to load dashboard data");
  //     }
  //   } catch (error) {
  //     console.error("Fetch dashboard error:", error);
  //     toast.error("Failed to load dashboard data");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Fetch both APIs simultaneously
      const [mainStatsResponse, todayStatsResponse] = await Promise.all([
        dashboardAPI.getStats(),
        dashboardAPI.getTodayStats(),
      ]);

      if (mainStatsResponse.data.success && todayStatsResponse.data.success) {
        setStats(mainStatsResponse.data.stats);
        setTodayStats(todayStatsResponse.data.stats);
        setRecentActivities(mainStatsResponse.data.recentActivities);
        setPopularItems(todayStatsResponse.data.popularItems || []);

        // ✅ Pass todaysOrders to generateChartData
        generateChartData(
          todayStatsResponse.data.stats,
          todayStatsResponse.data.popularItems,
          todayStatsResponse.data.todaysOrders || [] // Add this line
        );
      } else {
        toast.error("Failed to load dashboard data");
      }
    } catch (error) {
      console.error("Fetch dashboard error:", error);
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };
  const generateChartData = (
    todayStatsData,
    popularItemsData,
    todaysOrders = []
  ) => {
    // ✅ Calculate hourly revenue from actual orders data
    const hourlyRevenue = calculateHourlyRevenue(todaysOrders);

    // Sales Chart Data - Using actual hourly revenue from orders
    const salesChartData = {
      labels: [
        "12AM",
        "3AM",
        "6AM",
        "9AM",
        "12PM",
        "3PM",
        "6PM",
        "9PM",
        "12AM",
      ],
      datasets: [
        {
          label: "Hourly Revenue",
          data: hourlyRevenue,
          backgroundColor: "rgba(102, 126, 234, 0.8)",
          borderColor: "rgba(102, 126, 234, 1)",
          borderWidth: 2,
          borderRadius: 8,
          tension: 0.4,
          fill: true,
          backgroundColor: "rgba(102, 126, 234, 0.1)",
        },
      ],
    };

    // Order Status Data - Using actual order status from today's stats
    const orderStatusData = {
      labels: ["Completed", "Preparing", "Pending"],
      datasets: [
        {
          data: [
            todayStatsData.completedOrders || 0,
            todayStatsData.preparingOrders || 0,
            todayStatsData.pendingOrders || 0,
          ],
          backgroundColor: [
            "rgba(76, 175, 80, 0.8)",
            "rgba(255, 152, 0, 0.8)",
            "rgba(244, 67, 54, 0.8)",
          ],
          borderColor: [
            "rgba(76, 175, 80, 1)",
            "rgba(255, 152, 0, 1)",
            "rgba(244, 67, 54, 1)",
          ],
          borderWidth: 2,
        },
      ],
    };

    // Category-wise data from popular items
    const categoryWiseData = {
      labels: popularItemsData.map((item) => item.name).slice(0, 5),
      datasets: [
        {
          label: "Items Sold",
          label: "Hourly Revenue",
          data: popularItemsData.map((item) => item.totalQuantity).slice(0, 5),
          backgroundColor: [
            "rgba(102, 126, 234, 0.8)",
            "rgba(76, 175, 80, 0.8)",
            "rgba(255, 152, 0, 0.8)",
            "rgba(156, 39, 176, 0.8)",
            "rgba(33, 150, 243, 0.8)",
          ],
          borderWidth: 2,
        },
      ],
    };

    setChartData({
      sales: salesChartData,
      orderStatus: orderStatusData,
      categoryWise: categoryWiseData,
    });
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            let label = context.dataset.label || "";
            if (label) {
              label += ": ";
            }
            if (context.parsed.y !== null) {
              label += new Intl.NumberFormat("en-PK", {
                style: "currency",
                currency: "PKR",
              })
                .format(context.parsed.y)
                .replace("₨", "₨ ");
            }
            return label;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: "rgba(0, 0, 0, 0.1)",
        },
        ticks: {
          callback: function (value) {
            return "₨ " + value.toLocaleString("en-PK");
          },
        },
      },
      x: {
        grid: {
          color: "rgba(0, 0, 0, 0.1)",
        },
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };
  const calculateHourlyRevenue = (orders) => {
    // Initialize hourly buckets (9 hours: 12AM, 3AM, 6AM, 9AM, 12PM, 3PM, 6PM, 9PM, 12AM)
    const hourlyRevenue = Array(9).fill(0);

    orders.forEach((order) => {
      const orderTime = new Date(order.createdAt);
      const hour = orderTime.getHours();
      const amount = parseFloat(order.totalAmount) || 0;

      // Map hours to our time slots
      let timeSlot;
      if (hour >= 0 && hour < 3) timeSlot = 0; // 12AM - 3AM
      else if (hour >= 3 && hour < 6) timeSlot = 1; // 3AM - 6AM
      else if (hour >= 6 && hour < 9) timeSlot = 2; // 6AM - 9AM
      else if (hour >= 9 && hour < 12) timeSlot = 3; // 9AM - 12PM
      else if (hour >= 12 && hour < 15) timeSlot = 4; // 12PM - 3PM
      else if (hour >= 15 && hour < 18) timeSlot = 5; // 3PM - 6PM
      else if (hour >= 18 && hour < 21) timeSlot = 6; // 6PM - 9PM
      else timeSlot = 7; // 9PM - 12AM

      hourlyRevenue[timeSlot] += amount;
    });

    return hourlyRevenue;
  };
  const getActivityIcon = (type, action) => {
    switch (type) {
      case "order":
        if (action.includes("completed"))
          return <CompletedIcon color="success" />;
        if (action.includes("preparation"))
          return <PreparingIcon color="warning" />;
        return <PendingIcon color="info" />;
      case "menu":
        return <MenuIcon color="primary" />;
      case "table":
        if (action.includes("occupied")) return <TableIcon color="error" />;
        return <TableIcon color="success" />;
      default:
        return <OrderIcon color="action" />;
    }
  };

  const getActivityColor = (type, action) => {
    switch (type) {
      case "order":
        if (action.includes("completed")) return "success";
        if (action.includes("preparation")) return "warning";
        return "info";
      case "menu":
        return "primary";
      case "table":
        if (action.includes("occupied")) return "error";
        return "success";
      default:
        return "default";
    }
  };

  if (loading) {
    return (
      <Fade in={loading} timeout={500}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "rgba(255,255,255,0.6)",
            width: "100%",
            height: "100%",
            backdropFilter: "blur(3px)",
          }}
        >
          <CircularProgress
            size={60}
            thickness={4}
            sx={{
              color: "transparent",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              borderRadius: "50%",
              p: 1,
            }}
          />
          <Typography
            variant="body1"
            sx={{ mt: 2, color: "#444", fontWeight: 500 }}
          >
            Loading data...
          </Typography>
        </Box>
      </Fade>
    );
  }

  const quickStats = stats
    ? [
        {
          label: "Total Menu Items",
          value: stats.totalMenuItems.toString(),
          icon: <FaUtensils size={24} />,
          gradient: "linear-gradient(135deg, #43cea2 0%, #185a9d 100%)",
        },
        {
          label: "Available Tables",
          value: stats.availableTables.toString(),
          icon: <TableIcon sx={{ fontSize: 24 }} />,
          gradient: "linear-gradient(135deg, #56ab2f 0%, #a8e063 100%)",
        },
        {
          label: "Today's Orders",
          value:
            todayStats?.totalOrders?.toString() ||
            stats.todaysOrders.toString(),
          icon: <FaShoppingCart size={24} />,
          gradient: "linear-gradient(135deg, #f7971e 0%, #ffd200 100%)",
        },
        {
          label: "Revenue Today",
          value: `Rs ${
            (todayStats?.totalRevenue || stats.todaysRevenue)?.toLocaleString(
              "en-IN"
            ) || "0"
          }`,
          icon: <IoCellularSharp size={24} />,
          gradient: "linear-gradient(135deg, #8E2DE2 0%, #4A00E0 100%)",
        },
      ]
    : [];

  const additionalStats = todayStats
    ? [
        {
          label: "Completed Orders",
          value: todayStats.completedOrders?.toString() || "0",
          icon: <CompletedIcon sx={{ fontSize: 24 }} />,
          gradient: "linear-gradient(135deg, #00b09b 0%, #96c93d 100%)",
        },
        {
          label: "Pending Orders",
          value: todayStats.pendingOrders?.toString() || "0",
          icon: <PendingIcon sx={{ fontSize: 24 }} />,
          gradient: "linear-gradient(135deg, #f7971e 0%, #ffd200 100%)",
        },
        {
          label: "Avg Order Value",
          value: `Rs ${todayStats.averageOrderValue?.toFixed(2) || "0"}`,
          icon: <AttachMoney sx={{ fontSize: 24 }} />,
          gradient: "linear-gradient(135deg, #36d1dc 0%, #5b86e5 100%)",
        },
        {
          label: "Preparing Orders",
          value: todayStats.preparingOrders?.toString() || "0",
          icon: <PreparingIcon sx={{ fontSize: 24 }} />,
          gradient: "linear-gradient(135deg, #9C27B0 0%, #E040FB 100%)",
        },
      ]
    : [];

  return (
    <Box sx={{ p: 2 }}>
      {/* Header Section */}
      <Fade in timeout={800}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 4,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <FaChartBar size={32} style={{ color: "#667eea" }} />
            <Box>
              <Typography variant="h4" sx={{ fontWeight: "bold", mb: 0.5 }}>
                Dashboard Overview
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Real-time analytics and insights
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Chip
              label="Live Data"
              color="primary"
              variant="filled"
              sx={{ fontWeight: "bold" }}
            />
            <Tooltip title="Refresh Data">
              <IconButton
                onClick={fetchDashboardData}
                sx={{
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "white",
                  "&:hover": {
                    background:
                      "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                  },
                }}
              >
                <Refresh />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </Fade>

      {/* Quick Stats Cards */}
      <Zoom in timeout={600}>
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {quickStats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  height: "160px",
                  background: stat.gradient,
                  color: "white",
                  borderRadius: 3,
                  display: "flex",
                  alignItems: "center",
                  transition: "all 0.3s ease",
                  boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 12px 35px rgba(0,0,0,0.15)",
                  },
                }}
              >
                <CardContent sx={{ width: "100%", p: 3 }}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Box>
                      <Typography
                        variant="h4"
                        fontWeight="bold"
                        sx={{ mb: 1, lineHeight: 1.2 }}
                      >
                        {stat.value}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ opacity: 0.9, fontSize: "0.9rem" }}
                      >
                        {stat.label}
                      </Typography>
                    </Box>
                    <Avatar
                      sx={{
                        backgroundColor: "rgba(255,255,255,0.2)",
                        width: 58,
                        height: 58,
                      }}
                    >
                      {stat.icon}
                    </Avatar>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Zoom>

      {/* Additional Stats from Today-Stats API */}
      {additionalStats.length > 0 && (
        <Zoom in timeout={800}>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {additionalStats.map((stat, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    height: "160px",
                    background: stat.gradient,
                    color: "white",
                    borderRadius: 3,
                    display: "flex",
                    alignItems: "center",
                    transition: "all 0.3s ease",
                    boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      boxShadow: "0 12px 35px rgba(0,0,0,0.15)",
                    },
                  }}
                >
                  <CardContent sx={{ width: "100%", p: 3 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <Box>
                        <Typography
                          variant="h5"
                          fontWeight="bold"
                          sx={{ mb: 0.5, lineHeight: 1.2 }}
                        >
                          {stat.value}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ opacity: 0.9, fontSize: "0.85rem" }}
                        >
                          {stat.label}
                        </Typography>
                      </Box>
                      <Avatar
                        sx={{
                          backgroundColor: "rgba(255,255,255,0.2)",
                          width: 50,
                          height: 50,
                        }}
                      >
                        {stat.icon}
                      </Avatar>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Zoom>
      )}

      <Grid container spacing={3}>
        {/* Charts Section */}
        <Grid item xs={12} lg={8}>
          <Grid container spacing={3}>
            {/* Sales Chart */}
            <Grid item xs={12}>
              <Paper
                sx={{
                  p: 3,
                  borderRadius: 3,
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                  <FaChartLine
                    size={24}
                    style={{ color: "#667eea", marginRight: 12 }}
                  />
                  <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                    Today's Revenue Trend
                  </Typography>
                </Box>
                <Box sx={{ height: 300 }}>
                  {chartData.sales ? (
                    <Line data={chartData.sales} options={chartOptions} />
                  ) : (
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        height: "100%",
                      }}
                    >
                      <CircularProgress />
                    </Box>
                  )}
                </Box>
              </Paper>
            </Grid>

            {/* Additional Charts */}
            <Grid item xs={12} md={6}>
              <Paper
                sx={{
                  p: 3,
                  borderRadius: 3,
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                  height: "100%",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                  <FaChartPie
                    size={20}
                    style={{ color: "#667eea", marginRight: 12 }}
                  />
                  <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                    Todat Order Status
                  </Typography>
                </Box>
                <Box sx={{ height: 250 }}>
                  {chartData.orderStatus ? (
                    <Doughnut
                      data={chartData.orderStatus}
                      options={doughnutOptions}
                    />
                  ) : (
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        height: "100%",
                      }}
                    >
                      <CircularProgress />
                    </Box>
                  )}
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12} md={6}>
              <Paper
                sx={{
                  p: 3,
                  borderRadius: 3,
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                  height: "100%",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                  <FaChartBar
                    size={20}
                    style={{ color: "#667eea", marginRight: 12 }}
                  />
                  <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                    Today Popular Items
                  </Typography>
                </Box>
                <Box sx={{ height: 250 }}>
                  {chartData.categoryWise ? (
                    <Bar data={chartData.categoryWise} options={chartOptions} />
                  ) : (
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        height: "100%",
                      }}
                    >
                      <CircularProgress />
                    </Box>
                  )}
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Grid>

        {/* Recent Activities */}
        <Grid item xs={12} lg={4}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              height: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <FaUsers
                  size={20}
                  style={{ color: "#667eea", marginRight: 12 }}
                />
                <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                  Recent Activities
                </Typography>
              </Box>
              <Chip
                label={`${recentActivities.length} activities`}
                size="small"
                color="primary"
                variant="filled"
                sx={{ fontWeight: "bold" }}
              />
            </Box>

            {recentActivities.length > 0 ? (
              <Box sx={{ flex: 1, overflow: "hidden" }}>
                <List
                  sx={{
                    maxHeight: 600,
                    overflow: "auto",
                    "&::-webkit-scrollbar": {
                      width: "4px",
                    },
                    "&::-webkit-scrollbar-track": {
                      background: "rgba(0,0,0,0.05)",
                      borderRadius: "5px",
                    },
                    "&::-webkit-scrollbar-thumb": {
                      background: "rgba(102, 126, 234, 0.3)",
                      borderRadius: "10px",
                    },
                    "&::-webkit-scrollbar-thumb:hover": {
                      background: "rgba(102, 126, 234, 0.5)",
                    },
                  }}
                >
                  {recentActivities.slice(0, 10).map((activity, index) => (
                    <React.Fragment key={index}>
                      <ListItem
                        sx={{
                          px: 0,
                          py: 1.5,
                          transition: "all 0.2s ease",
                          "&:hover": {
                            backgroundColor: "rgba(102, 126, 234, 0.04)",
                            borderRadius: 2,
                          },
                        }}
                      >
                        <ListItemIcon sx={{ minWidth: 40 }}>
                          {getActivityIcon(activity.type, activity.action)}
                        </ListItemIcon>
                        <ListItemText
                          primary={
                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "flex-start",
                                flexDirection: { xs: "column", sm: "row" },
                                gap: 1,
                              }}
                            >
                              <Typography
                                variant="body2"
                                fontWeight="medium"
                                sx={{ flex: 1 }}
                              >
                                {activity.action}
                              </Typography>
                              <Chip
                                label={activity.details}
                                size="small"
                                color={getActivityColor(
                                  activity.type,
                                  activity.action
                                )}
                                variant="filled"
                                sx={{
                                  fontWeight: "bold",
                                  fontSize: "0.7rem",
                                  minWidth: "auto",
                                }}
                              />
                            </Box>
                          }
                          secondary={
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ mt: 0.5, display: "block" }}
                            >
                              {activity.time}
                            </Typography>
                          }
                        />
                      </ListItem>
                      {index < Math.min(recentActivities.length - 1, 9) && (
                        <Divider variant="inset" component="li" />
                      )}
                    </React.Fragment>
                  ))}
                </List>
              </Box>
            ) : (
              <Box
                sx={{
                  textAlign: "center",
                  py: 4,
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <ErrorIcon
                  sx={{ fontSize: 48, color: "text.secondary", mb: 2 }}
                />
                <Typography variant="body1" color="text.secondary">
                  No recent activities found
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 1 }}
                >
                  Activities will appear here as they happen
                </Typography>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardOverview;
