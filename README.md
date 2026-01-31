# ShopAdmin - E-Commerce Admin Panel

A modern, responsive e-commerce admin dashboard built with pure HTML, CSS, and JavaScript. No frameworks required!

![ShopAdmin Dashboard](https://via.placeholder.com/800x400/4f46e5/ffffff?text=ShopAdmin+Dashboard)

## 🚀 Features

### Dashboard
- **Statistics Cards** - Revenue, Orders, Customers, Products with trend indicators
- **Sales Charts** - Interactive line chart showing sales overview with Chart.js
- **Order Status** - Doughnut chart displaying order distribution
- **Recent Orders** - Quick view of latest orders with status
- **Top Products** - Best-selling products list

### Product Management
- Full CRUD operations (Create, Read, Update, Delete)
- Product filtering by category and status
- Stock management with low stock alerts
- Image upload functionality
- Edit and delete modals

### Customer Management
- Customer segmentation (VIP, Regular, New)
- Customer statistics and spending tracking
- Detailed customer view modal
- Order history per customer

### Order Management
- Order lifecycle tracking (Pending, Processing, Completed, Cancelled)
- Payment method display
- Detailed order view with invoice
- Order status filtering

### Category Management
- Visual category cards with icons
- Product count per category
- Category status management

### Review Management
- Rating distribution visualization
- Review approval workflow
- Customer feedback display

### Settings
- **General** - Store information, currency, timezone
- **Payment** - Payment methods configuration
- **Shipping** - Shipping methods and rates
- **Notifications** - Email notification preferences
- **Admin Users** - User role management
- **Security** - Password and 2FA settings

### UI Components
A dedicated components page showcasing:
- Buttons (variants, sizes, states)
- Modals (sizes, types)
- Tables (basic, striped, with checkboxes)
- Forms (inputs, selects, toggles)
- Cards (stats, info)
- Badges (status, roles)
- Alerts (success, danger, warning, info)
- Loaders (spinners, skeleton)

## 📁 Project Structure

```
shopadmin/
├── index.html              # Main dashboard
├── products.html           # Product management
├── customers.html          # Customer management
├── orders.html             # Order management
├── categories.html         # Category management
├── reviews.html            # Review management
├── settings.html           # Settings page
├── components.html         # UI components showcase
├── css/
│   ├── style.css          # Main stylesheet
│   └── components.css     # Components page styles
├── js/
│   ├── main.js            # Main JavaScript
│   └── charts.js          # Chart.js configurations
├── README.md              # This file
└── CHANGELOG.md           # Version history
```

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Flexbox, Grid
- **JavaScript (ES6+)** - Vanilla JS, no frameworks
- **Chart.js** - Interactive charts
- **Font Awesome** - Icons

## 🚀 Getting Started

### Prerequisites
- Any modern web browser
- Local server (optional, for better experience)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/shopadmin.git
```

2. Navigate to the project directory:
```bash
cd shopadmin
```

3. Open `index.html` in your browser:
```bash
# Option 1: Direct open
open index.html

# Option 2: Using Python simple server
python -m http.server 8000
# Then visit http://localhost:8000

# Option 3: Using Node.js live-server
npx live-server
```

## 📱 Responsive Design

The admin panel is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🎨 Customization

### Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #4f46e5;
    --success-color: #10b981;
    --warning-color: #f59e0b;
    --danger-color: #ef4444;
    /* ... more variables */
}
```

### Charts
Modify chart data in `js/charts.js`:
```javascript
const salesChart = new Chart(ctx, {
    data: {
        // Your custom data here
    }
});
```

## 🔒 Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Chart.js](https://www.chartjs.org/) for beautiful charts
- [Font Awesome](https://fontawesome.com/) for icons
- All contributors who helped improve this project

## 📧 Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter) - email@example.com

Project Link: [https://github.com/yourusername/shopadmin](https://github.com/yourusername/shopadmin)

---

Made with ❤️ by [Your Name]