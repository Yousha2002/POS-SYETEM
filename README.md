<div style="font-family: Arial, sans-serif; line-height: 1.6;">

<h1 align="center">🍽️ Restaurant POS System</h1>
<p align="center">
  <b>Full-Stack Point of Sale System</b><br/>
  React.js (Frontend) | Node.js + Express + MySQL (Backend)
</p>

<hr/>

<h2>📌 About Project</h2>
<p>
This is a complete <b>Restaurant Point of Sale (POS) System</b> designed for restaurant
counter staff. The system helps manage menu items, tables, orders, billing,
receipts, and sales reports in an easy and organized way.
</p>

<hr/>

<h2>🔄 Project Flow</h2>
<ol>
  <li>Counter staff gets <b>Email & Password</b></li>
  <li>User logs into the POS system</li>
  <li>Menu items are added and saved into the database</li>
  <li>Restaurant tables are added and stored in the database</li>
  <li>Customer places an order</li>
  <li>Staff selects table and menu items</li>
  <li>Order is created and saved</li>
  <li>After customer finishes dining:
    <ul>
      <li>Receipt is generated</li>
      <li>Receipt can be printed</li>
      <li>Receipt can be sent as PDF on WhatsApp</li>
    </ul>
  </li>
  <li>All sales data is stored for reports and future analysis</li>
</ol>

<hr/>

<h2>✨ Features</h2>

<h3>🔐 Authentication</h3>
<ul>
  <li>Email & Password login</li>
  <li>JWT based authentication</li>
  <li>Encrypted passwords using bcrypt</li>
</ul>

<h3>📋 Menu Management</h3>
<ul>
  <li>Add / update / delete menu items</li>
  <li>Menu stored securely in database</li>
</ul>

<h3>🪑 Table Management</h3>
<ul>
  <li>Add restaurant tables</li>
  <li>Assign orders to tables</li>
</ul>

<h3>🛒 Order Management</h3>
<ul>
  <li>Create orders by selecting table & menu</li>
  <li>Order data saved in real-time</li>
</ul>

<h3>🧾 Billing & Receipt</h3>
<ul>
  <li>Automatic receipt generation</li>
  <li>PDF receipt support</li>
  <li>Printable receipt (Mall-style POS)</li>
  <li>Send receipt on WhatsApp (PDF)</li>
</ul>

<h3>📊 Reports & Analytics</h3>
<ul>
  <li>Daily, weekly, monthly & yearly sales</li>
  <li>Graph-based sales analysis</li>
  <li>Complete history record</li>
</ul>

<hr/>

<h2>🛠️ Tech Stack</h2>

<h3>Frontend</h3>
<ul>
  <li>React.js (Vite)</li>
  <li>React Router DOM</li>
  <li>Axios</li>
  <li>Tailwind CSS</li>
  <li>Material UI</li>
  <li>Chart.js</li>
  <li>PDFMake</li>
</ul>

<h3>Backend</h3>
<ul>
  <li>Node.js</li>
  <li>Express.js</li>
  <li>MySQL</li>
  <li>Sequelize ORM</li>
  <li>JWT</li>
  <li>bcrypt</li>
</ul>

<hr/>

<h2>📁 Project Structure</h2>

<pre>
POS-System
│
├── frontend
│   ├── src
│   ├── package.json
│   └── vite.config.js
│
├── backend
│   ├── src
│   │   ├── server.js
│   │   ├── routes
│   │   ├── controllers
│   │   └── models
│   ├── package.json
│   └── .env
</pre>

<hr/>

<h2>⚙️ Installation</h2>

<h4>Clone Repository</h4>
<pre>
git clone https://github.com/your-username/pos-system.git
</pre>

<h4>Frontend</h4>
<pre>
cd frontend
npm install
npm run dev
</pre>

<h4>Backend</h4>
<pre>
cd backend
npm install
npm run dev
</pre>

<hr/>

<h2>🚀 Future Enhancements</h2>
<ul>
  <li>Role-based access (Admin / Staff)</li>
  <li>Inventory stock management</li>
  <li>Multi-branch restaurant support</li>
  <li>Cloud deployment</li>
</ul>

<hr/>

<h2>👨‍💻 Author</h2>
<p>
<b>Yousha Shakeel</b><br/>
Full-Stack / MERN Developer<br/>
Pakistan 🇵🇰
</p>

<hr/>

<p align="center">
⭐ If you like this project, don’t forget to give it a star!
</p>
<hr/>

<h2>🖼️ Application Screenshots</h2>

<!-- <h3>🔐 Login Screen</h3>
<p align="center">
<img 
  src="Frontend/public/ScreenShort/posDashboard.PNG" 
  width="90%" 
  style="border-radius:12px; box-shadow:0 10px 25px rgba(0,0,0,.25);" 
/>
</p> -->
<h3>Dashboard Screen</h3>
<p align="center">
<img 
  src="Frontend/public/ScreenShort/posDashboard.PNG" 
  width="90%" 
  style="border-radius:12px; box-shadow:0 10px 25px rgba(0,0,0,.25);" 
/>
</p>

<h3>📋 Menu Management</h3>
<p align="center">
<img 
  src="Frontend/public/ScreenShort/posMenu.PNG" 
  width="90%" 
  style="border-radius:12px; box-shadow:0 10px 25px rgba(0,0,0,.25);" 
/>
</p>

<h3>🧾 Order Management</h3>
<p align="center">
<img 
  src="Frontend/public/ScreenShort/posOrder.PNG" 
  width="90%" 
  style="border-radius:12px; box-shadow:0 10px 25px rgba(0,0,0,.25);" 
/>
</p>

<h3>🧾 Order Progress</h3>
<p align="center">
<img 
  src="Frontend/public/ScreenShort/posOrder2.PNG" 
  width="90%" 
  style="border-radius:12px; box-shadow:0 10px 25px rgba(0,0,0,.25);" 
/>
</p>

<h3>🧾 Completed Orders</h3>
<p align="center">
<img 
  src="Frontend/public/ScreenShort/posOrder3.PNG" 
  width="90%" 
  style="border-radius:12px; box-shadow:0 10px 25px rgba(0,0,0,.25);" 
/>
</p>

<h3>🪑 Table Management</h3>
<p align="center">
<img 
  src="Frontend/public/ScreenShort/posTable.PNG" 
  width="90%" 
  style="border-radius:12px; box-shadow:0 10px 25px rgba(0,0,0,.25);" 
/>
</p>

<h3>📊 Reports & Analytics</h3>
<p align="center">
<img 
  src="Frontend/public/ScreenShort/posReport.PNG" 
  width="90%" 
  style="border-radius:12px; box-shadow:0 10px 25px rgba(0,0,0,.25);" 
/>
</p>

</div>
