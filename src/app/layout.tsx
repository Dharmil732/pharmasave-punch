import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = { title: 'Pharmasave Punch', description: 'Internal' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[240px_1fr]">
          <aside className="hidden lg:block border-r border-neutral-800 p-4">
            <div className="font-semibold mb-4">Pharmasave</div>
            <nav className="space-y-2 text-sm">
              <a className="block hover:underline" href="/home">Home</a>
              <a className="block hover:underline" href="/tasks">Tasks</a>
              <a className="block hover:underline" href="/shifts">Shifts</a>
              <a className="block hover:underline" href="/requests">Requests</a>
              <a className="block hover:underline" href="/reports">Reports</a>
              <a className="block hover:underline" href="/settings">Settings</a>
              <a className="block hover:underline" href="/supervisor">Supervisor</a>
              <a className="block hover:underline" href="/admin">Admin</a>
            </nav>
          </aside>
          <main className="p-4">{children}</main>
        </div>
      </body>
    </html>
  );
}
