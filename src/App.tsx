/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useState } from 'react';
import {
  BookOpen,
  Building2,
  CalendarCheck2,
  ClipboardList,
  Database,
  FileSpreadsheet,
  LayoutDashboard,
  Menu,
  MessageSquare,
  UserCircle2,
  Users,
  X,
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  section: string;
  icon: typeof LayoutDashboard;
  description: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', section: 'Core', icon: LayoutDashboard, description: 'Overview of classes, exams, assignments, and attendance metrics.' },
  { id: 'messages', label: 'Messages & Notices', section: 'Core', icon: MessageSquare, description: 'Institutional announcements and direct roll-number messaging.' },
  { id: 'questions', label: 'Question Bank', section: 'Academics', icon: Database, description: 'MCQs, Fill in the Blanks, Short Answers, and PDF Math Import.' },
  { id: 'exams', label: 'Exams & Papers', section: 'Academics', icon: ClipboardList, description: 'Timed full-screen Moodle exams and Word/PDF paper generation.' },
  { id: 'assignments', label: 'Assignments', section: 'Academics', icon: BookOpen, description: 'Publish, edit, delete, and grade student coursework submissions.' },
  { id: 'attendance', label: 'Attendance', section: 'Academics', icon: CalendarCheck2, description: 'Subject-wise attendance register and A4 printable reports.' },
  { id: 'onboarding', label: 'Bulk Excel Onboarding', section: 'Super Admin', icon: FileSpreadsheet, description: 'Upload multi-class teacher and semester-wise student rosters.' },
  { id: 'users', label: 'Users & Profiles', section: 'Super Admin', icon: Users, description: 'Create, edit, reset passwords, and manage user profile photos.' },
  { id: 'classes', label: 'Classes & Subjects', section: 'Super Admin', icon: Building2, description: 'Create and edit academic departments, codes, and subject mappings.' },
  { id: 'profile', label: 'Profile Settings', section: 'Account', icon: UserCircle2, description: 'Update display name, profile photo, academic bio, and password.' },
];

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeId, setActiveId] = useState('dashboard');
  const activeItem = NAV_ITEMS.find((item) => item.id === activeId) ?? NAV_ITEMS[0];
  const sections = ['Core', 'Academics', 'Super Admin', 'Account'];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 h-14 bg-[#0f294a] text-white border-b border-slate-800 px-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-1.5 rounded-md border border-white/25 hover:bg-white/10 transition"
            aria-label="Open navigation sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-bold tracking-tight text-lg">Acadex LMS</span>
        </div>
        <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-200">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
            AD
          </span>
          <span className="hidden sm:inline font-medium">Admin Portal</span>
        </div>
      </header>

      <div className="flex flex-1 min-h-0">
        {/* Mobile Backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Responsive Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 lg:flex-shrink-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="h-14 px-4 flex items-center justify-between border-b border-slate-200 lg:hidden">
            <span className="font-bold text-slate-800">Navigation</span>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100"
              aria-label="Close navigation sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="p-3 space-y-5 overflow-y-auto h-[calc(100%-3.5rem)] lg:h-full">
            {sections.map((section) => (
              <div key={section}>
                <div className="px-3 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {section}
                </div>
                <div className="space-y-1">
                  {NAV_ITEMS.filter((i) => i.section === section).map((item) => {
                    const Icon = item.icon;
                    const isActive = item.id === activeId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveId(item.id);
                          setSidebarOpen(false);
                        }}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition ${
                          isActive
                            ? 'bg-blue-50 text-blue-700 font-semibold'
                            : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-1">
                {activeItem.section}
              </div>
              <h1 className="text-2xl font-bold text-slate-900">{activeItem.label}</h1>
              <p className="text-sm text-slate-600 mt-1">{activeItem.description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {NAV_ITEMS.slice(0, 6).map((card) => {
                const CardIcon = card.icon;
                return (
                  <div
                    key={card.id}
                    className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-3 hover:border-blue-300 transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-lg bg-blue-50 text-blue-700">
                        <CardIcon className="w-5 h-5" />
                      </div>
                      <h2 className="font-semibold text-slate-900">{card.label}</h2>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">{card.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
