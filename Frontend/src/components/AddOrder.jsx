import React, { useState, useEffect } from "react";
import { FaPrint, FaFilePdf, FaEye } from "react-icons/fa";
import { FaFilter } from "react-icons/fa";
import {
  Box,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Card,
  Grid,
  Chip,
  Avatar,
  InputAdornment,
  Tooltip,
  Fade,
  TablePagination,
  CircularProgress,
  Zoom,
  Divider,
} from "@mui/material";
import {
  Add as AddIcon,
  Receipt,
  Restaurant,
  TableRestaurant,
} from "@mui/icons-material";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
  FaSync,
  FaRupeeSign,
  FaClipboardList,
  FaClock,
  FaUtensils,
  FaCheckCircle,
  FaFire,
  FaShoppingCart,
} from "react-icons/fa";
import { GiKnifeFork } from "react-icons/gi";
import { orderAPI, menuAPI, tableAPI } from "../services/api";
import toast from "react-hot-toast";
import { MdDelete } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";

// Initialize pdfmake
pdfMake.vfs = pdfFonts.pdfMake.vfs;

const AddOrder = () => {
  const [orders, setOrders] = useState([]);
  const [menus, setMenus] = useState([]);
  const [tables, setTables] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [orderItems, setOrderItems] = useState([{ menuId: "", quantity: 1 }]);
  const [formData, setFormData] = useState({
    tableId: "",
    status: "pending",
  });
  const [filters, setFilters] = useState({
    orderId: "",
    tableNumber: "",
    status: "",
    fromDate: "",
    toDate: "",
  });
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  // Pagination states
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [tableLoading, setTableLoading] = useState(false);
  useEffect(() => {
    fetchOrders();
    fetchMenus();
    fetchTables();
  }, []);

  // const fetchOrders = async () => {
  //   setLoading(true);
  //   try {
  //     const response = await orderAPI.getAll();
  //     setOrders(response.data);
  //   } catch (error) {
  //     toast.error("Failed to fetch orders");
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const fetchOrders = async (filterParams = {}) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();

      // Add filter parameters
      if (filterParams.orderId) params.append("orderId", filterParams.orderId);
      if (filterParams.tableNumber)
        params.append("tableNumber", filterParams.tableNumber);
      if (filterParams.status) params.append("status", filterParams.status);
      if (filterParams.fromDate)
        params.append("fromDate", filterParams.fromDate);
      if (filterParams.toDate) params.append("toDate", filterParams.toDate);

      const response = await orderAPI.getAll(params.toString());
      setOrders(response.data.orders || response.data);
    } catch (error) {
      toast.error("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  const handleApplyFilters = () => {
    setPage(0); // Reset to first page when applying filters
    fetchOrders(filters);
  };
  const fetchMenus = async () => {
    try {
      const response = await menuAPI.getAll();
      setMenus(response.data);
    } catch (error) {
      toast.error("Failed to fetch menus");
    }
  };

  const fetchTables = async () => {
    try {
      const response = await tableAPI.getAll();
      setTables(response.data);
    } catch (error) {
      toast.error("Failed to fetch tables");
    }
  };

  const handleOpen = (order = null) => {
    if (order) {
      setEditingOrder(order);
      setFormData({
        tableId: order.tableId.toString(),
        status: order.status,
      });
      setOrderItems(
        order.orderItems.map((item) => ({
          menuId: item.menuId.toString(),
          quantity: item.quantity,
        }))
      );
    } else {
      setEditingOrder(null);
      setFormData({ tableId: "", status: "pending" });
      setOrderItems([{ menuId: "", quantity: 1 }]);
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingOrder(null);
    setFormData({ tableId: "", status: "pending" });
    setOrderItems([{ menuId: "", quantity: 1 }]);
  };

  const addOrderItem = () => {
    setOrderItems([...orderItems, { menuId: "", quantity: 1 }]);
  };

  const removeOrderItem = (index) => {
    if (orderItems.length > 1) {
      const newItems = [...orderItems];
      newItems.splice(index, 1);
      setOrderItems(newItems);
    }
  };

  const updateOrderItem = (index, field, value) => {
    const newItems = [...orderItems];
    newItems[index][field] = value;
    setOrderItems(newItems);
  };

  const calculateTotal = () => {
    return orderItems.reduce((total, item) => {
      const menu = menus.find((m) => m.id === parseInt(item.menuId));
      return total + (menu ? menu.price * item.quantity : 0);
    }, 0);
  };
  // Pagination handlers
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        tableId: parseInt(formData.tableId),
        status: formData.status,
        orderItems: orderItems.map((item) => ({
          menuId: parseInt(item.menuId),
          quantity: parseInt(item.quantity),
        })),
      };

      if (editingOrder) {
        await orderAPI.update(editingOrder.id, orderData);
        toast.success("Order updated successfully! 🎉");
      } else {
        await orderAPI.create(orderData);
        toast.success("Order added successfully! ✅");
      }

      handleClose();
      fetchOrders();
    } catch (error) {
      toast.error("Failed to save order");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      try {
        await orderAPI.delete(id);
        toast.success("Order deleted successfully! 🗑️");
        fetchOrders();
      } catch (error) {
        toast.error("Failed to delete order");
      }
    }
  };

  const getMenuName = (menuId) => {
    const menu = menus.find((m) => m.id === menuId);
    return menu ? menu.name : "Unknown";
  };

  const getTableNumber = (tableId) => {
    const table = tables.find((t) => t.id === tableId);
    return table ? `Table ${table.tableNumber}` : "Unknown";
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "warning";
      case "preparing":
        return "info";
      case "completed":
        return "success";
      default:
        return "default";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return <FaClock />;
      case "preparing":
        return <FaFire />;
      case "completed":
        return <FaCheckCircle />;
      default:
        return <FaClock />;
    }
  };

  const filteredOrders = orders.filter(
    (order) =>
      order.id.toString().includes(searchTerm) ||
      getTableNumber(order.tableId)
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  );
  // Paginate data
  const paginatedData = filteredOrders.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );
  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    preparing: orders.filter((o) => o.status === "preparing").length,
    completed: orders.filter((o) => o.status === "completed").length,
  };

  // Print Functionality
  const handlePrint = (order) => {
    const printWindow = window.open("", "_blank");
    const printContent = generateInvoiceContent(order);

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Order #${order.id} - Yousha Restaurant</title>
          <style>
            body { 
              font-family: 'Arial', sans-serif; 
              margin: 0;
              padding: 20px;
              background: white;
              color: #333;
            }
            .invoice-container {
              max-width: 800px;
              margin: 0 auto;
              border: 2px solid #667eea;
              border-radius: 10px;
              padding: 30px;
              background: white;
            }
            .header {
              text-align: center;
              border-bottom: 3px double #667eea;
              padding-bottom: 20px;
              margin-bottom: 30px;
            }
            .restaurant-name {
              font-size: 28px;
              font-weight: bold;
              color: #667eea;
              margin-bottom: 5px;
            }
            .invoice-title {
              font-size: 18px;
              color: #666;
              margin-bottom: 10px;
            }
            .order-details {
              display: flex;
              justify-content: space-between;
              margin-bottom: 30px;
              flex-wrap: wrap;
            }
            .detail-section {
              flex: 1;
              min-width: 200px;
              margin-bottom: 15px;
            }
            .detail-label {
              font-weight: bold;
              color: #667eea;
              margin-bottom: 5px;
            }
            .items-table {
              width: 100%;
              border-collapse: collapse;
              margin: 20px 0;
            }
            .items-table th {
              background: #667eea;
              color: white;
              padding: 12px;
              text-align: left;
              font-weight: bold;
            }
            .items-table td {
              padding: 12px;
              border-bottom: 1px solid #ddd;
            }
            .items-table tr:nth-child(even) {
              background: #f8f9fa;
            }
            .total-section {
              text-align: right;
              margin-top: 30px;
              padding-top: 20px;
              border-top: 2px solid #667eea;
            }
            .grand-total {
              font-size: 24px;
              font-weight: bold;
              color: #667eea;
            }
            .footer {
              text-align: center;
              margin-top: 40px;
              padding-top: 20px;
              border-top: 1px dashed #ccc;
              color: #666;
              font-style: italic;
            }
            @media print {
              body { margin: 0; }
              .invoice-container { border: none; box-shadow: none; }
            }
          </style>
        </head>
        <body>
          ${printContent}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  // PDF Download Functionality using pdfmake
  const handleDownloadPDF = (order) => {
    const docDefinition = {
      pageSize: "A4",
      pageMargins: [40, 60, 40, 60],
      content: [
        // Header
        {
          stack: [
            {
              text: "YOUSHA RESTAURANT ",
              style: "header",
              alignment: "center",
            },
            {
              text: "ORDER INVOICE",
              style: "subheader",
              alignment: "center",
              margin: [0, 5, 0, 20],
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

        // Order Details
        {
          columns: [
            {
              stack: [
                {
                  text: "ORDER DETAILS",
                  style: "sectionHeader",
                  margin: [0, 20, 0, 10],
                },
                { text: `Order ID: #${order.id}`, style: "detailText" },
                {
                  text: `Table: ${getTableNumber(order.tableId)}`,
                  style: "detailText",
                },
                {
                  text: `Status: ${order.status.toUpperCase()}`,
                  style: "detailText",
                },
              ],
              width: "50%",
            },
            {
              stack: [
                {
                  text: "DATE & TIME",
                  style: "sectionHeader",
                  margin: [0, 20, 0, 10],
                },
                {
                  text: `Date: ${new Date(order.createdAt).toLocaleDateString(
                    "en-IN"
                  )}`,
                  style: "detailText",
                },
                {
                  text: `Time: ${new Date(order.createdAt).toLocaleTimeString(
                    "en-IN",
                    { hour: "2-digit", minute: "2-digit" }
                  )}`,
                  style: "detailText",
                },
              ],
              width: "50%",
            },
          ],
        },

        // Items Table
        {
          text: "ORDER ITEMS",
          style: "sectionHeader",
          margin: [0, 20, 0, 10],
        },
        {
          table: {
            headerRows: 1,
            widths: ["*", "auto", "auto", "auto"],
            body: [
              [
                {
                  text: "Item Name",
                  style: "tableHeader",
                  fillColor: "#667eea",
                },
                { text: "Price", style: "tableHeader", fillColor: "#667eea" },
                { text: "Qty", style: "tableHeader", fillColor: "#667eea" },
                { text: "Total", style: "tableHeader", fillColor: "#667eea" },
              ],
              ...order.orderItems.map((item) => [
                { text: getMenuName(item.menuId), style: "tableCell" },
                {
                  text: `Rs ${item.price}`,
                  style: "tableCell",
                  alignment: "center",
                },
                {
                  text: item.quantity.toString(),
                  style: "tableCell",
                  alignment: "center",
                },
                {
                  text: `Rs ${(
                    parseFloat(item.price) * parseFloat(item.quantity)
                  ).toFixed(2)}`,
                  style: "tableCell",
                  alignment: "right",
                },
              ]),
            ],
          },
          layout: {
            fillColor: (rowIndex) => (rowIndex % 2 === 0 ? "#f8f9fa" : null),
          },
        },

        // Total Section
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
                  lineColor: "#667eea",
                },
              ],
            },
            {
              text: `Grand Total: Rs ${order.totalAmount}`,
              style: "grandTotal",
              alignment: "right",
              margin: [0, 20, 0, 0],
            },
          ],
          margin: [0, 20, 0, 0],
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
              text: "Thank you for dining with us!",
              style: "footer",
              alignment: "center",
              margin: [0, 20, 0, 5],
            },
            {
              text: "Yousha Restaurant • Contact: +92 3152322865 • Email: info@yousharestaurant.com",
              style: "footerSmall",
              alignment: "center",
            },
          ],
          margin: [0, 40, 0, 0],
        },
      ],
      styles: {
        header: {
          fontSize: 24,
          bold: true,
          color: "#667eea",
        },
        subheader: {
          fontSize: 16,
          bold: true,
          color: "#666",
        },
        sectionHeader: {
          fontSize: 14,
          bold: true,
          color: "#667eea",
          margin: [0, 5, 0, 5],
        },
        detailText: {
          fontSize: 11,
          margin: [0, 2, 0, 2],
        },
        tableHeader: {
          bold: true,
          fontSize: 10,
          color: "white",
          margin: [0, 5, 0, 5],
        },
        tableCell: {
          fontSize: 10,
          margin: [0, 5, 0, 5],
        },
        grandTotal: {
          fontSize: 18,
          bold: true,
          color: "#667eea",
        },
        footer: {
          fontSize: 12,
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

    pdfMake.createPdf(docDefinition).download(`order-${order.id}-invoice.pdf`);
    toast.success("PDF downloaded successfully! 📄");
  };

  // Generate HTML content for print
  const generateInvoiceContent = (order) => {
    return `
      <div class="invoice-container">
        <div class="header">
          <div class="restaurant-name">🍽️ YOUSHA RESTAURANT</div>
          <div class="invoice-title">ORDER INVOICE</div>
        </div>

        <div class="order-details">
          <div class="detail-section">
            <div class="detail-label">ORDER DETAILS</div>
            <div>Order ID: #${order.id}</div>
            <div>Table: ${getTableNumber(order.tableId)}</div>
            <div>Status: ${order.status.toUpperCase()}</div>
          </div>
          <div class="detail-section">
            <div class="detail-label">DATE & TIME</div>
            <div>Date: ${new Date(order.createdAt).toLocaleDateString(
              "en-IN"
            )}</div>
            <div>Time: ${new Date(order.createdAt).toLocaleTimeString("en-IN", {
              hour: "2-digit",
              minute: "2-digit",
            })}</div>
          </div>
        </div>

        <table class="items-table">
          <thead>
            <tr>
              <th>Item Name</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            ${order.orderItems
              .map(
                (item) => `
              <tr>
                <td>${getMenuName(item.menuId)}</td>
                <td>Rs ${item.price}</td>
                <td>${item.quantity}</td>
                <td>Rs ${(
                  parseFloat(item.price) * parseFloat(item.quantity)
                ).toFixed(2)}</td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>

        <div class="total-section">
          <div class="grand-total">Grand Total: Rs ${order.totalAmount}</div>
        </div>

        <div class="footer">
          <div>Thank you for dining with us! </div>
          <div>Yousha Restaurant • Contact: +92 3152322865 • Email: info@yousharestaurant.com</div>
        </div>
      </div>
    `;
  };

  // Preview Functionality
  const handlePreview = (order) => {
    setSelectedOrder(order);
    setPreviewOpen(true);
  };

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
              <FaClipboardList
                size={32}
                style={{ color: "#667eea", marginRight: 12 }}
              />
              <Typography variant="h4" fontWeight="bold" color="text.primary">
                Order Management
              </Typography>
            </Box>
            <Button
              variant="contained"
              startIcon={<FaPlus size={16} />}
              onClick={() => handleOpen()}
              sx={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                borderRadius: 3,
                px: 3,
                py: 1,
                fontWeight: "bold",
                boxShadow: "0 4px 15px rgba(102, 126, 234, 0.3)",
                "&:hover": {
                  boxShadow: "0 6px 20px rgba(102, 126, 234, 0.4)",
                  transform: "translateY(-2px)",
                },
              }}
            >
              Create Order
            </Button>
          </Box>

          {/* Stats Cards */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  p: 2,
                  textAlign: "center",
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "white",
                  borderRadius: 3,
                }}
              >
                <Typography variant="h3" fontWeight="bold">
                  {stats.total}
                </Typography>
                <Typography variant="body2">Total Orders</Typography>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  p: 2,
                  textAlign: "center",
                  borderRadius: 3,
                  boxShadow: 3,
                  background:
                    stats.pending > 0
                      ? "linear-gradient(135deg, #FF9800 0%, #F57C00 100%)"
                      : "grey.100",
                  color: stats.pending > 0 ? "white" : "text.primary",
                }}
              >
                <Typography variant="h4" fontWeight="bold">
                  {stats.pending}
                </Typography>
                <Typography variant="body2">Pending</Typography>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  p: 2,
                  textAlign: "center",
                  borderRadius: 3,
                  boxShadow: 3,
                  background:
                    stats.preparing > 0
                      ? "linear-gradient(135deg, #2196F3 0%, #1976D2 100%)"
                      : "grey.100",
                  color: stats.preparing > 0 ? "white" : "text.primary",
                }}
              >
                <Typography variant="h4" fontWeight="bold">
                  {stats.preparing}
                </Typography>
                <Typography variant="body2">Preparing</Typography>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  p: 2,
                  textAlign: "center",
                  borderRadius: 3,
                  boxShadow: 3,
                  background:
                    stats.completed > 0
                      ? "linear-gradient(135deg, #4CAF50 0%, #45a049 100%)"
                      : "grey.100",
                  color: stats.completed > 0 ? "white" : "text.primary",
                }}
              >
                <Typography variant="h4" fontWeight="bold">
                  {stats.completed}
                </Typography>
                <Typography variant="body2">Completed</Typography>
              </Card>
            </Grid>
          </Grid>

          {/* Search and Refresh */}
          {/* <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 3,
            }}
          >
            <TextField
              placeholder="Search orders..."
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
                onClick={fetchOrders}
                sx={{
                  ml: 2,
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "white",
                  borderRadius: 2,
                  p: 1.5,
                  "&:hover": {
                    background:
                      "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                  },
                  boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
                }}
              >
                <FaSync />
              </IconButton>
            </Tooltip>
          </Box> */}
          {/* Filter Section */}
          <Box
            sx={{ mb: 3, p: 2, backgroundColor: "#f8f9fa", borderRadius: 2 }}
          >
            <Typography
              variant="h6"
              sx={{ mb: 2, display: "flex", alignItems: "center" }}
            >
              <FaFilter style={{ marginRight: 8 }} />
              Filter Orders
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={2}>
                <TextField
                  fullWidth
                  label="Order ID"
                  value={filters.orderId}
                  onChange={(e) =>
                    setFilters({ ...filters, orderId: e.target.value })
                  }
                  placeholder="Enter Order ID"
                  size="small"
                />
              </Grid>

              <Grid item xs={12} sm={6} md={2}>
                <TextField
                  fullWidth
                  label="Table Number"
                  value={filters.tableNumber}
                  onChange={(e) =>
                    setFilters({ ...filters, tableNumber: e.target.value })
                  }
                  placeholder="Table No"
                  size="small"
                />
              </Grid>

              <Grid item xs={12} sm={6} md={2}>
                <FormControl fullWidth size="small">
                  <InputLabel>Status</InputLabel>
                  <Select
                    value={filters.status}
                    label="Status"
                    onChange={(e) =>
                      setFilters({ ...filters, status: e.target.value })
                    }
                  >
                    <MenuItem value="">All</MenuItem>
                    <MenuItem value="pending">Pending</MenuItem>
                    <MenuItem value="preparing">Preparing</MenuItem>
                    <MenuItem value="completed">Completed</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6} md={2}>
                <TextField
                  fullWidth
                  label="From Date"
                  type="date"
                  value={filters.fromDate}
                  onChange={(e) =>
                    setFilters({ ...filters, fromDate: e.target.value })
                  }
                  InputLabelProps={{ shrink: true }}
                  size="small"
                />
              </Grid>

              <Grid item xs={12} sm={6} md={2}>
                <TextField
                  fullWidth
                  label="To Date"
                  type="date"
                  value={filters.toDate}
                  onChange={(e) =>
                    setFilters({ ...filters, toDate: e.target.value })
                  }
                  InputLabelProps={{ shrink: true }}
                  size="small"
                />
              </Grid>

              <Grid item xs={12} sm={6} md={1}>
                <Button
                  fullWidth
                  variant="contained"
                  onClick={handleApplyFilters}
                  sx={{
                    height: "40px",
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "white",
                    borderRadius: 2,
                    boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
                    textTransform: "none",
                    "&:hover": {
                      background:
                        "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                    },
                  }}
                >
                  Apply
                </Button>
              </Grid>

              <Grid item xs={12} sm={6} md={1}>
                <Tooltip title="Refresh">
                  <Button
                    fullWidth
                    variant="contained"
                    onClick={() => {
                      setFilters({
                        orderId: "",
                        tableNumber: "",
                        status: "",
                        fromDate: "",
                        toDate: "",
                      });
                      fetchOrders();
                    }}
                    sx={{
                      height: "40px",
                      background:
                        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      color: "white",
                      borderRadius: 2,
                      boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
                      "&:hover": {
                        background:
                          "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                      },
                    }}
                  >
                    <FaSync style={{ fontSize: "16px" }} />
                  </Button>
                </Tooltip>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Fade>

      {/* Orders Table */}
      <Zoom in timeout={600}>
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
          {/* ✅ Centered Loader */}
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

          {/* ✅ Scrollable Wrapper for Mobile */}
          <Box
            sx={{
              overflowX: "auto",
              width: "100%",
              "&::-webkit-scrollbar": {
                height: "0px",
              },
              "&::-webkit-scrollbar-thumb": {
                background: "linear-gradient(135deg, #16a34a 0%, #22c55e 100%)",
                borderRadius: "20px",
              },
              "&::-webkit-scrollbar-track": {
                backgroundColor: "rgba(240,240,240,0.4)",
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
                      <TableRestaurant sx={{ mr: 1 }} />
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
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <FaUtensils style={{ marginRight: 8 }} />
                      Items
                    </Box>
                  </TableCell>
                  <TableCell
                    sx={{
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "1rem",
                    }}
                  >
                    Grand Total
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
                      Date & Time
                    </Box>
                  </TableCell>

                  <TableCell
                    sx={{
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "1rem",
                      textAlign: "center",
                    }}
                  >
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {tableLoading ? (
                  Array.from(new Array(rowsPerPage)).map((_, index) => (
                    <TableRow key={index}>
                      <TableCell
                        colSpan={6}
                        sx={{ textAlign: "center", py: 3 }}
                      >
                        <CircularProgress size={24} />
                        <Typography variant="body2" sx={{ mt: 1 }}>
                          Loading orders...
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))
                ) : filteredOrders.length > 0 ? (
                  filteredOrders
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((order) => (
                      <TableRow
                        key={order.id}
                        sx={{
                          transition: "all 0.3s ease",
                          "&:hover": {
                            background:
                              "linear-gradient(90deg, rgba(102,126,234,0.05) 0%, rgba(118,75,162,0.05) 100%)",
                            transform: "translateY(-1px)",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                          },
                        }}
                      >
                        <TableCell>
                          <Box sx={{ display: "flex", alignItems: "center" }}>
                            <Avatar
                              sx={{
                                bgcolor: "primary.main",
                                mr: 2,
                                width: 40,
                                height: 40,
                              }}
                            >
                              <FaShoppingCart size={18} />
                            </Avatar>
                            <Typography variant="subtitle1" fontWeight="bold">
                              #{order.id}
                            </Typography>
                          </Box>
                        </TableCell>

                        <TableCell>
                          <Chip
                            label={getTableNumber(order.tableId)}
                            sx={{
                              fontWeight: "bold",
                              background:
                                "linear-gradient(135deg, #388e3c 0%, #4caf50 100%)",
                              color: "#fff",
                              px: 1.5,
                              py: 0.5,
                            }}
                          />
                        </TableCell>

                        {/* ✅ Order Items */}
                        <TableCell sx={{ width: "450px" }}>
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              gap: 0.6,
                              background: "rgba(102,126,234,0.05)",
                              borderRadius: 2,
                              p: 1.2,
                              boxShadow: "inset 0 0 4px rgba(102,126,234,0.15)",
                            }}
                          >
                            {order.orderItems.map((item, index) => {
                              const grandTotal = (
                                parseFloat(item.price) *
                                parseFloat(item.quantity)
                              ).toFixed(2);
                              return (
                                <Box
                                  key={index}
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    borderBottom:
                                      index !== order.orderItems.length - 1
                                        ? "1px dashed rgba(0,0,0,0.1)"
                                        : "none",
                                    pb: 0.8,
                                    px: 0.5,
                                  }}
                                >
                                  <Typography
                                    variant="body2"
                                    sx={{ fontWeight: 500 }}
                                  >
                                    {getMenuName(item.menuId)}
                                  </Typography>
                                  <Typography
                                    variant="body2"
                                    sx={{ color: "#16a34a", fontWeight: 600 }}
                                  >
                                    Rs {item.price}
                                  </Typography>
                                  <Typography
                                    variant="body2"
                                    sx={{ color: "#764ba2", fontWeight: 700 }}
                                  >
                                    × {item.quantity}
                                  </Typography>
                                  <Typography
                                    variant="body2"
                                    sx={{ color: "#2563eb", fontWeight: 700 }}
                                  >
                                    = Rs {grandTotal}
                                  </Typography>
                                </Box>
                              );
                            })}
                          </Box>
                        </TableCell>

                        <TableCell>
                          <Typography variant="h6" fontWeight="bold">
                            Rs {order.totalAmount}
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
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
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
                        <TableCell sx={{ textAlign: "center" }}>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              gap: 1,
                            }}
                          >
                            <Tooltip title="Preview Invoice">
                              <Button
                                variant="contained"
                                className="!bg-white !text-green-600 hover:!bg-green-600 hover:!text-white !shadow-none"
                                onClick={() => handlePreview(order)}
                              >
                                <FaEye className="w-5 h-5" />
                              </Button>
                            </Tooltip>
                            <Tooltip title="Edit Order">
                              <Button
                                variant="contained"
                                className="!bg-white !text-blue-600 hover:!bg-blue-600 hover:!text-white !shadow-none"
                                onClick={() => handleOpen(order)}
                              >
                                <FaRegEdit className="w-5 h-5" />
                              </Button>
                            </Tooltip>
                            <Tooltip title="Delete Order">
                              <Button
                                variant="contained"
                                className="!bg-white !text-red-600 hover:!bg-red-600 hover:!text-white !shadow-none"
                                onClick={() => handleDelete(order.id)}
                              >
                                <MdDelete className="w-5 h-5" />
                              </Button>
                            </Tooltip>
                            <Tooltip title="Print Order">
                              <Button
                                variant="contained"
                                className="!bg-white !text-purple-600 hover:!bg-purple-600 hover:!text-white !shadow-none"
                                onClick={() => handlePrint(order)}
                              >
                                <FaPrint className="w-5 h-5" />
                              </Button>
                            </Tooltip>
                            <Tooltip title="Download PDF">
                              <Button
                                variant="contained"
                                className="!bg-white !text-orange-600 hover:!bg-orange-600 hover:!text-white !shadow-none"
                                onClick={() => handleDownloadPDF(order)}
                              >
                                <FaFilePdf className="w-5 h-5" />
                              </Button>
                            </Tooltip>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} sx={{ textAlign: "center", py: 8 }}>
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

          {/* ✅ Pagination Section */}
          <TablePagination
            component="div"
            count={filteredOrders.length}
            page={page}
            onPageChange={(event, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(event) => {
              setRowsPerPage(parseInt(event.target.value, 10));
              setPage(0);
            }}
            rowsPerPageOptions={[10, 20, 50, 100]}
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
        </TableContainer>
      </Zoom>

      {/* Preview Dialog */}
      <Dialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle
          sx={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <FaEye style={{ marginRight: 12 }} />
            Order Invoice Preview - #{selectedOrder?.id}
          </Box>
        </DialogTitle>
        <DialogContent>
          {selectedOrder && (
            <Box sx={{ mt: 2 }}>
              <div
                dangerouslySetInnerHTML={{
                  __html: generateInvoiceContent(selectedOrder),
                }}
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setPreviewOpen(false)}>Close</Button>
          <Button
            variant="contained"
            onClick={() => selectedOrder && handlePrint(selectedOrder)}
            startIcon={<FaPrint />}
          >
            Print
          </Button>
          <Button
            variant="contained"
            onClick={() => selectedOrder && handleDownloadPDF(selectedOrder)}
            startIcon={<FaFilePdf />}
            sx={{
              background: "linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)",
            }}
          >
            Download PDF
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 3 },
        }}
      >
        <DialogTitle
          sx={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <FaClipboardList style={{ marginRight: 12 }} />
            {editingOrder ? "Edit Order" : "Create New Order"}
          </Box>
        </DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent sx={{ pt: 3 }}>
            <Grid container spacing={3}>
              {/* Table Selection */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Select Table</InputLabel>
                  <Select
                    value={formData.tableId}
                    label="Select Table"
                    onChange={(e) =>
                      setFormData({ ...formData, tableId: e.target.value })
                    }
                    required
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                      },
                    }}
                  >
                    {tables.map((table) => (
                      <MenuItem key={table.id} value={table.id}>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            width: "100%",
                          }}
                        >
                          <span>Table {table.tableNumber}</span>
                          <Chip
                            label={table.isOccupied ? "Occupied" : "Available"}
                            size="small"
                            color={table.isOccupied ? "error" : "success"}
                          />
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* Status Selection */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Order Status</InputLabel>
                  <Select
                    value={formData.status}
                    label="Order Status"
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                      },
                    }}
                  >
                    <MenuItem value="pending">
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        <FaClock style={{ marginRight: 8, color: "#FF9800" }} />
                        Pending
                      </Box>
                    </MenuItem>
                    <MenuItem value="preparing">
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        <FaFire style={{ marginRight: 8, color: "#2196F3" }} />
                        Preparing
                      </Box>
                    </MenuItem>
                    <MenuItem value="completed">
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        <FaCheckCircle
                          style={{ marginRight: 8, color: "#4CAF50" }}
                        />
                        Completed
                      </Box>
                    </MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              {/* Order Items */}
              <Grid item xs={12}>
                <Typography
                  variant="h6"
                  sx={{ mb: 2, display: "flex", alignItems: "center" }}
                >
                  <GiKnifeFork style={{ marginRight: 8 }} />
                  Order Items
                </Typography>
                <Divider sx={{ mb: 2 }} />

                {orderItems.map((item, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: "flex",
                      gap: 2,
                      mb: 2,
                      alignItems: "center",
                    }}
                  >
                    <FormControl fullWidth>
                      <InputLabel>Select Item</InputLabel>
                      <Select
                        value={item.menuId}
                        label="Select Item"
                        onChange={(e) =>
                          updateOrderItem(index, "menuId", e.target.value)
                        }
                        required
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: 2,
                          },
                        }}
                      >
                        {menus.map((menu) => (
                          <MenuItem key={menu.id} value={menu.id}>
                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                width: "100%",
                              }}
                            >
                              <span>{menu.name}</span>
                              <span>{menu.price}</span>
                            </Box>
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>

                    <TextField
                      label="Qty"
                      type="number"
                      value={item.quantity}
                      onChange={(e) =>
                        updateOrderItem(index, "quantity", e.target.value)
                      }
                      inputProps={{ min: 1 }}
                      sx={{ width: 100 }}
                      required
                    />

                    <Tooltip title="Remove Item">
                      <IconButton
                        onClick={() => removeOrderItem(index)}
                        color="error"
                        disabled={orderItems.length === 1}
                        sx={{
                          backgroundColor: "#fff",
                          color: "#dc2626", // Tailwind red-600
                          borderRadius: "8px",
                          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                          transition: "all 0.3s ease",
                          width: 40,
                          height: 40,
                          "&:hover": {
                            backgroundColor: "#dc2626",
                            color: "#fff",
                            boxShadow: "0 2px 8px rgba(220,38,38,0.3)",
                          },
                          "&:disabled": {
                            backgroundColor: "#f3f4f6",
                            color: "#9ca3af",
                            boxShadow: "none",
                          },
                        }}
                      >
                        <FaTrash size={18} />
                      </IconButton>
                    </Tooltip>
                  </Box>
                ))}

                <Button
                  onClick={addOrderItem}
                  startIcon={<FaPlus />}
                  variant="outlined"
                  sx={{ mb: 2, borderRadius: 2 }}
                >
                  Add Another Item
                </Button>
              </Grid>

              {/* Total Amount */}
              <Grid item xs={12}>
                <Card
                  sx={{
                    p: 2,
                    background:
                      "linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)",
                    borderRadius: 2,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography variant="h5" fontWeight="bold">
                      Total Amount:
                    </Typography>
                    <Typography variant="h4" fontWeight="bold">
                      <span style={{ fontSize: "1.5rem", marginRight: "6px" }}>
                        RS
                      </span>
                      {calculateTotal()}
                    </Typography>
                  </Box>
                </Card>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button
              variant="contained"
              onClick={handleClose}
              sx={{
                borderRadius: 2,
                px: 3,
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              sx={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                borderRadius: 2,
                px: 3,
                "&:hover": {
                  background:
                    "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                },
              }}
            >
              {loading
                ? "Processing..."
                : editingOrder
                ? "Update Order"
                : "Create Order"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default AddOrder;
