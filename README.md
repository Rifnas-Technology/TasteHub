# 🍔 TasteHub

> A Modern, Static Food Delivery Web Application

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E)

## 📖 Overview

**TasteHub** is a responsive, multi-page frontend web application designed for a food delivery service. Built entirely with vanilla web technologies, it focuses on providing a clean, vibrant user interface alongside practical client-side features like a shopping cart and dynamic menu filtering.

No complex build tools, frameworks, or bundlers are required—just open and browse!

---

## ✨ Key Features

- **🛒 Fully Functional Client-Side Cart**: Items added from the menu are saved locally using the browser's `localStorage`. The cart persists across different pages, tracks quantities, and calculates subtotals with delivery fees.
- **🔍 Dynamic Menu Filtering**: Easily browse food categories. URL query parameters (e.g., `?category=pizza`) automatically trigger the correct filters when navigating from the home page.
- **📱 Responsive Design**: Built with CSS Flexbox and Grid, the layout gracefully adapts to desktops, tablets, and mobile devices, including a dedicated mobile hamburger menu.
- **🎨 Modern UI Aesthetics**: Utilizes a vibrant primary color palette, rounded borders, soft drop shadows, and smooth micro-animations on hover to create a premium, interactive feel.
- **💬 Review Carousel**: A lightweight, custom-built JavaScript carousel for displaying customer testimonials on the homepage.

---

## 🛠️ Technology Stack

- **Markup**: Semantic `HTML5`
- **Styling**: Vanilla `CSS3` (utilizing CSS variables for global theming, Flexbox, and Grid)
- **Logic**: Vanilla `JavaScript (ES6)`
- **Typography & Icons**: `Google Fonts` (Poppins), `FontAwesome`, and `Google Material Icons`

---

## 📂 Project Structure

```text
TasteHub/
├── css/                  # Stylesheets
│   ├── styles.css        # Global CSS variables, utility classes, and layout
│   └── ...               # Page-specific CSS (cart.css, menu.css, etc.)
├── js/                   # JavaScript logic
│   ├── script.js         # Global functionality, cart state, review carousel
│   ├── cart.js           # Logic for the cart page (totals, modifications)
│   ├── menu.js           # URL parsing for category filtering
│   └── mobile.js         # Mobile navigation toggle logic
├── images/               # General UI static assets
├── menu_images/          # Product images for the menu
├── our_team/             # Team member portraits
└── *.html                # Entry pages (index, menu, cart, service, etc.)
```

---

## 🚀 Getting Started

Since TasteHub is a static website, getting it up and running is incredibly simple:

1. **Clone or Download** this repository/folder to your local machine.
2. **Open the project**: Simply double-click on `index.html` to open it in your default web browser.
3. **Alternatively (Recommended)**: Use a local server like the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension in VS Code to view the site. This ensures all assets and scripts load correctly over `http://` instead of `file://`.

---

*Designed with ❤️ to fill your tummy with delicious food and fast delivery.*
