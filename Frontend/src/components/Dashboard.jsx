// // src/components/Dashboard.jsx
// import React, { useState } from "react";
// import { Outlet, useNavigate, useLocation } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import {
//   Box,
//   Drawer,
//   AppBar,
//   Toolbar,
//   Typography,
//   List,
//   ListItem,
//   ListItemIcon,
//   ListItemText,
//   IconButton,
//   Menu,
//   MenuItem,
//   Avatar,
//   Badge,
//   Chip,
//   Divider,
// } from "@mui/material";
// import {
//   Menu as MenuIcon,
//   RestaurantMenu as MenuIconItem,
//   TableRestaurant as TableIcon,
//   Receipt as OrderIcon,
//   Assessment as ReportIcon,
//   Logout as LogoutIcon,
//   AccountCircle,
//   Notifications,
//   Dashboard as DashboardIcon,
//   Settings,
// } from "@mui/icons-material";
// import {
//   FaUtensils,
//   FaChair,
//   FaClipboardList,
//   FaChartBar,
//   FaUserCircle,
//   FaBell,
//   FaCog,
//   FaHome,
// } from "react-icons/fa";
// import { SiBrandfolder } from "react-icons/si";

// const drawerWidth = 280;

// const menuItems = [
//   {
//     text: "Dashboard",
//     icon: <FaHome size={20} />,
//     path: "/dashboard",
//     badge: 0,
//   },
//   {
//     text: "Menu Management",
//     icon: <FaUtensils size={20} />,
//     path: "/dashboard/menu",
//     badge: 3,
//   },
//   {
//     text: "Table Management",
//     icon: <FaChair size={20} />,
//     path: "/dashboard/tables",
//     badge: 2,
//   },
//   {
//     text: "Order Management",
//     icon: <FaClipboardList size={20} />,
//     path: "/dashboard/orders",
//     badge: 5,
//   },
//   {
//     text: "Reports & Analytics",
//     icon: <FaChartBar size={20} />,
//     path: "/dashboard/reports",
//     badge: 0,
//   },
// ];

