# Hindustan Scouts and Guides - Telangana State

**Official Digital Platform for Managing Scout & Guide Operations**

A comprehensive, full-stack web application built with Next.js 16, designed to streamline the management of scout and guide activities across Telangana State. This platform serves as a unified ecosystem for students, trainers, institutions, administrators, members, and volunteers.

> **⚠️ IMPORTANT NOTE:**  
> This system is currently branded as **HUS (Hindustan Scouts)** but will be rebranded to **HSGA (Hindustan Scouts and Guides Association)** in the near future. The landing page redesign for HSGA is currently **in progress**.

---

## 🌟 Overview

The **HUS System** is a modern, scalable digital platform that enables:
- **Student Registration & Management**: Streamlined admission process with unique ID generation
- **Institutional Management**: Schools and colleges can manage their scout units, students, and finances
- **Trainer Portal**: Trainers can manage assigned schools, track attendance, and monitor progress
- **Admin Dashboard**: Comprehensive control panel for state headquarters staff
- **Membership & Volunteer Programs**: Public-facing forms for community engagement
- **Alert System**: Real-time notifications for trainers and institutions
- **Document Management**: Centralized repository for important documents
- **Career Portal**: Job postings and application management

---

## 🚀 Tech Stack

### Frontend
- **Framework**: Next.js 16.1.6 (App Router)
- **UI Library**: React 19.2.3
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion 12.34.0
- **Icons**: Lucide React 0.564.0
- **Language**: TypeScript 5

### Backend
- **Runtime**: Node.js
- **Database**: PostgreSQL (via Supabase)
- **ORM**: Prisma 6.19.2
- **Authentication**: JWT (jsonwebtoken 9.0.3)
- **File Processing**: XLSX 0.18.5 (for bulk uploads)

### Infrastructure
- **Database Hosting**: Supabase
- **Authentication**: Custom JWT-based auth
- **Storage**: Supabase Storage (for documents and images)

---

## 📁 Project Structure

```
my-app/
├── src/
│   ├── app/
│   │   ├── admin/              # Admin dashboard & management
│   │   │   ├── dashboard/      # Main admin dashboard
│   │   │   │   ├── alerts/     # Alert management
│   │   │   │   ├── calendar/   # Event calendar
│   │   │   │   ├── careers/    # Job postings & applications
│   │   │   │   ├── contact/    # Contact submissions
│   │   │   │   ├── documents/  # Document management
│   │   │   │   ├── donations/  # Donation tracking
│   │   │   │   ├── forms/      # Form submissions (membership, student, trainer, volunteer)
│   │   │   │   ├── institutions/ # Institution approvals
│   │   │   │   ├── schools/    # School finance management
│   │   │   │   ├── settings/   # Admin settings
│   │   │   │   └── students/   # Student management & approvals
│   │   │   └── login/          # Admin login
│   │   ├── api/                # API routes
│   │   │   ├── admin/          # Admin-specific APIs
│   │   │   ├── careers/        # Career APIs
│   │   │   ├── contact/        # Contact form API
│   │   │   ├── documents/      # Document APIs
│   │   │   ├── donation/       # Donation API
│   │   │   ├── events/         # Calendar events API
│   │   │   ├── forms/          # Public form submission APIs
│   │   │   ├── insti/          # Institution APIs
│   │   │   ├── membership/     # Membership API
│   │   │   ├── test-db/        # Database connection test
│   │   │   ├── test-prisma/    # Prisma test
│   │   │   ├── trainer/        # Trainer APIs
│   │   │   └── volunteer/      # Volunteer API
│   │   ├── insti/              # Institution portal
│   │   │   ├── dashboard/      # Institution dashboard
│   │   │   │   ├── messages/   # Alert messages
│   │   │   │   ├── profile/    # Institution profile
│   │   │   │   └── students/   # Student management
│   │   │   └── login/          # Institution login
│   │   ├── trainer/            # Trainer portal
│   │   │   ├── dashboard/      # Trainer dashboard
│   │   │   │   ├── messages/   # Alert messages
│   │   │   │   ├── schools/    # Assigned schools management
│   │   │   │   └── settings/   # Trainer settings
│   │   │   └── login/          # Trainer login
│   │   ├── forms/              # Public registration forms
│   │   │   ├── insti-registration/
│   │   │   ├── student-admission/
│   │   │   └── trainer-registration/
│   │   ├── calendar/           # Public calendar
│   │   ├── careers/            # Career listings
│   │   ├── contact/            # Contact page
│   │   ├── documents/          # Public documents
│   │   ├── donate/             # Donation page
│   │   ├── get-started/        # Portal selection page
│   │   ├── learn-more/         # About page
│   │   ├── membership/         # Membership application
│   │   ├── volunteer/          # Volunteer application
│   │   ├── privacy/            # Privacy policy
│   │   ├── terms/              # Terms of service
│   │   ├── cookies/            # Cookie policy
│   │   └── page.tsx            # Homepage
│   ├── components/             # Reusable components
│   │   ├── AlertPopup.tsx      # Alert notification popup
│   │   ├── BottomBanner.tsx    # Bottom banner
│   │   ├── Footer.tsx          # Footer component
│   │   ├── Navbar.tsx          # Navigation bar
│   │   └── TopBanner.tsx       # Top banner
│   └── lib/                    # Utility libraries
├── prisma/
│   └── schema.prisma           # Database schema
├── public/                     # Static assets
├── scripts/                    # Utility scripts
└── *.sql                       # Database migration scripts
```

