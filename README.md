# 💼 Job Portal Web Application

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white) ![Django](https://img.shields.io/badge/Django-5.2-092E20?style=flat-square&logo=django)

A full-featured Job Portal web application built with **Django**, providing dedicated portals for Job Seekers and Administrators.

---

## 🚀 Features

### 👤 Job Seeker (User Portal - `userapp`)
- **User Authentication**: Secure registration and login.
- **Profile Management**: Maintain and update personal profiles and credentials.
- **Job Search & Browse**: Explore posted job opportunities with details (title, company, description, eligibility).
- **Apply for Jobs**: Submit job applications directly through the platform.
- **Feedback & Complaints**: Send feedback or raise issues to administrators.
- **Password Management**: Change account passwords securely.

### 🛠️ Admin Portal (`adminapp`)
- **Admin Dashboard**: Overview of job postings, applicants, and system statistics.
- **Job Management**: Post new job listings and manage existing posts.
- **Applicant Tracking**: View job applications submitted by candidates.
- **User Management**: Monitor registered job seekers.
- **Inquiries & Feedback**: Review user feedback, contact queries, and complaints.
- **Admin Credentials**: Manage admin security and passwords.

### 🌐 Public Portal (`mainapp`)
- **Home & Landing Page**: Introductory information and featured sections.
- **About Us & Contact Pages**: General info with integrated enquiry forms.

---

## 🛠️ Tech Stack

- **Backend**: Python 3, Django 5.2
- **Database**: SQLite3 (Local development) / PostgreSQL (Production ready via `dj-database-url` & `psycopg2-binary`)
- **Frontend**: HTML5, CSS3, JavaScript, Bootstrap, TinyMCE Editor
- **Deployment**: Vercel ready (`vercel.json`, `build_files.sh`)

---

## 📦 Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/utkarshgupta1312004-ai/JOBPORTAL.git
cd JOBPORTAL
```

### 2. Set up the environment

```bash
python -m venv venv
```

Activate the environment (`venv\\Scripts\\activate` on Windows or `source venv/bin/activate` on Linux/macOS), install the dependencies from `requirements.txt`, then run Django migrations and the development server from the directory containing `manage.py`.
