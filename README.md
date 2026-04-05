Live demo - https://madhura-narkhede-zorvyn-frontend-in.vercel.app/
During login process = 
Password for admin - admin123
Password for viewer - viewer123

# Madhura-Narkhede-Zorvyn-Frontend-Intern-Assesment-
# 💼 Finance Dashboard UI

## 📌 Overview

This project is a **frontend financial dashboard** built as part of a frontend internship screening assignment. It simulates a real-world interface where users can track financial activity, explore transactions, and gain insights — all handled entirely on the frontend without any backend.

The focus of this project is on **clean UI design, structured components, and effective state management** using React.



## 🎯 Objective

The goal of this assignment was to demonstrate my ability to:

* Design a **clean and intuitive dashboard UI**
* Structure applications using **reusable components**
* Manage data effectively using **React state**
* Simulate real-world features like **role-based access control**
* Build interactive features without backend dependency



## 🚀 Features

### 📊 Dashboard

The dashboard provides a financial overview with:

* Net Worth, Income, and Expenses (computed from transactions)
* Time-based visualization (custom SVG sparkline)
* Category-based breakdown (custom SVG donut chart)
* Recent transactions and top spending insights



### 💳 Transactions

A detailed transaction management interface including:

* Date, time, category, amount, and status
* Search and filtering (Income / Expense / Pending)
* Admin-only **Add Transaction** functionality
* Dynamic updates reflected across the dashboard


### 🔐 Role-Based UI

Frontend-simulated roles:

* **Admin** → Can add transactions and configure settings
* **Viewer** → Read-only access

UI behavior changes based on role, demonstrating RBAC logic using React state.



### ⭐ Highlighted Features

* 🔔 **Notification & Alert System**

  * Triggered based on configurable financial thresholds
  * Displays real-time alert popups with severity levels
  * Includes unread notification count

* ➕ **Add Transaction (Dynamic Interaction)**

  * Modal-based input form
  * Updates all KPIs instantly
  * Single source of truth using transaction state

* 🌙 **Dark Mode**

  * Full theme system using design tokens
  * Smooth UI switching without external libraries



## ⚙️ Tech Stack

* React (JavaScript)
* Vite
* Custom inline styling (no Tailwind / CSS frameworks)
* Pure SVG for charts (no chart libraries)
* Frontend-only state management (no backend, no Redux)



## 💡 Key Highlights

* No external libraries — fully custom implementation
* All data derived from a single transaction state
* Clean, scalable architecture using React
* Focus on UX, interaction design, and clarity
