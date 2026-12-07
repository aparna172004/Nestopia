
import React, { useEffect, useState } from 'react';
import axiosInstance from '@/utils/axios';
import Header from '../components/ui/Header.jsx';
import { Link } from 'react-router-dom';

import {
  LayoutDashboard,
  Users,
  Home,
  CalendarCheck,
  IndianRupee,
  CheckCircle,
  XCircle,
  RefreshCw,
  ShieldCheck,
  AlertCircle,
  Eye,
  X,
  Search,
  ExternalLink,
  Menu,
  TrendingUp,
  Building2,
  CalendarDays,
  ChevronRight,
  MapPin,
  User,
  Clock3,
} from 'lucide-react';

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'properties', label: 'Properties', icon: Home },
  { id: 'bookings', label: 'Bookings', icon: CalendarCheck },
];

const formatCurrency = (amount) =>
  `₹${Number(amount || 0).toLocaleString('en-IN')}`;

const formatDate = (date) =>
  date ? new Date(date).toLocaleDateString('en-IN') : 'N/A';

const StatusBadge = ({ status }) => {
  const confirmed = status === 'Confirmed';
  const cancelled = status === 'Cancelled';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
        confirmed
          ? 'bg-[#EAF0EA] text-[#164B36]'
          : cancelled
          ? 'bg-rose-50 text-rose-700'
          : 'bg-slate-100 text-slate-600'
      }`}
    >
      {confirmed ? <CheckCircle size={13} /> : <XCircle size={13} />}
      {status || 'Unknown'}
    </span>
  );
};

const SectionHeading = ({ eyebrow, title, description, children }) => (
  <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
    <div>
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#A88A52]">
        {eyebrow}
      </p>
      <h1 className="text-2xl font-extrabold tracking-tight text-[#123D2F] sm:text-3xl">
        {title}
      </h1>
      <p className="mt-2 text-sm text-slate-500">{description}</p>
    </div>
    <div className="flex flex-wrap items-center gap-2">{children}</div>
  </div>
);

const StatCard = ({ title, value, icon: Icon, accent, subtitle }) => (
  <div className="group rounded-2xl border border-[#E7E1D4] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-[#123D2F] sm:text-3xl">
          {value}
        </h3>
      </div>
      <div className={`rounded-2xl p-3 ${accent}`}>
        <Icon size={22} />
      </div>
    </div>
    <p className="mt-4 text-xs text-slate-400">{subtitle}</p>
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [activeSection, setActiveSection] = useState('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [usersError, setUsersError] = useState('');

  const [properties, setProperties] = useState([]);
  const [propertiesLoading, setPropertiesLoading] = useState(false);
  const [propertiesError, setPropertiesError] = useState('');

  const [bookings, setBookings] = useState([]);
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const [bookingsError, setBookingsError] = useState('');

  const [bookingFilter, setBookingFilter] = useState('All');
  const [bookingSearch, setBookingSearch] = useState('');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [cancellingBooking, setCancellingBooking] = useState(false);

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axiosInstance.get('/admin/stats');
      setStats(response.data.stats);
    } catch (err) {
      console.error('Dashboard error:', err);
      setError(
        err.response?.data?.message ||
          'Unable to load dashboard statistics.'
      );
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      setUsersLoading(true);
      setUsersError('');
      const response = await axiosInstance.get('/admin/users');
      setUsers(response.data.users || []);
    } catch (err) {
      console.error('Users error:', err);
      setUsersError(
        err.response?.data?.message ||
          'Unable to load registered users.'
      );
    } finally {
      setUsersLoading(false);
    }
  };

  const fetchProperties = async () => {
    try {
      setPropertiesLoading(true);
      setPropertiesError('');
      const response = await axiosInstance.get('/admin/properties');
      setProperties(response.data.properties || []);
    } catch (err) {
      console.error('Properties error:', err);
      setPropertiesError(
        err.response?.data?.message ||
          'Unable to load properties.'
      );
    } finally {
      setPropertiesLoading(false);
    }
  };

  const fetchBookings = async () => {
    try {
      setBookingsLoading(true);
      setBookingsError('');
      const response = await axiosInstance.get('/admin/bookings');
      setBookings(response.data.bookings || []);
    } catch (err) {
      console.error('Bookings error:', err);
      setBookingsError(
        err.response?.data?.message ||
          'Unable to load bookings.'
      );
    } finally {
      setBookingsLoading(false);
    }
  };

  const handleAdminCancelBooking = async (bookingId) => {
    const confirmCancel = window.confirm(
      'Are you sure you want to cancel this booking?'
    );

    if (!confirmCancel) return;

    try {
      setCancellingBooking(true);

      const response = await axiosInstance.patch(
        `/admin/bookings/${bookingId}/cancel`
      );

      setSelectedBooking((previous) =>
        previous ? { ...previous, status: 'Cancelled' } : null
      );

      await Promise.all([fetchBookings(), fetchStats()]);

      window.alert(
        response.data.message || 'Booking cancelled successfully.'
      );
    } catch (err) {
      console.error('Cancel booking error:', err);
      window.alert(
        err.response?.data?.message || 'Unable to cancel booking.'
      );
    } finally {
      setCancellingBooking(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleNavigation = (section) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    setSelectedBooking(null);

    if (section === 'users') fetchUsers();
    if (section === 'properties') fetchProperties();
    if (section === 'bookings') fetchBookings();
  };

  const filteredBookings = bookings.filter((booking) => {
    const matchesStatus =
      bookingFilter === 'All' || booking.status === bookingFilter;

    const searchText = bookingSearch.trim().toLowerCase();

    const guestName = (
      booking.name || booking.user?.name || ''
    ).toLowerCase();

    const guestEmail = (booking.user?.email || '').toLowerCase();
    const propertyName = (booking.place?.title || '').toLowerCase();

    const matchesSearch =
      guestName.includes(searchText) ||
      guestEmail.includes(searchText) ||
      propertyName.includes(searchText);

    return matchesStatus && matchesSearch;
  });

  const statCards = [
    {
      title: 'Total Users',
      value: stats?.totalUsers ?? 0,
      icon: Users,
      accent: 'bg-[#EAF0EA] text-[#164B36]',
      subtitle: 'Registered platform users',
    },
    {
      title: 'Properties',
      value: stats?.totalPlaces ?? 0,
      icon: Building2,
      accent: 'bg-[#F5F0E4] text-[#A88A52]',
      subtitle: 'Listed accommodations',
    },
    {
      title: 'Total Bookings',
      value: stats?.totalBookings ?? 0,
      icon: CalendarCheck,
      accent: 'bg-[#F5F0E4] text-[#A88A52]',
      subtitle: 'Reservations on Nestopia',
    },
    {
      title: 'Total Revenue',
      value: formatCurrency(stats?.totalRevenue),
      icon: IndianRupee,
      accent: 'bg-[#EAF0EA] text-[#164B36]',
      subtitle: 'Revenue reported by dashboard API',
    },
  ];

  const activeTitle =
    navItems.find((item) => item.id === activeSection)?.label || 'Overview';

  const confirmed = Number(stats?.confirmedBookings || 0);
  const cancelled = Number(stats?.cancelledBookings || 0);
  const total = Number(stats?.totalBookings || 0);

  const confirmedPercentage = total
    ? Math.min((confirmed / total) * 100, 100)
    : 0;

  const refreshCurrentSection = () => {
    if (activeSection === 'overview') fetchStats();
    if (activeSection === 'users') fetchUsers();
    if (activeSection === 'properties') fetchProperties();
    if (activeSection === 'bookings') fetchBookings();
  };

  return (
    <>
      <Header />

      <div className="min-h-screen bg-[#F7F5EF] pt-20">
        {/* Desktop Sidebar */}
        <aside className="fixed bottom-0 left-0 top-20 z-30 hidden w-64 flex-col bg-[#123D2F] text-white md:flex">
          <div className="border-b border-white/10 px-6 py-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D6BC83]/40 bg-[#164B36] text-[#D6BC83] shadow-lg">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h2 className="text-xl font-extrabold tracking-tight">
                  Nestopia
                </h2>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D6BC83]">
                  Admin Studio
                </p>
              </div>
            </div>
          </div>

          <div className="px-5 pt-7">
            <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
              Workspace
            </p>

            <nav className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigation(item.id)}
                    className={`group flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? 'border border-[#D6BC83]/40 bg-[#164B36] text-[#F7F5EF] shadow-lg'
                        : 'text-white/60 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon size={19} />
                    <span>{item.label}</span>
                    {isActive && (
                      <ChevronRight size={16} className="ml-auto text-[#D6BC83]" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-auto p-5">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-[#D6BC83]/15 p-2 text-[#D6BC83]">
                  <ShieldCheck size={17} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">
                    Admin Workspace
                  </p>
                  <p className="text-[10px] text-white/50">
                    Platform management
                  </p>
                </div>
              </div>

              <Link
                to="/"
                className="mt-4 flex items-center justify-between rounded-xl border border-[#D6BC83]/30 bg-white/10 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                Visit Website
                <ExternalLink size={14} />
              </Link>
            </div>
          </div>
        </aside>

        {/* Mobile Navigation */}
        <div className="border-b border-[#E7E1D4] bg-white px-4 py-3 md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex w-full items-center justify-between rounded-xl bg-[#EAF0EA] px-4 py-3 text-sm font-bold text-[#164B36]"
          >
            <span className="flex items-center gap-2">
              <Menu size={18} />
              {activeTitle}
            </span>
            <Menu size={18} />
          </button>

          {mobileMenuOpen && (
            <nav className="mt-3 grid grid-cols-2 gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigation(item.id)}
                    className={`flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold ${
                      activeSection === item.id
                        ? 'bg-[#164B36] text-white'
                        : 'bg-[#F7F5EF] text-slate-600'
                    }`}
                  >
                    <Icon size={17} />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          )}
        </div>

        {/* Main Workspace */}
        <main className="min-w-0 px-4 py-6 sm:px-6 lg:px-9 md:ml-64">
          {/* Top Bar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E7E1D4] bg-white px-5 py-4 shadow-sm">
            <div>
              <p className="text-xs font-medium text-slate-400">
                Nestopia / Admin / {activeTitle}
              </p>
              <h2 className="mt-1 text-lg font-extrabold text-[#123D2F]">
                {activeTitle}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-bold text-[#123D2F]">
                  Administrator
                </p>
                <p className="text-xs text-slate-400">
                  Platform control
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D6BC83] bg-[#164B36] text-[#D6BC83]">
                <ShieldCheck size={19} />
              </div>

              <button
                onClick={refreshCurrentSection}
                disabled={
                  loading ||
                  usersLoading ||
                  propertiesLoading ||
                  bookingsLoading
                }
                title="Refresh current section"
                className="rounded-xl border border-[#E7E1D4] p-2.5 text-[#164B36] transition hover:border-[#D6BC83] hover:bg-[#EAF0EA] disabled:opacity-50"
              >
                <RefreshCw
                  size={18}
                  className={
                    loading ||
                    usersLoading ||
                    propertiesLoading ||
                    bookingsLoading
                      ? 'animate-spin'
                      : ''
                  }
                />
              </button>
            </div>
          </div>

          {/* OVERVIEW */}
          {activeSection === 'overview' && (
            <>
              <SectionHeading
                eyebrow="Platform overview"
                title="Welcome to your workspace"
                description="Monitor your Nestopia platform and manage its activity from one place."
              />

              {error && (
                <div className="mb-6 flex items-center gap-3 rounded-xl border border-rose-100 bg-rose-50 p-4 text-sm text-rose-700">
                  <AlertCircle size={19} />
                  {error}
                </div>
              )}

              {loading ? (
                <div className="rounded-2xl bg-white p-12 text-center text-slate-500 shadow-sm">
                  <RefreshCw className="mx-auto mb-3 animate-spin" />
                  Loading your dashboard...
                </div>
              ) : stats ? (
                <>
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {statCards.map((card) => (
                      <StatCard key={card.title} {...card} />
                    ))}
                  </div>

                  <div className="mt-7 grid gap-6 xl:grid-cols-5">
                    {/* Booking Analytics */}
                    <div className="rounded-2xl border border-[#E7E1D4] bg-white p-6 shadow-sm xl:col-span-3">
                      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-extrabold text-[#123D2F]">
                            Booking Analytics
                          </h3>
                          <p className="mt-1 text-xs text-slate-400">
                            Current booking status distribution
                          </p>
                        </div>

                        <div className="rounded-xl bg-[#F5F0E4] p-3 text-[#A88A52]">
                          <TrendingUp size={21} />
                        </div>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div className="rounded-xl bg-[#EAF0EA] p-5">
                          <div className="flex items-center gap-2 text-[#164B36]">
                            <CheckCircle size={18} />
                            <span className="text-sm font-semibold">
                              Confirmed
                            </span>
                          </div>
                          <p className="mt-3 text-3xl font-extrabold text-[#123D2F]">
                            {confirmed}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            Confirmed reservations
                          </p>
                        </div>

                        <div className="rounded-xl bg-rose-50 p-5">
                          <div className="flex items-center gap-2 text-rose-600">
                            <XCircle size={18} />
                            <span className="text-sm font-semibold">
                              Cancelled
                            </span>
                          </div>
                          <p className="mt-3 text-3xl font-extrabold text-[#123D2F]">
                            {cancelled}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            Cancelled reservations
                          </p>
                        </div>
                      </div>

                      <div className="mt-7">
                        <div className="mb-3 flex items-center justify-between text-sm">
                          <span className="font-semibold text-slate-700">
                            Confirmation ratio
                          </span>
                          <span className="font-bold text-[#164B36]">
                            {confirmedPercentage.toFixed(1)}%
                          </span>
                        </div>

                        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#164B36] to-[#0D3025] transition-all duration-700"
                            style={{ width: `${confirmedPercentage}%` }}
                          />
                        </div>

                        <p className="mt-3 text-xs text-slate-400">
                          {confirmed} confirmed out of {total} total bookings
                        </p>
                      </div>

                      <button
                        onClick={() => handleNavigation('bookings')}
                        className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#164B36] transition hover:text-[#A88A52]"
                      >
                        Manage bookings
                        <ChevronRight size={17} />
                      </button>
                    </div>

                    {/* Quick Actions */}
                    <div className="rounded-2xl bg-[#123D2F] p-6 text-white shadow-sm xl:col-span-2">
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D6BC83]">
                        Quick navigation
                      </p>

                      <h3 className="mt-3 text-xl font-extrabold">
                        Manage Nestopia
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-white/60">
                        Access important platform sections without searching
                        through menus.
                      </p>

                      <div className="mt-6 space-y-3">
                        {[
                          {
                            label: 'Manage Users',
                            detail: 'View registered accounts',
                            icon: Users,
                            section: 'users',
                          },
                          {
                            label: 'Manage Properties',
                            detail: 'Explore listed accommodations',
                            icon: Home,
                            section: 'properties',
                          },
                          {
                            label: 'Manage Bookings',
                            detail: 'Review guest reservations',
                            icon: CalendarCheck,
                            section: 'bookings',
                          },
                        ].map((action) => {
                          const Icon = action.icon;

                          return (
                            <button
                              key={action.section}
                              onClick={() => handleNavigation(action.section)}
                              className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 text-left transition hover:bg-white/10"
                            >
                              <div className="rounded-lg bg-[#D6BC83]/15 p-2.5 text-[#D6BC83]">
                                <Icon size={19} />
                              </div>

                              <div className="flex-1">
                                <p className="text-sm font-bold">
                                  {action.label}
                                </p>
                                <p className="mt-0.5 text-xs text-white/50">
                                  {action.detail}
                                </p>
                              </div>

                              <ChevronRight
                                size={17}
                                className="text-[#D6BC83]"
                              />
                            </button>
                          );
                        })}
                      </div>

                      <Link
                        to="/"
                        className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-[#D6BC83]/50 bg-[#164B36] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#0D3025]"
                      >
                        Explore Website
                        <ExternalLink size={16} />
                      </Link>
                    </div>
                  </div>

                  <div className="mt-7 rounded-2xl border border-[#E7E1D4] bg-white p-6 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-[#EAF0EA] p-3 text-[#164B36]">
                        <ShieldCheck size={22} />
                      </div>
                      <div>
                        <h3 className="font-extrabold text-[#123D2F]">
                          Nestopia Control Center
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                          Your platform management workspace is ready.
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="rounded-2xl bg-white p-10 text-center text-slate-500 shadow-sm">
                  Dashboard statistics are unavailable.
                </div>
              )}
            </>
          )}

          {/* USERS */}
          {activeSection === 'users' && (
            <>
              <SectionHeading
                eyebrow="People management"
                title="Registered Users"
                description="View the accounts registered on the Nestopia platform."
              >
                <div className="rounded-xl bg-[#EAF0EA] px-4 py-3 text-sm font-bold text-[#164B36]">
                  {users.length} Users
                </div>
              </SectionHeading>

              {usersError && (
                <div className="mb-5 rounded-xl bg-rose-50 p-4 text-sm text-rose-700">
                  <AlertCircle className="mr-2 inline" size={18} />
                  {usersError}
                </div>
              )}

              <div className="overflow-hidden rounded-2xl border border-[#E7E1D4] bg-white shadow-sm">
                <div className="border-b border-[#E7E1D4] px-5 py-4">
                  <h3 className="font-bold text-[#123D2F]">User Directory</h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Account information and access roles
                  </p>
                </div>

                {usersLoading ? (
                  <div className="p-12 text-center text-slate-500">
                    <RefreshCw className="mx-auto mb-3 animate-spin" />
                    Loading users...
                  </div>
                ) : users.length === 0 ? (
                  <div className="p-12 text-center text-slate-500">
                    No registered users found.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[700px] text-left">
                      <thead className="bg-[#F7F5EF] text-xs uppercase tracking-wider text-slate-500">
                        <tr>
                          <th className="px-6 py-4">User</th>
                          <th className="px-6 py-4">Email</th>
                          <th className="px-6 py-4">Phone</th>
                          <th className="px-6 py-4">Access Role</th>
                        </tr>
                      </thead>

                      <tbody>
                        {users.map((user) => (
                          <tr
                            key={user._id}
                            className="border-t border-[#E7E1D4] transition hover:bg-[#F7F5EF]"
                          >
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF0EA] font-bold text-[#164B36]">
                                  {(user.name || 'U').charAt(0).toUpperCase()}
                                </div>
                                <span className="font-semibold text-[#123D2F]">
                                  {user.name || 'Unknown'}
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-500">
                              {user.email}
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-500">
                              {user.phone || 'Not provided'}
                            </td>
                            <td className="px-6 py-4">
                              <span
                                className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                                  user.role === 'admin'
                                    ? 'bg-[#F5F0E4] text-[#8C713F]'
                                    : 'bg-[#EAF0EA] text-[#164B36]'
                                }`}
                              >
                                {user.role || 'user'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}

          {/* PROPERTIES */}
          {activeSection === 'properties' && (
            <>
              <SectionHeading
                eyebrow="Accommodation management"
                title="Property Collection"
                description="Explore the accommodations listed by Nestopia hosts."
              >
                <div className="rounded-xl bg-[#F5F0E4] px-4 py-3 text-sm font-bold text-[#8C713F]">
                  {properties.length} Properties
                </div>
              </SectionHeading>

              {propertiesError && (
                <div className="mb-5 rounded-xl bg-rose-50 p-4 text-sm text-rose-700">
                  <AlertCircle className="mr-2 inline" size={18} />
                  {propertiesError}
                </div>
              )}

              {propertiesLoading ? (
                <div className="rounded-2xl bg-white p-12 text-center text-slate-500">
                  <RefreshCw className="mx-auto mb-3 animate-spin" />
                  Loading properties...
                </div>
              ) : properties.length === 0 ? (
                <div className="rounded-2xl bg-white p-12 text-center text-slate-500 shadow-sm">
                  No properties have been listed yet.
                </div>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {properties.map((property) => (
                    <article
                      key={property._id}
                      className="group overflow-hidden rounded-2xl border border-[#E7E1D4] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      <div className="relative h-52 overflow-hidden bg-[#EAF0EA]">
                        {property.photos?.length > 0 ? (
                          <img
                            src={property.photos[0]}
                            alt={property.title}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-slate-400">
                            No Image Available
                          </div>
                        )}

                        <div className="absolute bottom-3 left-3 rounded-lg border border-[#D6BC83]/40 bg-white/95 px-3 py-1.5 text-sm font-extrabold text-[#123D2F] shadow">
                          {property.price != null
                            ? `${formatCurrency(property.price)} / night`
                            : 'Price unavailable'}
                        </div>
                      </div>

                      <div className="p-5">
                        <h3 className="text-lg font-extrabold text-[#123D2F]">
                          {property.title}
                        </h3>

                        <p className="mt-2 flex items-start gap-2 text-sm text-slate-500">
                          <MapPin size={16} className="mt-0.5 shrink-0 text-[#A88A52]" />
                          {property.address}
                        </p>

                        <p className="mt-4 line-clamp-2 text-sm leading-6 text-slate-500">
                          {property.description || 'No description provided.'}
                        </p>

                        <div className="mt-5 space-y-3 border-t border-[#E7E1D4] pt-4 text-sm">
                          <div className="flex items-center justify-between gap-3">
                            <span className="flex items-center gap-2 text-slate-400">
                              <User size={15} />
                              Host
                            </span>
                            <span className="font-semibold text-[#123D2F]">
                              {property.owner?.name || 'Unknown'}
                            </span>
                          </div>

                          <div className="flex items-center justify-between gap-3">
                            <span className="text-slate-400">Email</span>
                            <span className="max-w-[60%] truncate font-medium text-slate-600">
                              {property.owner?.email || 'Not available'}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-slate-400">
                              Maximum guests
                            </span>
                            <span className="font-semibold text-[#123D2F]">
                              {property.maxGuests ?? 'Not specified'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}

          {/* BOOKINGS */}
          {activeSection === 'bookings' && (
            <>
              <SectionHeading
                eyebrow="Reservation management"
                title="Booking Center"
                description="Review reservations, search guests and manage booking status."
              >
                <div className="rounded-xl bg-[#F5F0E4] px-4 py-3 text-sm font-bold text-[#8C713F]">
                  {bookings.length} Bookings
                </div>
              </SectionHeading>

              {bookingsError && (
                <div className="mb-5 rounded-xl bg-rose-50 p-4 text-sm text-rose-700">
                  <AlertCircle className="mr-2 inline" size={18} />
                  {bookingsError}
                </div>
              )}

              <div className="mb-5 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#E7E1D4] bg-white p-5 shadow-sm">
                  <p className="text-xs font-semibold text-slate-400">
                    All Bookings
                  </p>
                  <p className="mt-2 text-2xl font-extrabold text-[#123D2F]">
                    {bookings.length}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E7E1D4] bg-white p-5 shadow-sm">
                  <p className="text-xs font-semibold text-slate-400">
                    Confirmed
                  </p>
                  <p className="mt-2 text-2xl font-extrabold text-[#164B36]">
                    {bookings.filter((b) => b.status === 'Confirmed').length}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E7E1D4] bg-white p-5 shadow-sm">
                  <p className="text-xs font-semibold text-slate-400">
                    Cancelled
                  </p>
                  <p className="mt-2 text-2xl font-extrabold text-rose-600">
                    {bookings.filter((b) => b.status === 'Cancelled').length}
                  </p>
                </div>
              </div>

              <div className="mb-5 rounded-2xl border border-[#E7E1D4] bg-white p-5 shadow-sm">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex flex-wrap gap-2">
                    {['All', 'Confirmed', 'Cancelled'].map((filter) => (
                      <button
                        key={filter}
                        onClick={() => setBookingFilter(filter)}
                        className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                          bookingFilter === filter
                            ? 'bg-[#164B36] text-white shadow-md'
                            : 'bg-[#F7F5EF] text-slate-500 hover:bg-[#EAF0EA] hover:text-[#164B36]'
                        }`}
                      >
                        {filter === 'All' ? 'All Bookings' : filter}
                      </button>
                    ))}
                  </div>

                  <div className="relative w-full lg:max-w-sm">
                    <Search
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="text"
                      value={bookingSearch}
                      onChange={(e) => setBookingSearch(e.target.value)}
                      placeholder="Search guest or property..."
                      className="w-full rounded-xl border border-[#E7E1D4] bg-[#F7F5EF] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#164B36] focus:bg-white focus:ring-4 focus:ring-[#EAF0EA]"
                    />
                  </div>
                </div>

                <p className="mt-4 text-xs text-slate-400">
                  Showing {filteredBookings.length} of {bookings.length} bookings
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#E7E1D4] bg-white shadow-sm">
                {bookingsLoading ? (
                  <div className="p-12 text-center text-slate-500">
                    <RefreshCw className="mx-auto mb-3 animate-spin" />
                    Loading bookings...
                  </div>
                ) : filteredBookings.length === 0 ? (
                  <div className="p-12 text-center text-slate-500">
                    No bookings match your selected filter or search.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[1100px] text-left">
                      <thead className="bg-[#F7F5EF] text-xs uppercase tracking-wider text-slate-500">
                        <tr>
                          <th className="px-5 py-4">Guest</th>
                          <th className="px-5 py-4">Property</th>
                          <th className="px-5 py-4">Stay Dates</th>
                          <th className="px-5 py-4">Guests</th>
                          <th className="px-5 py-4">Amount</th>
                          <th className="px-5 py-4">Status</th>
                          <th className="px-5 py-4">Action</th>
                        </tr>
                      </thead>

                      <tbody>
                        {filteredBookings.map((booking) => (
                          <tr
                            key={booking._id}
                            className="border-t border-[#E7E1D4] transition hover:bg-[#F7F5EF]"
                          >
                            <td className="px-5 py-4">
                              <p className="font-bold text-[#123D2F]">
                                {booking.name ||
                                  booking.user?.name ||
                                  'Unknown'}
                              </p>
                              <p className="mt-1 text-xs text-slate-400">
                                {booking.user?.email || 'Email unavailable'}
                              </p>
                            </td>

                            <td className="px-5 py-4">
                              <p className="font-semibold text-[#123D2F]">
                                {booking.place?.title || 'Property unavailable'}
                              </p>
                              <p className="mt-1 max-w-52 truncate text-xs text-slate-400">
                                {booking.place?.address || ''}
                              </p>
                            </td>

                            <td className="px-5 py-4 text-sm text-slate-600">
                              <div className="flex items-center gap-2">
                                <CalendarDays
                                  size={15}
                                  className="text-[#A88A52]"
                                />
                                {formatDate(booking.checkIn)}
                              </div>
                              <div className="mt-1 text-xs text-slate-400">
                                to {formatDate(booking.checkOut)}
                              </div>
                            </td>

                            <td className="px-5 py-4 text-sm font-medium text-slate-600">
                              {booking.numOfGuests ?? 'N/A'}
                            </td>

                            <td className="px-5 py-4 font-extrabold text-[#123D2F]">
                              {formatCurrency(booking.price)}
                            </td>

                            <td className="px-5 py-4">
                              <StatusBadge status={booking.status} />
                            </td>

                            <td className="px-5 py-4">
                              <button
                                onClick={() => setSelectedBooking(booking)}
                                className="inline-flex items-center gap-2 rounded-xl bg-[#EAF0EA] px-3 py-2.5 text-xs font-bold text-[#164B36] transition hover:bg-[#DCE8DC]"
                              >
                                <Eye size={15} />
                                Details
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}
        </main>

        {/* BOOKING DETAILS MODAL */}
        {selectedBooking && (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6"
            onClick={() => {
              if (!cancellingBooking) setSelectedBooking(null);
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="booking-details-title"
              className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#D6BC83]/30 bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E7E1D4] bg-white/95 p-5 backdrop-blur sm:p-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A88A52]">
                    Reservation details
                  </p>
                  <h2
                    id="booking-details-title"
                    className="mt-1 text-xl font-extrabold text-[#123D2F]"
                  >
                    Booking Information
                  </h2>
                </div>

                <button
                  onClick={() => setSelectedBooking(null)}
                  disabled={cancellingBooking}
                  aria-label="Close booking details"
                  className="rounded-xl bg-[#F7F5EF] p-2.5 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6 p-5 sm:p-6">
                <div className="relative overflow-hidden rounded-2xl bg-[#EAF0EA]">
                  {selectedBooking.place?.photos?.length > 0 ? (
                    <img
                      src={selectedBooking.place.photos[0]}
                      alt={selectedBooking.place.title || 'Property'}
                      className="h-52 w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-40 items-center justify-center text-slate-400">
                      No property image available
                    </div>
                  )}

                  <div className="absolute bottom-3 left-3">
                    <StatusBadge status={selectedBooking.status} />
                  </div>
                </div>

                <div>
                  <h3 className="mb-3 flex items-center gap-2 font-extrabold text-[#123D2F]">
                    <User size={18} className="text-[#A88A52]" />
                    Guest Information
                  </h3>

                  <div className="grid gap-4 rounded-2xl bg-[#F7F5EF] p-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs text-slate-400">Guest Name</p>
                      <p className="mt-1 font-bold text-[#123D2F]">
                        {selectedBooking.name ||
                          selectedBooking.user?.name ||
                          'Unknown'}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">Email</p>
                      <p className="mt-1 break-all font-semibold text-slate-700">
                        {selectedBooking.user?.email || 'Not available'}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">Phone</p>
                      <p className="mt-1 font-semibold text-slate-700">
                        {selectedBooking.phone ||
                          selectedBooking.user?.phone ||
                          'Not available'}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">Number of Guests</p>
                      <p className="mt-1 font-semibold text-slate-700">
                        {selectedBooking.numOfGuests ?? 'N/A'}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="mb-3 flex items-center gap-2 font-extrabold text-[#123D2F]">
                    <Home size={18} className="text-[#A88A52]" />
                    Property Information
                  </h3>

                  <div className="rounded-2xl bg-[#F7F5EF] p-4">
                    <p className="font-bold text-[#123D2F]">
                      {selectedBooking.place?.title || 'Property unavailable'}
                    </p>
                    <p className="mt-2 flex items-start gap-2 text-sm text-slate-500">
                      <MapPin size={16} className="mt-0.5 shrink-0 text-[#A88A52]" />
                      {selectedBooking.place?.address || 'Address unavailable'}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="mb-3 flex items-center gap-2 font-extrabold text-[#123D2F]">
                    <Clock3 size={18} className="text-[#A88A52]" />
                    Reservation Summary
                  </h3>

                  <div className="grid gap-4 rounded-2xl bg-[#F7F5EF] p-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs text-slate-400">Check-in</p>
                      <p className="mt-1 font-bold text-[#123D2F]">
                        {formatDate(selectedBooking.checkIn)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">Check-out</p>
                      <p className="mt-1 font-bold text-[#123D2F]">
                        {formatDate(selectedBooking.checkOut)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">Total Price</p>
                      <p className="mt-1 text-xl font-extrabold text-[#164B36]">
                        {formatCurrency(selectedBooking.price)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">Booking Status</p>
                      <div className="mt-2">
                        <StatusBadge status={selectedBooking.status} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 border-t border-[#E7E1D4] pt-5 sm:flex-row">
                  {selectedBooking.status === 'Confirmed' && (
                    <button
                      onClick={() =>
                        handleAdminCancelBooking(selectedBooking._id)
                      }
                      disabled={cancellingBooking}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-rose-700 disabled:opacity-50"
                    >
                      {cancellingBooking ? (
                        <>
                          <RefreshCw size={17} className="animate-spin" />
                          Cancelling...
                        </>
                      ) : (
                        <>
                          <XCircle size={17} />
                          Cancel Booking
                        </>
                      )}
                    </button>
                  )}

                  <button
                    onClick={() => setSelectedBooking(null)}
                    disabled={cancellingBooking}
                    className="flex-1 rounded-xl bg-[#164B36] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#0D3025] disabled:opacity-50"
                  >
                    Close Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default AdminDashboard;
