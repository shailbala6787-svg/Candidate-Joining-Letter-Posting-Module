"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Upload, 
  Map as MapIcon, 
  FileText, 
  Download, 
  Settings, 
  Users,
  LogOut
} from 'lucide-react';
import { useRouter } from 'next/navigation';

const Sidebar = () => {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    router.push('/login');
  };

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/' },
    { name: 'Manual Data Entry', icon: Users, href: '/manual' },
    { name: 'Upload Data', icon: Upload, href: '/upload' },
    { name: 'Field Mapping', icon: MapIcon, href: '/mapping' },
    { name: 'Preview & Edit', icon: FileText, href: '/preview' },
    { name: 'Download Center', icon: Download, href: '/download' },
    { name: 'Admin Panel', icon: Settings, href: '/admin' },
  ];

  return (
    <aside className="w-64 bg-gov-blue text-white min-h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6 text-2xl font-bold border-b border-white/10 flex items-center gap-2">
        <div className="w-8 h-8 bg-gov-saffron rounded-full"></div>
        Generator
      </div>
      <nav className="flex-1 p-4 space-y-2 mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.name} 
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive 
                ? 'bg-gov-saffron text-white shadow-lg' 
                : 'hover:bg-white/10 text-slate-300'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-red-500/20 text-slate-300 mt-4"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </nav>
      <div className="p-4 border-t border-white/10 text-xs text-slate-400 text-center">
        © 2026 Dept. of Recruitment
      </div>
    </aside>
  );
};

export default Sidebar;