---

## 🗄️ Database Schema

The application uses **15 core models** managed by Prisma:

### Core Models
1. **StudentAdmission** - Student registration with unique ID generation
2. **TrainerRegistration** - Comprehensive trainer profiles with 13 sections
3. **InstiRegister** - Institution registration and management
4. **Alert** - System-wide alert messages
5. **AlertRead** - Alert read status tracking
6. **Attendance** - Student attendance tracking

### Form Submissions
7. **MembershipApplication** - Membership applications
8. **VolunteerApplication** - Volunteer applications
9. **ContactSubmission** - Contact form submissions
10. **DonationSubmission** - Donation records

### Content Management
11. **CalendarEvent** - Event calendar
12. **JobPosting** - Career postings
13. **JobApplication** - Job applications
14. **Documentation** - Document repository

### Financial Management
15. **UniformOrder** - Uniform orders
16. **AmountCollected** - Fee collection tracking

---

## 🔑 Key Features

### 1. **Multi-Role Authentication System**
- **Admin**: Full system access with approval workflows
- **Trainer**: Manage assigned schools and students
- **Institution**: Manage school unit and student registrations
- **Public Forms**: Open registration for students, trainers, members, and volunteers

### 2. **Student Management**
- Unique ID generation (Format: `TG17C001260001`)
- Bulk upload via Excel
- Approval workflow (Pending → Approved/Declined)
- Comprehensive student profiles with 25+ fields
- Attendance tracking
- Uniform and fee management

### 3. **Trainer Portal**
- 13-section comprehensive profile
  - Personal Information
  - Contact Information
  - Educational Qualifications
  - Work Experience
  - Scout Experience & Training
  - Physical Fitness
  - Bank Account Details
  - References
  - Legal Background
  - Document Checklist
- School assignment and management
- Student oversight
- Alert notifications

### 4. **Institution Portal**
- School/College registration
- Student bulk upload
- MOU status tracking
- Finance management (uniforms, fees)
- Trainer assignment
- Profile completion tracking

### 5. **Admin Dashboard**
- Centralized approval system
- Alert broadcasting
- Calendar management
- Career postings
- Document management
- Financial oversight
- Form submission reviews
- Analytics and reporting

### 6. **Alert System**
- Real-time notifications
- Targeted messaging (ALL | TRAINER | INSTITUTION)
- Priority levels (LOW | NORMAL | HIGH | URGENT)
- Read status tracking
- Pop-up notifications on login

### 7. **Public Pages**
- Homepage with clean, minimal design
- Get Started portal selection
- Career listings
- Calendar of events
- Document repository
- Contact form
- Donation portal
- Membership & Volunteer applications

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 20+
- PostgreSQL database (or Supabase account)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd my-app
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://user:password@host:port/database"
NEXT_PUBLIC_SUPABASE_URL="your-supabase-url"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"
JWT_SECRET="your-jwt-secret-key"
```

### 4. Database Setup
```bash
# Generate Prisma Client
npx prisma generate

# Run migrations (if available)
npx prisma migrate dev

