# 🚀 Coach Inventory Platform

A centralized coach inventory and recruitment management platform built with **Next.js** that helps sports organizations collect, manage, organize, and search coach profiles through a structured digital system.

[![Next.js](https://img.shields.io/badge/Next.js-Black?logo=next.js&logoColor=white)](https://nextjs.org/) [![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/) [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/) [![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript) [![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/) [![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io/)

## 🌐 Live Demo

🔗 **Demo:** [https://your-demo-link.vercel.app](https://your-demo-link.vercel.app)

## ✨ Features

- 🔐 User Authentication (Login & Signup)
- 🏢 Multi-Tenant Organization Management
- 📝 Structured Coach Registration
- 👤 Coach Profile Management
- 🏅 Sports & Specialization Management
- 🔍 Search and Filter Coaches
- 📊 Organization Dashboard
- 📄 Resume and Document Upload
- ☁️ Cloud-Based Document Storage
- 📱 Fully Responsive Design
- 🎯 Centralized Coach Inventory Management

## 🛠️ Tech Stack

### Frontend

- Next.js
- React.js
- Tailwind CSS
- JavaScript

### Backend

- Next.js API Routes
- Node.js

### Database & Storage

- PostgreSQL
- Prisma ORM
- Supabase Storage

### Deployment

- Vercel
- GitHub

## 📋 Coach Information

The platform manages structured coach information, including:

- Personal Details
- Contact Information
- Sports & Specializations
- Educational Qualifications
- Coaching Certifications
- Years of Experience
- Current Employer
- Current & Expected Salary
- Preferred Job Type
- Preferred Locations
- Resume / CV
- Profile Photograph
- Certificates

## 📂 Main Modules

- Dashboard
- Organization Management
- Coach Registration
- Coach Inventory
- Coach Profiles
- Search & Filtering
- Document Management

## ⚙️ Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/coach-inventory-platform.git
```

### 2. Navigate to the Project Directory

```bash
cd coach-inventory-platform
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add the required environment variables.

```env
DATABASE_URL="your_database_url"
DIRECT_URL="your_direct_database_url"
JWT_SECRET="your_jwt_secret"
SUPABASE_URL="your_supabase_url"
SUPABASE_SERVICE_ROLE_KEY="your_supabase_service_role_key"
```

### 5. Generate Prisma Client

```bash
npx prisma generate
```

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```text
coach-inventory-platform/
│
├── prisma/
│   ├── schema.prisma
│   └── migrations/
│
├── public/
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   ├── dashboard/
│   │   ├── coaches/
│   │   └── ...
│   │
│   ├── components/
│   └── lib/
│
├── .env
├── prisma.config.ts
├── package.json
└── README.md
```

## 🔮 Future Enhancements

- 🌐 Embeddable Coach Registration Widget
- 🔗 Public Coach Inventory API
- 🤖 AI-Powered Resume Parsing
- 🎯 Smart Coach Matching
- 📧 Automated Email Notifications
- 📊 Advanced Recruitment Analytics
- 🔐 Role-Based Access Control

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a new branch.

```bash
git checkout -b feature/your-feature-name
```

3. Commit your changes.

```bash
git commit -m "Add your feature"
```

4. Push to your branch.

```bash
git push origin feature/your-feature-name
```

5. Open a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Gaurav Kumar**

- GitHub: [https://github.com/YOUR_USERNAME](https://github.com/YOUR_USERNAME)
- LinkedIn: [https://linkedin.com/in/YOUR_LINKEDIN](https://linkedin.com/in/YOUR_LINKEDIN)

---

Built with ❤️ using Next.js and modern web technologies.