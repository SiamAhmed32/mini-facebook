Mini Feedback App
A clean and responsive web application for collecting and displaying user feedback. Built with Next.js (App Router), supporting localStorage persistence, in-memory API routes, and modern UI practices.

Features
Modern Next.js app with App Router structure

Submit feedback (name, email, message) via form

View submitted feedback instantly below the form

Data stored in localStorage for browser persistence

API routes for POST/GET requests using in-memory storage

Responsive, clean design (custom CSS/Tailwind ready)

Bonus: Optionally supports feedback deletion or editing

Technologies
Next.js (latest, App Router)

React

LocalStorage (for browser persistence)

API Route Handlers (for backend requests)

Tailwind CSS or Plain CSS (based on your setup)

Getting Started
Prerequisites
Node.js (v18+ recommended)

npm or yarn

Installation
Clone the repository:

git clone https://github.com/your-username/mini-feedback-app.git
cd mini-feedback-app
Install dependencies:

npm install
Start the development server:


npm run dev
Open http://localhost:3000 in your browser.


Usage
Fill out the form (Name, Email, Feedback) and submit.

Your feedback will be saved in localStorage and posted to the in-memory backend.

All submitted feedbacks are shown below the form.

Customization
To enable advanced persistence, follow additional instructions to add SQLite/Prisma.

For custom styling, edit components to use Tailwind CSS or update the CSS classes/styles.

To allow feedback deletion, extend the FeedbackPage and form logic with delete functions.

License
This project is open source under the MIT License.