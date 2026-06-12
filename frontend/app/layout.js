import "../styles/globals.css";

export const metadata = {
  title: "Task Manager",
  description: "Simple task manager with authentication and task management",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
