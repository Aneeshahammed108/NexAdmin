import "@/Styles/tailwind.css";
import Sidebar from "@/Components/Layout/Sidebar";
import Topbar from "@/Components/Layout/Topbar";
import { AuthProvider } from "@/Context/AuthContext";

export const metadata = {
  title: "NexAdmin",
  description: "HR Admin Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <AuthProvider>
          {/* Sidebar (ALWAYS mounted) */}
          <Sidebar />

          {/* Main Content Wrapper */}
          <div className="lg:ml-64 transition-all duration-300">
            {/* Topbar */}
            <Topbar />

            {/* Page Content */}
            <main className="pt-20 px-4 sm:px-6 pb-6 min-h-screen">
              {children}
            </main>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
