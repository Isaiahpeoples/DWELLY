<p align="center">
  <img src="https://online-project-images.s3.us-east-2.amazonaws.com/dwelly/DWELLY+transparent.png" height="55%" width="55%" alt="DWELLY Logo"/>
</p>

<div align="center" id="toc">
  <ul style="list-style: none">
	<summary>
  	<h1>🪑 DWELLY 🪑</h1>
	</summary>
  </ul>
</div>

<div align="center">

[![Version](https://img.shields.io/badge/version-5.0.0-beige.svg)](https://github.com/Isaiahpeoples/DWELLY)
[![Built With](https://img.shields.io/badge/Built_with-React_&_Vite-beige)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Styled_with-TailwindCSS-beige)](https://tailwindcss.com/)
[![DaisyUI](https://img.shields.io/badge/UI-DaisyUI-beige)](https://daisyui.com/)
[![State](https://img.shields.io/badge/State-Redux_Toolkit-beige)](https://redux-toolkit.js.org/)
[![Data](https://img.shields.io/badge/Server_State-React_Query-beige)](https://tanstack.com/query)
[![Live](https://img.shields.io/badge/Live-Demo-brightgreen)](https://dwelly-alpha.vercel.app/)

</div>
<br/>

## 🛋️ Project Overview

**DWELLY** is a modern and responsive e-commerce platform for browsing premium furniture. Built using **React** and **VITE**, styled with **Tailwind CSS** and **DaisyUI**, and powered by tools like **Redux Toolkit**, **Axios**, and **React Query** for robust data and state management.

<br/>

## 🚀 Technologies Used

| Technology          	| Description                                                        	|
|-------------------------|------------------------------------------------------------------------|
| **React**           	| ⚛️ Builds reusable and interactive UI components.                 	|
| **VITE**            	| ⚡ Ultra-fast build tool for frontend development.                 	|
| **Tailwind CSS**    	| 🎨 Utility-first framework for responsive design.                 	|
| **DaisyUI**         	| 🧩 Tailwind plugin for pre-styled UI components.                  	|
| **Redux Toolkit**   	| 🧠 Efficient state management and store configuration.            	|
| **React Query**     	| 🔄 Handles server-state and caching for API data.                 	|
| **Axios**           	| 🌐 Simplifies HTTP requests to external APIs.                     	|
| **React Router DOM**	| 🚦 Enables SPA routing and navigation.                            	|
| **Formspree**       	| 📬 Delivers contact messages. |
| **Vercel**          	| 🌐 Hosts the live demo.   	|

<br/>

## 📸 Project Screenshot

![DWELLY Website Preview](https://online-project-images.s3.us-east-2.amazonaws.com/dwelly/DWELLY-1.png)

*A clean and modern interface of the DWELLY furniture shop homepage.*

<br/>

## 📑 Key Features

- 🛍️ **Product Filtering** — Search, category, company, price, and free shipping
- ↕️ **Sorting** — A-Z, Z-A, high price, and low price
- 📄 **Pagination** — Smooth navigation across product pages
- 🪑 **Product Details** — Furniture descriptions, colors, and quantities from 1 to 20
- 🛒 **Cart** — Line totals, order totals, and a Browse products button when the cart is empty
- 🔐 **Login/Registration** — Account access, plus a labeled Guest User demo button
- 🧾 **Demo Checkout** — Name and address open already filled in
- 📦 **Orders** — Signed-in shoppers can review past orders
- 📬 **Contact** — Question form for a piece, a delivery, or an order
- 📱 **Responsive Layout** — A hamburger menu on small screens
- 🌗 **Theme Toggle** — Autumn and night color themes

<br/>

## 🗺️ Pages

| Page | What it does |
|------|----------------|
| [Home](https://dwelly-alpha.vercel.app/) | Hero, featured furniture, and a link to the catalog |
| Products | Filters, sorting, pagination, and product cards |
| Product | Description, colors, quantity, and Add to Bag |
| Cart | Line items, totals, and checkout after login |
| Checkout | Demo name and address, then Place Your Order |
| Orders | Order history for a signed-in shopper |
| About | The DWELLY story |
| Contact | Name, email, topic, and message form |
| Login / Register | Account forms with the navbar and footer |

Checkout is reached from **Proceed to Checkout** on the cart page.

<br/>

## 🧪 Try the Demo

1. Open Products, filter or sort the catalog, and add a piece to the bag.
2. Open the cart and choose **Please Login**.
3. On Login, use the **Guest User** button in the Test / demo box.
4. Return to the cart, choose **Proceed to Checkout**, and place the order. The name and address are already filled in.

| Field | Demo value |
|-------|------------|
| Guest login | **Guest User** button |
| Guest email | `test@test.com` |
| Guest password | `secret` |
| Checkout name | Demo Shopper |
| Checkout address | 100 Furniture Ave, Los Angeles, CA 90012 |

Checkout records the order with the store API. There is no card payment on this demo.

<br/>

## 🔧 Installation & Setup 🔧

Use **Node.js 26.x**.

1. **Clone the repository**:
```bash
git clone https://github.com/Isaiahpeoples/DWELLY.git
cd DWELLY
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start the development server**:
```bash
npm run dev
```

<br/>

## 📂 Project Structure 📂

- **src/pages**: Home, Products, Cart, Checkout, Orders, About, Contact, Login, and Register
- **src/components**: Navbar, footer, filters, cart, forms, and product UI
- **src/features**: Redux slices for the cart, user, and theme
- **src/utils**: API helpers, price formatting, and product descriptions
- **src/assets**: Hero images and static files
- **vercel.json**: Rewrites direct routes such as `/products` and `/login` to the app

<br/>

## 🌐 Live Demo

Check out the live version:  
👉 [DWELLY Live Demo](https://dwelly-alpha.vercel.app/)

<br/>

### ⭐️ Support ⭐️
If you found this project helpful or interesting, please give it a ⭐️! Your support helps to grow the project and boosts visibility. Thank you! 🛋️