// const Dashboard = () => {
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [notifAnchorEl, setNotifAnchorEl] = useState(null);
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const handleDrawerToggle = () => {
//     setMobileOpen(!mobileOpen);
//   };

//   const handleProfileMenu = (event) => {
//     setAnchorEl(event.currentTarget);
//   };

//   const handleNotifMenu = (event) => {
//     setNotifAnchorEl(event.currentTarget);
//   };

//   const handleClose = () => {
//     setAnchorEl(null);
//     setNotifAnchorEl(null);
//   };

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//     handleClose();
//   };

//   const drawer = (
//     <Box
//       sx={{
//         background: "linear-gradient(180deg, #667eea 0%, #764ba2 100%)",
//         height: "100%",
//         color: "white",
//       }}
//     >
//       {/* Brand Header */}
//       <Toolbar
//         sx={{
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           flexDirection: "column",
//           py: 3,
//           borderBottom: "1px solid rgba(255,255,255,0.1)",
//         }}
//       >
//         <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>

//           <FaUtensils size={24} style={{ marginRight: 12 }} />
//         </Box>
//         <Typography variant="h6" fontWeight="bold" sx={{ textAlign: "center" }}>
//            Yousha Restaurant
//         </Typography>
//         <Chip
//           label="Admin Panel"
//           size="small"
//           sx={{
//             mt: 1,
//             background: "rgba(255,255,255,0.2)",
//             color: "white",
//             fontWeight: "bold",
//           }}
//         />
//       </Toolbar>

//       {/* Navigation Menu */}
//       <List sx={{ px: 2, mt: 2 }}>
//         {menuItems.map((item, index) => (
//           <ListItem
//             button
//             key={item.text}
//             selected={location.pathname === item.path}
//             onClick={() => navigate(item.path)}
//             sx={{
//               mb: 1,
//               borderRadius: 3,
//               transition: "all 0.3s ease",
//               "&:hover": {
//                 background: "rgba(255,255,255,0.15)",
//                 transform: "translateX(5px)",
//               },
//               "&.Mui-selected": {
//                 background: "rgba(255,255,255,0.2)",
//                 boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//                 "&:hover": {
//                   background: "rgba(255,255,255,0.25)",
//                 },
//               },
//             }}
//           >
//             <ListItemIcon sx={{ color: "white", minWidth: 40 }}>
//               {item.badge > 0 ? (
//                 <Badge badgeContent={item.badge} color="error" variant="dot">
//                   {item.icon}
//                 </Badge>
//               ) : (
//                 item.icon
//               )}
//             </ListItemIcon>
//             <ListItemText
//               primary={item.text}
//               primaryTypographyProps={{
//                 fontWeight: location.pathname === item.path ? "bold" : "normal",
//               }}
//             />
//           </ListItem>
//         ))}
//       </List>

//       {/* User Info Footer */}
//       <Box
//         sx={{
//           position: "absolute",
//           bottom: 0,
//           left: 0,
//           right: 0,
//           p: 2,
//           background: "rgba(0,0,0,0.1)",
//           borderTop: "1px solid rgba(255,255,255,0.1)",
//         }}
//       >
//         <Box sx={{ display: "flex", alignItems: "center" }}>
//           <Avatar sx={{ width: 40, height: 40, mr: 2 }}>
//             <FaUserCircle size={24} />
//           </Avatar>
//           <Box>
//             <Typography variant="body2" fontWeight="bold">
//               {user?.name || "Admin User"}
//             </Typography>
//             <Typography variant="caption" sx={{ opacity: 0.8 }}>
//               Administrator
//             </Typography>
//           </Box>
//         </Box>
//       </Box>
//     </Box>
//   );

//   return (
//     <Box sx={{ display: "flex", minHeight: "100vh", background: "#f5f7fb" }}>
//       {/* App Bar */}
//       <AppBar
//         position="fixed"
//         sx={{
//           width: { sm: `calc(100% - ${drawerWidth}px)` },
//           ml: { sm: `${drawerWidth}px` },
//           background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
//           boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
//           backdropFilter: "blur(10px)",
//         }}
//       >
//         <Toolbar>
//           <IconButton
//             color="inherit"
//             aria-label="open drawer"
//             edge="start"
//             onClick={handleDrawerToggle}
//             sx={{ mr: 2, display: { sm: "none" } }}
//           >
//             <MenuIcon />
//           </IconButton>

//           <Typography
//             variant="h6"
//             noWrap
//             component="div"
//             sx={{
//               flexGrow: 1,
//               fontWeight: "bold",
//               fontSize: "1.3rem",
//             }}
//           >
//             {menuItems.find((item) => item.path === location.pathname)?.text ||
//               "Dashboard Overview"}
//           </Typography>

//           {/* Profile Menu */}
//           <IconButton
//             size="large"
//             aria-label="account of current user"
//             aria-controls="menu-appbar"
//             aria-haspopup="true"
//             onClick={handleProfileMenu}
//             color="inherit"
//             sx={{
//               background: "rgba(255,255,255,0.1)",
//               "&:hover": {
//                 background: "rgba(255,255,255,0.2)",
//               },
//             }}
//           >
//             <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//               <Avatar sx={{ width: 32, height: 32 }}>
//                 <FaUserCircle size={18} />
//               </Avatar>
//               <Typography
//                 variant="body2"
//                 sx={{ display: { xs: "none", md: "block" } }}
//               >
//                 {user?.name?.split(" ")[0] || "Admin"}
//               </Typography>
//             </Box>
//           </IconButton>

//           {/* Profile Dropdown Menu */}
//           <Menu
//             id="menu-appbar"
//             anchorEl={anchorEl}
//             anchorOrigin={{
//               vertical: "bottom",
//               horizontal: "right",
//             }}
//             keepMounted
//             transformOrigin={{
//               vertical: "top",
//               horizontal: "right",
//             }}
//             open={Boolean(anchorEl)}
//             onClose={handleClose}
//             sx={{
//               "& .MuiPaper-root": {
//                 borderRadius: 3,
//                 boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
//                 mt: 1.5,
//                 minWidth: 200,
//               },
//             }}
//           >

//             <Divider />
//             <MenuItem onClick={handleLogout} sx={{ color: "error.main" }}>
//               <ListItemIcon>
//                 <LogoutIcon fontSize="small" color="error" />
//               </ListItemIcon>
//               Logout
//             </MenuItem>
//           </Menu>

//         </Toolbar>
//       </AppBar>

//       {/* Sidebar Drawer */}
//       <Box
//         component="nav"
//         sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
//       >
//         <Drawer
//           variant="temporary"
//           open={mobileOpen}
//           onClose={handleDrawerToggle}
//           ModalProps={{
//             keepMounted: true,
//           }}
//           sx={{
//             display: { xs: "block", sm: "none" },
//             "& .MuiDrawer-paper": {
//               boxSizing: "border-box",
//               width: drawerWidth,
//             },
//           }}
//         >
//           {drawer}
//         </Drawer>
//         <Drawer
//           variant="permanent"
//           sx={{
//             display: { xs: "none", sm: "block" },
//             "& .MuiDrawer-paper": {
//               boxSizing: "border-box",
//               width: drawerWidth,
//               border: "none",
//               boxShadow: "4px 0 20px rgba(0,0,0,0.1)",
//             },
//           }}
//           open
//         >
//           {drawer}
//         </Drawer>
//       </Box>

//       {/* Main Content */}
//       <Box
//         component="main"
//         sx={{
//           flexGrow: 1,
//           p: 3,
//           width: { sm: `calc(100% - ${drawerWidth}px)` },
//           background: "#f5f7fb",
//           minHeight: "100vh",
//         }}
//       >
//         <Toolbar />
//         <Box
//           sx={{
//             background: "white",
//             borderRadius: 3,
//             boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
//             minHeight: "calc(100vh - 100px)",
//             p: 3,
//           }}
//         >
//           <Outlet />
//         </Box>
//       </Box>
//     </Box>
//   );
// };

// export default Dashboard;

// src/components/Dashboard.jsx
import React, { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Badge,
  Chip,
  Divider,
  Collapse,
  Tooltip,
} from "@mui/material";
import {
  Menu as MenuIcon,
  RestaurantMenu as MenuIconItem,
  TableRestaurant as TableIcon,
  Receipt as OrderIcon,
  Assessment as ReportIcon,
  Logout as LogoutIcon,
  AccountCircle,
  Notifications,
  Dashboard as DashboardIcon,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "@mui/icons-material";
import {
  FaUtensils,
  FaChair,
  FaClipboardList,
  FaChartBar,
  FaUserCircle,
  FaBell,
  FaCog,
  FaHome,
} from "react-icons/fa";
import { SiBrandfolder } from "react-icons/si";

const drawerWidth = 280;
const collapsedDrawerWidth = 80;

const menuItems = [
  {
    text: "Dashboard",
    icon: <FaHome size={20} />,
    path: "/dashboard",
    badge: 0,
  },
  {
    text: "Menu Management",
    icon: <FaUtensils size={20} />,
    path: "/dashboard/menu",
    badge: 0,
  },
  {
    text: "Table Management",
    icon: <FaChair size={20} />,
    path: "/dashboard/tables",
    badge: 0,
  },
  {
    text: "Order Management",
    icon: <FaClipboardList size={20} />,
    path: "/dashboard/orders",
    badge: 0,
  },
  {
    text: "Reports & Analytics",
    icon: <FaChartBar size={20} />,
    path: "/dashboard/reports",
    badge: 0,
  },
];

const Dashboard = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [notifAnchorEl, setNotifAnchorEl] = useState(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleProfileMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleNotifMenu = (event) => {
    setNotifAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setNotifAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
    handleClose();
  };

  const drawer = (
    <Box
      sx={{
        background: "linear-gradient(180deg, #667eea 0%, #764ba2 100%)",
        height: "100%",
        color: "white",
        position: "relative",
        transition: "all 0.3s ease",
      }}
    >
      {/* Brand Header */}
      <Toolbar
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: sidebarOpen ? "center" : "flex-start",
          flexDirection: "column",
          py: 3,
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          px: sidebarOpen ? 2 : 1,
          transition: "all 0.3s ease",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            mb: 1,
            justifyContent: sidebarOpen ? "center" : "flex-start",
            width: "100%",
          }}
        >
          <FaUtensils size={24} style={{ marginRight: sidebarOpen ? 12 : 0 }} />
          <Collapse in={sidebarOpen} orientation="horizontal">
            <Typography
              variant="h6"
              fontWeight="bold"
              sx={{
                textAlign: "center",
                whiteSpace: "nowrap",
              }}
            >
              Yousha Restaurant
            </Typography>
          </Collapse>
        </Box>
        <Collapse in={sidebarOpen} orientation="horizontal">
          <Chip
            label="Admin Panel"
            size="small"
            sx={{
              mt: 1,
              background: "rgba(255,255,255,0.2)",
              color: "white",
              fontWeight: "bold",
            }}
          />
        </Collapse>
      </Toolbar>

      {/* Navigation Menu */}
      <List sx={{ px: sidebarOpen ? 2 : 1, mt: 2 }}>
        {menuItems.map((item, index) => (
          <Tooltip
            title={!sidebarOpen ? item.text : ""}
            placement="right"
            key={item.text}
          >
            <ListItem
              button
              selected={location.pathname === item.path}
              onClick={() => navigate(item.path)}
              sx={{
                mb: 1,
                borderRadius: 3,
                transition: "all 0.3s ease",
                justifyContent: sidebarOpen ? "flex-start" : "center",
                minHeight: 48,
                px: sidebarOpen ? 2 : 1,
                "&:hover": {
                  background: "rgba(255,255,255,0.15)",
                  transform: sidebarOpen ? "translateX(5px)" : "scale(1.05)",
                },
                "&.Mui-selected": {
                  background: "rgba(255,255,255,0.2)",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  "&:hover": {
                    background: "rgba(255,255,255,0.25)",
                  },
                },
              }}
            >
              <ListItemIcon
                sx={{
                  color: "white",
                  minWidth: sidebarOpen ? 40 : "auto",
                  mr: sidebarOpen ? 2 : 0,
                  justifyContent: "center",
                }}
              >
                {item.badge > 0 ? (
                  <Badge
                    badgeContent={sidebarOpen ? item.badge : 0}
                    color="error"
                    variant="dot"
                  >
                    {item.icon}
                  </Badge>
                ) : (
                  item.icon
                )}
              </ListItemIcon>
              <Collapse in={sidebarOpen} orientation="horizontal">
                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{
                    fontWeight:
                      location.pathname === item.path ? "bold" : "normal",
                    fontSize: "0.9rem",
                    noWrap: true,
                  }}
                />
              </Collapse>
            </ListItem>
          </Tooltip>
        ))}
      </List>

      {/* Toggle Button */}
      {/* <Box
        sx={{
          position: "absolute",
          bottom: 80,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <IconButton
          onClick={handleSidebarToggle}
          sx={{
            color: "white",
            background: "rgba(255,255,255,0.1)",
            "&:hover": {
              background: "rgba(255,255,255,0.2)",
            },
          }}
        >
          {sidebarOpen ? <ChevronLeft /> : <ChevronRight />}
        </IconButton>
      </Box> */}

      {/* User Info Footer */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          p: sidebarOpen ? 2 : 1,
          background: "rgba(0,0,0,0.1)",
          borderTop: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: sidebarOpen ? "flex-start" : "center",
          }}
        >
          <Avatar
            sx={{
              width: 40,
              height: 40,
              mr: sidebarOpen ? 2 : 0,
            }}
          >
            <FaUserCircle size={24} />
          </Avatar>
          <Collapse in={sidebarOpen} orientation="horizontal">
            <Box>
              <Typography variant="body2" fontWeight="bold" noWrap>
                {user?.name || "Admin User"}
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.8 }}>
                Administrator
              </Typography>
            </Box>
          </Collapse>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", background: "#f5f7fb" }}>
      {/* App Bar */}
      <AppBar
        position="fixed"
        sx={{
          width: {
            sm: `calc(100% - ${
              sidebarOpen ? drawerWidth : collapsedDrawerWidth
            }px)`,
          },
          ml: {
            sm: `${sidebarOpen ? drawerWidth : collapsedDrawerWidth}px`,
          },
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          backdropFilter: "blur(10px)",
          transition: "all 0.3s ease",
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>

          {/* Sidebar Toggle for Desktop */}
          <IconButton
            color="inherit"
            onClick={handleSidebarToggle}
            sx={{
              mr: 2,
              display: { xs: "none", sm: "flex" },
              background: "rgba(255,255,255,0.1)",
              "&:hover": {
                background: "rgba(255,255,255,0.2)",
              },
            }}
          >
            {sidebarOpen ? <ChevronLeft /> : <ChevronRight />}
          </IconButton>

          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{
              flexGrow: 1,
              fontWeight: "bold",
              fontSize: "1.3rem",
            }}
          >
            {menuItems.find((item) => item.path === location.pathname)?.text ||
              "Dashboard Overview"}
          </Typography>

          {/* Profile Menu */}
          <IconButton
            size="large"
            aria-label="account of current user"
            aria-controls="menu-appbar"
            aria-haspopup="true"
            onClick={handleProfileMenu}
            color="inherit"
            sx={{
              background: "rgba(255,255,255,0.1)",
              "&:hover": {
                background: "rgba(255,255,255,0.2)",
              },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Avatar sx={{ width: 32, height: 32 }}>
                <FaUserCircle size={18} />
              </Avatar>
              <Typography
                variant="body2"
                sx={{ display: { xs: "none", md: "block" } }}
              >
                {user?.name?.split(" ")[0] || "Admin"}
              </Typography>
            </Box>
          </IconButton>

          {/* Profile Dropdown Menu */}
          <Menu
            id="menu-appbar"
            anchorEl={anchorEl}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right",
            }}
            keepMounted
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            sx={{
              "& .MuiPaper-root": {
                borderRadius: 3,
                boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
                mt: 1.5,
                minWidth: 200,
              },
            }}
          >
            <Divider />
            <MenuItem onClick={handleLogout} sx={{ color: "error.main" }}>
              <ListItemIcon>
                <LogoutIcon fontSize="small" color="error" />
              </ListItemIcon>
              Logout
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Sidebar Drawer */}
      <Box
        component="nav"
        sx={{
          width: {
            sm: sidebarOpen ? drawerWidth : collapsedDrawerWidth,
          },
          flexShrink: { sm: 0 },
          transition: "width 0.3s ease",
        }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: sidebarOpen ? drawerWidth : collapsedDrawerWidth,
              border: "none",
              boxShadow: "4px 0 20px rgba(0,0,0,0.1)",
              transition: "width 0.3s ease, transform 0.3s ease",
              overflowX: "hidden",
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: {
            sm: `calc(100% - ${
              sidebarOpen ? drawerWidth : collapsedDrawerWidth
            }px)`,
          },
          background: "#f5f7fb",
          minHeight: "100vh",
          transition: "all 0.3s ease",
        }}
      >
        <Toolbar />
        <Box
          sx={{
            background: "white",
            borderRadius: 3,
            boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
            minHeight: "calc(100vh - 100px)",
            p: 3,
            transition: "all 0.3s ease",
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;
