// src/components/Reports.jsx
import React, { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Card,
  CardContent,
  IconButton,
  Tooltip,
  Chip,
  Avatar,
  InputAdornment,
  TextField,
  Fade,
  Zoom,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TablePagination,
  CircularProgress,
} from "@mui/material";
import {
  Download as DownloadIcon,
  Refresh,
  TrendingUp,
  CalendarToday,
  Receipt,
  Restaurant,
} from "@mui/icons-material";
import {
  FaFilePdf,
  FaChartBar,
  FaRupeeSign,
  FaShoppingCart,
  FaCheckCircle,
  FaClock,
  FaFire,
  FaSearch,
  FaSync,
  FaChartLine,
  FaChartPie,
  FaMoneyBillWave,
} from "react-icons/fa";
import { IoCellularSharp } from "react-icons/io5";
import { BiReset } from "react-icons/bi";
import { reportAPI } from "../services/api";
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";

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

pdfMake.vfs = pdfFonts.pdfMake.vfs;

const Reports = () => {
  const [reportType, setReportType] = useState("daily");
  const [reportData, setReportData] = useState([]);
  const [summary, setSummary] = useState({});
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [customMonth, setCustomMonth] = useState("");
  const [customYear, setCustomYear] = useState(new Date().getFullYear());
  const [customWeek, setCustomWeek] = useState("");
  const [availableYears, setAvailableYears] = useState([]);
  const [availableMonths, setAvailableMonths] = useState([]);
  const [availableWeeks, setAvailableWeeks] = useState([]);
  const [pdfDialogOpen, setPdfDialogOpen] = useState(false);
  const [loadingMonths, setLoadingMonths] = useState(false);
  const [loadingWeeks, setLoadingWeeks] = useState(false);

  // Pagination states
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [tableLoading, setTableLoading] = useState(false);
  useEffect(() => {
    fetchReport();
    fetchAvailableYears();
  }, [reportType, customMonth, customYear, customWeek]);

  // Reset pagination when filters change
  useEffect(() => {
    setPage(0);
  }, [reportType, customMonth, customYear, customWeek, searchTerm]);

  // Fetch available years
  const fetchAvailableYears = async () => {
    try {
      const response = await reportAPI.getAvailableYears();
      setAvailableYears(response.data || []);
    } catch (error) {
      console.error("Failed to fetch years");
    }
  };

  // Fetch available months when year changes
  const fetchAvailableMonths = async (year) => {
    if (!year) return;

    setLoadingMonths(true);
    try {
      const response = await reportAPI.getAvailableMonths(year);
      setAvailableMonths(response.data || []);
    } catch (error) {
      console.error("Failed to fetch months");
    } finally {
      setLoadingMonths(false);
    }
  };

  // Fetch available weeks when month and year change
  const fetchAvailableWeeks = async (year, month) => {
    if (!year || !month) return;

    setLoadingWeeks(true);
    try {
      const response = await reportAPI.getAvailableWeeks(year, month);
      setAvailableWeeks(response.data || []);
    } catch (error) {
      console.error("Failed to fetch weeks");
    } finally {
      setLoadingWeeks(false);
    }
  };

  // Handle year change
  const handleYearChange = (year) => {
    setCustomYear(year);
    setCustomMonth("");
    setCustomWeek("");
    if (year) {
      fetchAvailableMonths(year);
    }
  };

  // Handle month change
  const handleMonthChange = (month) => {
    setCustomMonth(month);
    setCustomWeek("");
    if (month && customYear) {
      fetchAvailableWeeks(customYear, month);
    }
  };

  // Main report fetch function
  const fetchReport = async () => {
    setLoading(true);
    try {
      const params = { period: reportType };

      if (reportType === "monthly" && customMonth && customYear) {
        params.customMonth = customMonth;
        params.customYear = customYear;
      } else if (reportType === "yearly" && customYear) {
        params.customYear = customYear;
      } else if (
        reportType === "weekly" &&
        customWeek &&
        customYear &&
        customMonth
      ) {
        params.customWeek = customWeek;
        params.customYear = customYear;
        params.customMonth = customMonth;
      }

      const response = await reportAPI.getReport(params);
      setReportData(response.data.orders || []);
      setSummary(response.data.summary || {});
    } catch (error) {
      console.error("Failed to fetch report");
    } finally {
      setLoading(false);
    }
  };

  // Generate chart data from API response
  // const generateChartData = () => {
  //   if (!reportData.length) return null;

  //   // Revenue by Day Chart (Last 7 days)
  //   const last7Days = Array.from({ length: 7 }, (_, i) => {
  //     const date = new Date();
  //     date.setDate(date.getDate() - (6 - i));
  //     return date.toLocaleDateString("en-IN", { weekday: "short" });
  //   });

  //   const revenueData = Array.from({ length: 7 }, (_, i) => {
  //     const date = new Date();
  //     date.setDate(date.getDate() - (6 - i));
  //     const dayStart = new Date(date.setHours(0, 0, 0, 0));
  //     const dayEnd = new Date(date.setHours(23, 59, 59, 999));

  //     return reportData
  //       .filter((order) => {
  //         const orderDate = new Date(order.createdAt);
  //         return orderDate >= dayStart && orderDate <= dayEnd;
  //       })
  //       .reduce((sum, order) => sum + parseFloat(order.totalAmount), 0);
  //   });

  //   // Order Status Distribution
  //   const statusCounts = {
  //     completed: reportData.filter((order) => order.status === "completed")
  //       .length,
  //     preparing: reportData.filter((order) => order.status === "preparing")
  //       .length,
  //     pending: reportData.filter((order) => order.status === "pending").length,
  //   };

  //   // Table-wise Revenue
  //   const tableRevenue = {};
  //   reportData.forEach((order) => {
  //     const tableNum = order.table?.tableNumber || "Unknown";
  //     tableRevenue[tableNum] =
  //       (tableRevenue[tableNum] || 0) + parseFloat(order.totalAmount);
  //   });

  //   const topTables = Object.entries(tableRevenue)
  //     .sort(([, a], [, b]) => b - a)
  //     .slice(0, 5);

  //   return {
  //     revenueChart: {
  //       labels: last7Days,
  //       datasets: [
  //         {
  //           label: "Daily Revenue (Rs)",
  //           data: revenueData,
  //           backgroundColor: "rgba(102, 126, 234, 0.8)",
  //           borderColor: "rgba(102, 126, 234, 1)",
  //           borderWidth: 2,
  //           borderRadius: 8,
  //           tension: 0.4,
  //         },
  //       ],
  //     },
  //     statusChart: {
  //       labels: ["Completed", "Preparing", "Pending"],
  //       datasets: [
  //         {
  //           data: [
  //             statusCounts.completed,
  //             statusCounts.preparing,
  //             statusCounts.pending,
  //           ],
  //           backgroundColor: [
  //             "rgba(76, 175, 80, 0.8)",
  //             "rgba(255, 152, 0, 0.8)",
  //             "rgba(244, 67, 54, 0.8)",
  //           ],
  //           borderColor: [
  //             "rgba(76, 175, 80, 1)",
  //             "rgba(255, 152, 0, 1)",
  //             "rgba(244, 67, 54, 1)",
  //           ],
  //           borderWidth: 2,
  //         },
  //       ],
  //     },
  //     tableChart: {
  //       labels: topTables.map(([table]) => `Table ${table}`),
  //       datasets: [
  //         {
  //           label: "Revenue (Rs)",
  //           data: topTables.map(([, revenue]) => revenue),
  //           backgroundColor: [
  //             "rgba(102, 126, 234, 0.8)",
  //             "rgba(76, 175, 80, 0.8)",
  //             "rgba(255, 152, 0, 0.8)",
  //             "rgba(156, 39, 176, 0.8)",
  //             "rgba(33, 150, 243, 0.8)",
  //           ],
  //           borderWidth: 2,
  //         },
  //       ],
  //     },
  //   };
  // };
  // Generate chart data from API response - YEH FUNCTION MODIFY KAREN
  const generateChartData = () => {
    if (!reportData.length) return null;

    let labels = [];
    let revenueData = [];

    // Filter ke hisab se labels aur data prepare karen
    switch (reportType) {
      case "daily":
        // Last 7 days ka data
        labels = Array.from({ length: 7 }, (_, i) => {
          const date = new Date();
          date.setDate(date.getDate() - (6 - i));
          return date.toLocaleDateString("en-IN", {
            weekday: "short",
            day: "numeric",
            month: "short",
          });
        });

        revenueData = Array.from({ length: 7 }, (_, i) => {
          const date = new Date();
          date.setDate(date.getDate() - (6 - i));
          const dayStart = new Date(date.setHours(0, 0, 0, 0));
          const dayEnd = new Date(date.setHours(23, 59, 59, 999));

          return reportData
            .filter((order) => {
              const orderDate = new Date(order.createdAt);
              return orderDate >= dayStart && orderDate <= dayEnd;
            })
            .reduce((sum, order) => sum + parseFloat(order.totalAmount), 0);
        });
        break;

      case "weekly":
        // Last 8 weeks ka data
        labels = Array.from({ length: 8 }, (_, i) => {
          const date = new Date();
          date.setDate(date.getDate() - (7 - i) * 7);
          return `Week ${i + 1}`;
        });

        revenueData = Array.from({ length: 8 }, (_, i) => {
          const endDate = new Date();
          endDate.setDate(endDate.getDate() - (7 - i) * 7);
          const startDate = new Date(endDate);
          startDate.setDate(startDate.getDate() - 6);

          return reportData
            .filter((order) => {
              const orderDate = new Date(order.createdAt);
              return orderDate >= startDate && orderDate <= endDate;
            })
            .reduce((sum, order) => sum + parseFloat(order.totalAmount), 0);
        });
        break;

      case "monthly":
        // Last 6 months ka data
        labels = Array.from({ length: 6 }, (_, i) => {
          const date = new Date();
          date.setMonth(date.getMonth() - (5 - i));
          return date.toLocaleDateString("en-IN", {
            month: "short",
            year: "2-digit",
          });
        });

        revenueData = Array.from({ length: 6 }, (_, i) => {
          const date = new Date();
          date.setMonth(date.getMonth() - (5 - i));
          const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
          const monthEnd = new Date(
            date.getFullYear(),
            date.getMonth() + 1,
            0,
            23,
            59,
            59,
            999
          );

          return reportData
            .filter((order) => {
              const orderDate = new Date(order.createdAt);
              return orderDate >= monthStart && orderDate <= monthEnd;
            })
            .reduce((sum, order) => sum + parseFloat(order.totalAmount), 0);
        });
        break;

      case "yearly":
        // Last 5 years ka data
        labels = Array.from({ length: 5 }, (_, i) => {
          const date = new Date();
          return (date.getFullYear() - (4 - i)).toString();
        });

        revenueData = Array.from({ length: 5 }, (_, i) => {
          const year = new Date().getFullYear() - (4 - i);
          const yearStart = new Date(year, 0, 1);
          const yearEnd = new Date(year, 11, 31, 23, 59, 59, 999);

          return reportData
            .filter((order) => {
              const orderDate = new Date(order.createdAt);
              return orderDate >= yearStart && orderDate <= yearEnd;
            })
            .reduce((sum, order) => sum + parseFloat(order.totalAmount), 0);
        });
        break;

      default:
        break;
    }

    // Chart title dynamically set karen based on report type
    const chartTitle = {
      daily: "Revenue Trend (Last 7 Days)",
      weekly: "Revenue Trend (Last 8 Weeks)",
      monthly: "Revenue Trend (Last 6 Months)",
      yearly: "Revenue Trend (Last 5 Years)",
    }[reportType];

    // Order Status Distribution (same for all report types)
    const statusCounts = {
      completed: reportData.filter((order) => order.status === "completed")
        .length,
      preparing: reportData.filter((order) => order.status === "preparing")
        .length,
      pending: reportData.filter((order) => order.status === "pending").length,
    };

    // Table-wise Revenue (same for all report types)
    const tableRevenue = {};
    reportData.forEach((order) => {
      const tableNum = order.table?.tableNumber || "Unknown";
      tableRevenue[tableNum] =
        (tableRevenue[tableNum] || 0) + parseFloat(order.totalAmount);
    });

    const topTables = Object.entries(tableRevenue)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5);

    return {
      revenueChart: {
        labels: labels,
        datasets: [
          {
            label: "Revenue (Rs)",
            data: revenueData,
            backgroundColor: "rgba(102, 126, 234, 0.8)",
            borderColor: "rgba(102, 126, 234, 1)",
            borderWidth: 2,
            borderRadius: 8,
            tension: 0.4,
          },
        ],
      },
      chartTitle: chartTitle, // Add chart title to return object
      statusChart: {
        labels: ["Completed", "Preparing", "Pending"],
        datasets: [
          {
            data: [
              statusCounts.completed,
              statusCounts.preparing,
              statusCounts.pending,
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
      },
      tableChart: {
        labels: topTables.map(([table]) => `Table ${table}`),
        datasets: [
          {
            label: "Revenue (Rs)",
            data: topTables.map(([, revenue]) => revenue),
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
      },
    };
  };
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: "rgba(0, 0, 0, 0.1)",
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

  const generateMonths = () => [
    { value: "1", label: "January" },
    { value: "2", label: "February" },
    { value: "3", label: "March" },
    { value: "4", label: "April" },
    { value: "5", label: "May" },
    { value: "6", label: "June" },
    { value: "7", label: "July" },
    { value: "8", label: "August" },
    { value: "9", label: "September" },
    { value: "10", label: "October" },
    { value: "11", label: "November" },
    { value: "12", label: "December" },
  ];

  const getPeriodLabel = () => {
    const currentDate = new Date();

    switch (reportType) {
      case "daily":
        return `Today (${currentDate.toLocaleDateString("en-IN")})`;

      case "weekly":
        if (customWeek && customYear && customMonth) {
          const monthName = generateMonths().find(
            (m) => m.value === customMonth
          )?.label;
          const weekData = availableWeeks.find(
            (w) => w.week === parseInt(customWeek)
          );
          return `Week ${customWeek}, ${monthName} ${customYear}${
            weekData ? ` (${weekData.startDate} to ${weekData.endDate})` : ""
          }`;
        }
        return `This Week (${currentDate.toLocaleDateString("en-IN", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })})`;

      case "monthly":
        if (customMonth && customYear) {
          const monthName = generateMonths().find(
            (m) => m.value === customMonth
          )?.label;
          return `${monthName} ${customYear}`;
        }
        return `This Month (${currentDate.toLocaleDateString("en-IN", {
          month: "long",
          year: "numeric",
        })})`;

      case "yearly":
        if (customYear) {
          return `Year ${customYear}`;
        }
        return `This Year (${currentDate.getFullYear()})`;

      default:
        return reportType;
    }
  };

  // Pagination handlers
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Filter data based on search term
  const filteredData = reportData.filter(
    (order) =>
      order.id.toString().includes(searchTerm) ||
      order.table?.tableNumber.toString().includes(searchTerm)
  );

  // Paginate data
  const paginatedData = filteredData.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const downloadPDF = () => {
    const docDefinition = {
      pageSize: "A4",
      pageMargins: [40, 60, 40, 60],
      content: [
        // Header
        {
          stack: [
            {
              text: "YOUSHA RESTAURANT - SALES REPORT",
              style: "header",
              alignment: "center",
            },
            {
              text: getPeriodLabel(),
              style: "subheader",
              alignment: "center",
              margin: [0, 5, 0, 10],
            },
            {
              text: `Generated on: ${new Date().toLocaleDateString("en-IN", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })} at ${new Date().toLocaleTimeString("en-IN")}`,
              style: "generatedDate",
              alignment: "center",
              margin: [0, 0, 0, 20],
            },
            {
              canvas: [
                {
                  type: "line",
                  x1: 0,
                  y1: 0,
                  x2: 515,
                  y2: 0,
                  lineWidth: 2,
                  lineColor: "#667eea",
                },
              ],
            },
          ],
        },

        // Summary Section
        {
          text: "SUMMARY OVERVIEW",
          style: "sectionHeader",
          margin: [0, 25, 0, 15],
        },
        {
          columns: [
            {
              stack: [
                { text: "Total Sales", style: "summaryLabel" },
                {
                  text: `Rs ${summary.totalSales || "0.00"}`,
                  style: "summaryValue",
                },
              ],
              width: "25%",
            },
            {
              stack: [
                { text: "Total Orders", style: "summaryLabel" },
                {
                  text: (summary.totalOrders || 0).toString(),
                  style: "summaryValue",
                },
              ],
              width: "25%",
            },
            {
              stack: [
                { text: "Completed Orders", style: "summaryLabel" },
                {
                  text: (summary.completedOrders || 0).toString(),
                  style: "summaryValue",
                },
              ],
              width: "25%",
            },
            {
              stack: [
                { text: "Avg Order Value", style: "summaryLabel" },
                {
                  text: `Rs ${summary.averageOrderValue || "0.00"}`,
                  style: "summaryValue",
                },
              ],
              width: "25%",
            },
          ],
          margin: [0, 0, 0, 30],
        },

        // Order Details Section
        {
          text: "ORDER DETAILS",
          style: "sectionHeader",
          margin: [0, 0, 0, 10],
        },
        {
          table: {
            headerRows: 1,
            widths: ["auto", "auto", "auto", "auto", "auto", "auto"],
            body: [
              [
                {
                  text: "Order ID",
                  style: "tableHeader",
                  fillColor: "#667eea",
                },
                { text: "Table", style: "tableHeader", fillColor: "#667eea" },
                { text: "Amount", style: "tableHeader", fillColor: "#667eea" },
                { text: "Status", style: "tableHeader", fillColor: "#667eea" },
                { text: "Date", style: "tableHeader", fillColor: "#667eea" },
                { text: "Time", style: "tableHeader", fillColor: "#667eea" },
              ],
              ...reportData.map((order) => [
                { text: `#${order.id}`, style: "tableCell" },
                {
                  text: `Table ${order.table?.tableNumber || "N/A"}`,
                  style: "tableCell",
                },
                {
                  text: `Rs ${order.totalAmount}`,
                  style: "tableCell",
                  alignment: "right",
                },
                {
                  text:
                    order.status.charAt(0).toUpperCase() +
                    order.status.slice(1),
                  style:
                    order.status === "completed"
                      ? "completedStatus"
                      : order.status === "preparing"
                      ? "preparingStatus"
                      : "pendingStatus",
                  alignment: "center",
                },
                {
                  text: new Date(order.createdAt).toLocaleDateString("en-IN"),
                  style: "tableCell",
                },
                {
                  text: new Date(order.createdAt).toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                  }),
                  style: "tableCell",
                },
              ]),
            ],
          },
          layout: {
            fillColor: (rowIndex) => (rowIndex % 2 === 0 ? "#f8f9fa" : null),
          },
        },

        // Detailed Summary
        {
          stack: [
            {
              text: "DETAILED SUMMARY",
              style: "sectionHeader",
              margin: [0, 30, 0, 15],
            },
            {
              columns: [
                {
                  stack: [
                    {
                      text: "Order Status Breakdown",
                      style: "subsectionHeader",
                    },
                    {
                      text: `Completed: ${summary.completedOrders || 0} orders`,
                      style: "detailText",
                    },
                    {
                      text: `Preparing: ${summary.preparingOrders || 0} orders`,
                      style: "detailText",
                    },
                    {
                      text: `Pending: ${summary.pendingOrders || 0} orders`,
                      style: "detailText",
                    },
                  ],
                  width: "50%",
                },
                {
                  stack: [
                    { text: "Revenue Analysis", style: "subsectionHeader" },
                    {
                      text: `Total Revenue: Rs ${summary.totalSales || "0.00"}`,
                      style: "detailText",
                    },
                    {
                      text: `Completed Orders Revenue: Rs ${
                        summary.completedSales || "0.00"
                      }`,
                      style: "detailText",
                    },
                    {
                      text: `Average per Order: Rs ${
                        summary.averageOrderValue || "0.00"
                      }`,
                      style: "detailText",
                    },
                  ],
                  width: "50%",
                },
              ],
            },
          ],
        },

        // Footer
        {
          stack: [
            {
              canvas: [
                {
                  type: "line",
                  x1: 0,
                  y1: 0,
                  x2: 515,
                  y2: 0,
                  lineWidth: 1,
                  lineColor: "#ccc",
                  dash: [5, 5],
                },
              ],
            },
            {
              text: "Thank you for using Yousha Restaurant Management System! 🎉",
              style: "footer",
              alignment: "center",
              margin: [0, 20, 0, 5],
            },
            {
              text: "For support contact: +92 3152322865 • Email: info@youhsarestaurant.com",
              style: "footerSmall",
              alignment: "center",
              margin: [0, 0, 0, 10],
            },
          ],
          margin: [0, 40, 0, 0],
        },
      ],
      styles: {
        header: {
          fontSize: 20,
          bold: true,
          color: "#667eea",
        },
        subheader: {
          fontSize: 14,
          bold: true,
          color: "#666",
        },
        generatedDate: {
          fontSize: 10,
          color: "#999",
          italic: true,
        },
        sectionHeader: {
          fontSize: 14,
          bold: true,
          color: "#667eea",
        },
        subsectionHeader: {
          fontSize: 11,
          bold: true,
          color: "#333",
          margin: [0, 5, 0, 3],
        },
        summaryLabel: {
          fontSize: 10,
          color: "#666",
          margin: [0, 0, 0, 2],
        },
        summaryValue: {
          fontSize: 14,
          bold: true,
          color: "#667eea",
        },
        tableHeader: {
          bold: true,
          fontSize: 9,
          color: "white",
        },
        tableCell: {
          fontSize: 8,
          margin: [0, 3, 0, 3],
        },
        completedStatus: {
          fontSize: 8,
          color: "#2e7d32",
          bold: true,
        },
        preparingStatus: {
          fontSize: 8,
          color: "#ef6c00",
          bold: true,
        },
        pendingStatus: {
          fontSize: 8,
          color: "#c62828",
          bold: true,
        },
        detailText: {
          fontSize: 9,
          margin: [0, 1, 0, 1],
        },
        footer: {
          fontSize: 10,
          italic: true,
          color: "#666",
        },
        footerSmall: {
          fontSize: 8,
          color: "#999",
        },
      },
      defaultStyle: {
        font: "Roboto",
      },
    };

    pdfMake
      .createPdf(docDefinition)
      .download(`restaurant-report-${reportType}-${new Date().getTime()}.pdf`);
    setPdfDialogOpen(false);
    // toast.success("PDF report downloaded successfully! 📄");
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return <FaCheckCircle />;
      case "preparing":
        return <FaFire />;
      case "pending":
        return <FaClock />;
      default:
        return <FaClock />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "success";
      case "preparing":
        return "warning";
      case "pending":
        return "error";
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
  const handlePeriodChange = (newPeriod) => {
    setReportType(newPeriod);
    setCustomMonth("");
    setCustomWeek("");
  };

  const chartData = generateChartData();

  return (
    <Box sx={{ p: 1 }}>
      {/* Header Section */}
      <Fade in timeout={800}>
        <Box sx={{ mb: 4 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <FaChartBar
                size={32}
                style={{ color: "#667eea", marginRight: 12 }}
              />
              <Typography variant="h4" fontWeight="bold" color="text.primary">
                Analytics & Reports
              </Typography>
            </Box>

            <Button
              variant="contained"
              startIcon={<FaFilePdf size={16} />}
              onClick={() => setPdfDialogOpen(true)}
              sx={{
                background: "linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)",
                borderRadius: 3,
                px: 3,
                fontWeight: "bold",
                boxShadow: "0 4px 15px rgba(255, 107, 107, 0.3)",
                "&:hover": {
                  boxShadow: "0 6px 20px rgba(255, 107, 107, 0.4)",
                  transform: "translateY(-2px)",
                },
              }}
            >
              Export PDF
            </Button>
          </Box>

          {/* Filters Section */}
          <Card sx={{ mb: 3, borderRadius: 3, boxShadow: 2 }}>
            <CardContent>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} md={2}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Report Period</InputLabel>
                    <Select
                      value={reportType}
                      label="Report Period"
                      onChange={(e) => handlePeriodChange(e.target.value)}
                    >
                      <MenuItem value="daily">Daily Report</MenuItem>
                      <MenuItem value="weekly">Weekly Report</MenuItem>
                      <MenuItem value="monthly">Monthly Report</MenuItem>
                      <MenuItem value="yearly">Yearly Report</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                {/* Year Selection */}
                {(reportType === "weekly" ||
                  reportType === "monthly" ||
                  reportType === "yearly") && (
                  <Grid item xs={12} md={2}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Year</InputLabel>
                      <Select
                        value={customYear}
                        label="Year"
                        onChange={(e) => handleYearChange(e.target.value)}
                      >
                        <MenuItem value="">Select Year</MenuItem>
                        {availableYears.map((year) => (
                          <MenuItem key={year} value={year}>
                            {year}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                )}

                {/* Month Selection */}
                {(reportType === "weekly" || reportType === "monthly") && (
                  <Grid item xs={12} md={2}>
                    <FormControl
                      fullWidth
                      size="small"
                      disabled={!customYear || loadingMonths}
                    >
                      <InputLabel>Month</InputLabel>
                      <Select
                        value={customMonth}
                        label="Month"
                        onChange={(e) => handleMonthChange(e.target.value)}
                      >
                        <MenuItem value="">Select Month</MenuItem>
                        {generateMonths()
                          .filter(
                            (month) =>
                              availableMonths.length === 0 ||
                              availableMonths.includes(parseInt(month.value))
                          )
                          .map((month) => (
                            <MenuItem key={month.value} value={month.value}>
                              {month.label}
                            </MenuItem>
                          ))}
                      </Select>
                    </FormControl>
                  </Grid>
                )}

                {/* Week Selection */}
                {reportType === "weekly" && (
                  <Grid item xs={12} md={3}>
                    <FormControl
                      fullWidth
                      size="small"
                      disabled={!customMonth || loadingWeeks}
                    >
                      <InputLabel>Week</InputLabel>
                      <Select
                        value={customWeek}
                        label="Week"
                        onChange={(e) => setCustomWeek(e.target.value)}
                      >
                        <MenuItem value="">Select Week</MenuItem>
                        {availableWeeks.map((week) => (
                          <MenuItem key={week.week} value={week.week}>
                            {week.label || `Week ${week.week}`}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                )}

                <Grid item xs={12} md={2}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "flex-start",
                      gap: 2,
                    }}
                  >
                    <Tooltip title="Refresh Report">
                      <IconButton
                        onClick={fetchReport}
                        disabled={loading}
                        sx={{
                          background:
                            "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                          color: "white",
                          borderRadius: 2,
                          p: 1,
                          "&:hover": {
                            background:
                              "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                          },
                          boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
                        }}
                      >
                        <FaSync size={20} />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Reset Filters">
                      <IconButton
                        onClick={() => {
                          setReportType("daily");
                          setCustomYear(new Date().getFullYear());
                          setCustomMonth("");
                          setCustomWeek("");
                          fetchReport();
                        }}
                        disabled={loading}
                        sx={{
                          background:
                            "linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)",
                          color: "white",
                          borderRadius: 2,
                          p: 1,
                          "&:hover": {
                            background:
                              "linear-gradient(135deg, #ee5a24 0%, #ff6b6b 100%)",
                          },
                          boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
                        }}
                      >
                        <BiReset size={22} />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Summary Cards */}
          <Zoom in timeout={600}>
            <Grid container spacing={3} sx={{ mb: 4 }}>
              {[
                {
                  label: "Total Sales",
                  value: `Rs ${summary.totalSales || 0}`,
                  icon: <FaMoneyBillWave size={24} />,
                  gradient: "linear-gradient(135deg, #1e88e5 0%, #42a5f5 100%)",
                  note: "Overall revenue",
                },
                {
                  label: "Total Orders",
                  value: summary.totalOrders || 0,
                  icon: <FaShoppingCart size={24} />,
                  gradient: "linear-gradient(135deg, #43a047 0%, #66bb6a 100%)",
                  note: "Orders placed",
                },
                {
                  label: "Completed",
                  value: summary.completedOrders || 0,
                  icon: <FaCheckCircle size={24} />,
                  gradient: "linear-gradient(135deg, #00acc1 0%, #26c6da 100%)",
                  note: "Successful orders",
                },
                {
                  label: "Avg. Order Value",
                  value: `Rs ${summary.averageOrderValue || 0}`,
                  icon: <IoCellularSharp size={24} />,
                  gradient: "linear-gradient(135deg, #fbc02d 0%, #fdd835 100%)",
                  note: "Per order average",
                },
              ].map((stat, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <Card
                    sx={{
                      height: "100%",
                      background: stat.gradient,
                      color: "white",
                      borderRadius: 3,
                      transition: "all 0.3s ease",
                      boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
                      "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow: "0 12px 35px rgba(0,0,0,0.15)",
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <Box>
                          <Typography
                            variant="h3"
                            component="div"
                            fontWeight="bold"
                            sx={{ mb: 1 }}
                          >
                            {stat.value}
                          </Typography>
                          <Typography variant="body2" sx={{ opacity: 0.9 }}>
                            {stat.label}
                          </Typography>
                          <Typography variant="caption" sx={{ opacity: 0.8 }}>
                            {stat.note}
                          </Typography>
                        </Box>
                        <Avatar
                          sx={{
                            backgroundColor: "rgba(255,255,255,0.2)",
                            width: 60,
                            height: 60,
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
          {/* Period Info */}
          <Card
            sx={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              borderRadius: 3,
            }}
          >
            <CardContent>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Box>
                  <Typography variant="h6" gutterBottom>
                    {getPeriodLabel()} Report
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    {summary.totalOrders || 0} orders • Rs{" "}
                    {summary.totalSales || "0.00"} total sales
                  </Typography>
                </Box>
                <TrendingUp sx={{ fontSize: 48, opacity: 0.8 }} />
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Fade>

      {/* Charts Section */}
      {chartData && (
        <Zoom in timeout={600}>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {/* Revenue Trend Chart */}
            <Grid item xs={12} md={8}>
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
                    {chartData.chartTitle}
                  </Typography>
                </Box>
                <Box sx={{ height: 300 }}>
                  <Line data={chartData.revenueChart} options={chartOptions} />
                </Box>
              </Paper>
            </Grid>

            {/* Top Tables Chart */}
            <Grid item xs={12} md={4}>
              <Paper
                sx={{
                  p: 3,
                  borderRadius: 3,
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                  <FaChartBar
                    size={20}
                    style={{ color: "#667eea", marginRight: 12 }}
                  />
                  <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                    Top Performing Tables
                  </Typography>
                </Box>
                <Box sx={{ height: 300 }}>
                  <Bar data={chartData.tableChart} options={chartOptions} />
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Zoom>
      )}

      {/* Search and Filters */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 3,
        }}
      >
        <TextField
          placeholder="Search orders by ID or table..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <FaSearch color="#667eea" />
              </InputAdornment>
            ),
          }}
          sx={{
            width: { xs: "70%", sm: "50%", md: "40%" },
            "& .MuiOutlinedInput-root": {
              borderRadius: 3,
              backgroundColor: "#fff",
              boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
              },
            },
          }}
        />

        <Tooltip title="Refresh">
          <IconButton
            onClick={fetchReport}
            sx={{
              ml: 2,
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              borderRadius: 2,
              p: 1.5,
              "&:hover": {
                background: "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
              },
              boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
            }}
          >
            <FaSync />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Orders Table */}
      <Fade in timeout={800}>
        <TableContainer
          component={Paper}
          sx={{
            borderRadius: 3,
            boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
            overflow: "hidden",
            position: "relative",
            minHeight: 400,
          }}
        >
          {/* ✅ Centered Loader Inside Table */}
          {loading && (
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
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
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
          )}

          {/* ✅ Scrollable Table Wrapper */}
          <Box
            sx={{
              overflowX: "auto",
              width: "100%",
              "&::-webkit-scrollbar": {
                height: "0px",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor:
                  "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                borderRadius: "20px",
              },
              "&::-webkit-scrollbar-track": {
                backgroundColor:
                  "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              },
            }}
          >
            <Table sx={{ minWidth: 700, whiteSpace: "nowrap" }}>
              <TableHead>
                <TableRow
                  sx={{
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  }}
                >
                  <TableCell
                    sx={{
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "1rem",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Receipt sx={{ mr: 1 }} />
                      Order ID
                    </Box>
                  </TableCell>
                  <TableCell
                    sx={{
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "1rem",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Restaurant sx={{ mr: 1 }} />
                      Table
                    </Box>
                  </TableCell>
                  <TableCell
                    sx={{
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "1rem",
                    }}
                  >
                    Amount
                  </TableCell>
                  <TableCell
                    sx={{
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "1rem",
                    }}
                  >
                    Status
                  </TableCell>
                  <TableCell
                    sx={{
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "1rem",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      {/* <CalendarToday sx={{ mr: 1 }} /> */}
                      Date & Time
                    </Box>
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {tableLoading ? (
                  Array.from(new Array(rowsPerPage)).map((_, index) => (
                    <TableRow key={index}>
                      <TableCell
                        colSpan={5}
                        sx={{ textAlign: "center", py: 3 }}
                      >
                        <CircularProgress size={24} />
                        <Typography variant="body2" sx={{ mt: 1 }}>
                          Loading orders...
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))
                ) : paginatedData.length > 0 ? (
                  paginatedData.map((order) => (
                    <TableRow
                      key={order.id}
                      sx={{
                        transition: "all 0.3s ease",
                        "&:hover": {
                          background:
                            "linear-gradient(90deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)",
                          transform: "translateX(5px)",
                        },
                      }}
                    >
                      <TableCell>
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          <Avatar
                            sx={{
                              bgcolor: "primary.main",
                              mr: 2,
                              width: 36,
                              height: 36,
                            }}
                          >
                            <FaShoppingCart size={16} />
                          </Avatar>
                          <Typography variant="subtitle1" fontWeight="bold">
                            #{order.id}
                          </Typography>
                        </Box>
                      </TableCell>

                      <TableCell>
                        <Chip
                          label={`Table ${order.table?.tableNumber || "N/A"}`}
                          variant="filled"
                          sx={{
                            fontWeight: "bold",
                            background:
                              "linear-gradient(135deg, #388e3c 0%, #4caf50 100%)",
                            color: "#fff",
                            px: 1.5,
                            py: 0.5,
                            fontSize: "0.9rem",
                            letterSpacing: "0.3px",
                          }}
                        />
                      </TableCell>

                      <TableCell>
                        <Typography variant="h6" fontWeight="bold">
                          <span className="!mr-2">RS</span>
                          {order.totalAmount}
                        </Typography>
                      </TableCell>

                      <TableCell>
                        <Chip
                          icon={getStatusIcon(order.status)}
                          label={
                            order.status.charAt(0).toUpperCase() +
                            order.status.slice(1)
                          }
                          color={getStatusColor(order.status)}
                          variant="filled"
                          sx={{ fontWeight: "bold" }}
                        />
                      </TableCell>

                      <TableCell>
                        <Box>
                          <Typography variant="body2" fontWeight="medium">
                            {new Date(order.createdAt).toLocaleDateString(
                              "en-IN"
                            )}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {new Date(order.createdAt).toLocaleTimeString(
                              "en-IN",
                              {
                                hour: "2-digit",
                                minute: "2-digit",
                              }
                            )}
                          </Typography>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} sx={{ textAlign: "center", py: 8 }}>
                      <Typography
                        variant="h6"
                        color="text.secondary"
                        sx={{ mt: 2 }}
                      >
                        {searchTerm
                          ? "No orders found"
                          : "No data available for selected period"}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 1 }}
                      >
                        Try selecting a different report period
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Box>

          {/* ✅ Pagination */}
          {filteredData.length > 0 && (
            <TablePagination
              rowsPerPageOptions={[10, 20, 50, 100]}
              component="div"
              count={filteredData.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              sx={{
                borderTop: "1px solid rgba(224, 224, 224, 1)",
                bgcolor: "#f9fafb",
                "& .MuiTablePagination-actions button": {
                  color: "#667eea",
                },
                "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
                  {
                    color: "#374151",
                    fontWeight: 500,
                  },
              }}
            />
          )}
        </TableContainer>
      </Fade>

      {/* PDF Confirmation Dialog */}
      <Dialog
        open={pdfDialogOpen}
        onClose={() => setPdfDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle
          sx={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <FaFilePdf style={{ marginRight: 12 }} />
            Export Report as PDF
          </Box>
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <Typography variant="body1" gutterBottom>
            You are about to download the <strong>{getPeriodLabel()}</strong>{" "}
            report as PDF.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            The report will include:
          </Typography>
          <Box component="ul" sx={{ mt: 1, pl: 2 }}>
            <li>
              <Typography variant="body2">
                Summary overview with key metrics
              </Typography>
            </li>
            <li>
              <Typography variant="body2">
                Detailed order information
              </Typography>
            </li>
            <li>
              <Typography variant="body2">Revenue analysis</Typography>
            </li>
            <li>
              <Typography variant="body2">Order status breakdown</Typography>
            </li>
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Total Orders: <strong>{summary.totalOrders || 0}</strong> | Total
            Sales: <strong>Rs {summary.totalSales || "0.00"}</strong>
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button variant="contained" onClick={() => setPdfDialogOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={downloadPDF}
            sx={{
              background: "linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)",
              "&:hover": {
                background: "linear-gradient(135deg, #ee5a24 0%, #ff6b6b 100%)",
              },
            }}
          >
            Download PDF Report
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Reports;