# Or push schema directly
npx prisma db push
```

### 5. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 📊 Database Migrations

The project includes SQL migration scripts for various features:

- `setup_student_admission_db.sql` - Student admission table
- `setup_trai_register_db.sql` - Trainer registration
- `setup_insti_register_db.sql` - Institution registration
- `add_alerts_table.sql` - Alert system
- `add_attendance_table.sql` - Attendance tracking
- `setup_careers_db.sql` - Career portal
- `setup_college_admission_db.sql` - College admissions
- `setup_contact_db.sql` - Contact forms
- `setup_donation_db.sql` - Donations
- `setup_documents_db.sql` - Document management
- `update_uniform_finance.sql` - Uniform & finance management

---

## 🎨 Design System

### Color Palette
- **Primary Navy**: `#000080` - Main brand color
- **Secondary Orange**: `#FF6B35` - Accent color
- **Neutral Gray**: `#F9FAFB` - Backgrounds
- **Text**: `#1F2937` - Primary text

### Typography
- **Font Family**: System font stack (sans-serif)
- **Headings**: Light weight (300-400) with tight tracking
- **Body**: Regular weight (400) with relaxed line-height

### Design Principles
- **Minimal & Clean**: Simple, uncluttered interfaces
- **Consistent Spacing**: 4px base unit
- **Smooth Animations**: Framer Motion for micro-interactions
- **Responsive**: Mobile-first approach
- **Accessibility**: Semantic HTML and ARIA labels

---

## 🔐 Authentication Flow

### Admin
1. Navigate to `/admin/login`
2. Enter credentials
3. JWT token stored in localStorage
4. Access admin dashboard

### Trainer
1. Register via `/forms/trainer-registration`
2. Admin approval required
3. Login via `/trainer/login`
4. Complete 13-section profile
5. Access trainer dashboard

### Institution
1. Register via `/forms/insti-registration`
2. Admin approval required
3. Login via `/insti/login`
4. Complete institution profile
5. Access institution dashboard

---

## 📱 API Routes

### Public APIs
- `POST /api/forms/student-admission` - Student registration
- `POST /api/forms/trainer-registration` - Trainer registration
- `POST /api/forms/insti-registration` - Institution registration
- `POST /api/contact` - Contact form submission
- `POST /api/donation` - Donation submission
- `GET /api/events` - Calendar events
- `GET /api/careers` - Job listings

### Admin APIs
- `GET /api/admin/students` - List all students
- `PATCH /api/admin/students/[id]` - Approve/decline student
- `GET /api/admin/trainers` - List all trainers
- `GET /api/admin/institutions` - List all institutions
- `POST /api/admin/alerts` - Create alert
- `GET /api/admin/alerts` - List alerts

### Trainer APIs
- `GET /api/trainer/profile` - Get trainer profile
- `PATCH /api/trainer/profile` - Update profile
- `GET /api/trainer/schools` - Get assigned schools
- `GET /api/trainer/alerts` - Get trainer alerts

### Institution APIs
- `GET /api/insti/profile` - Get institution profile
- `PATCH /api/insti/profile` - Update profile
- `GET /api/insti/students` - Get institution students
- `POST /api/insti/students/bulk` - Bulk upload students
- `GET /api/insti/alerts` - Get institution alerts

---

## 🚢 Deployment

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Deploy on Vercel
The easiest deployment option:

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Environment Variables for Production
Ensure all environment variables are set in your hosting platform:
- `DATABASE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `JWT_SECRET`

---

## 🧪 Testing

### Database Connection Test
Visit `/test-db` to verify database connectivity.

### API Testing
Use tools like Postman or Thunder Client to test API endpoints.

---

## 📝 Scripts

```json
{
  "dev": "next dev",           // Start development server
  "build": "next build",       // Build for production
  "start": "next start",       // Start production server
  "lint": "eslint",            // Run ESLint
  "postinstall": "prisma generate"  // Generate Prisma Client after install
}
```

---

## 🤝 Contributing

This is a private project for Hindustan Scouts and Guides, Telangana State. For internal contributions:

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit for review

---

## 📄 License

Proprietary - Hindustan Scouts and Guides, Telangana State

---

## 👥 Support

For technical support or queries:
- **Email**: Contact through the website
- **Admin Dashboard**: Use the internal support system

---

## 🔄 Version History

- **v0.1.0** - Initial release with core features
  - Student, Trainer, Institution management
  - Admin dashboard
  - Alert system
  - Public forms
  - Career portal
  - Document management

---

## 🎯 Roadmap

### Planned Features
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] SMS notifications
- [ ] Payment gateway integration
- [ ] Certificate generation
- [ ] Badge tracking system
- [ ] Event registration
- [ ] Training module
- [ ] Resource library
- [ ] Parent portal

---

## 🙏 Acknowledgments

Built with ❤️ for the Hindustan Scouts and Guides community in Telangana State.

**Empowering youth through discipline, service, and leadership.**
