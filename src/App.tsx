import { useState, useEffect } from 'react';
import Input from './components/Input/Input';
import Toast from './components/Toast/Toast';
import SidebarMenu from './components/SidebarMenu/SidebarMenu';
import type { MenuItem } from './components/SidebarMenu/SidebarMenu';
import './App.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toasts, setToasts] = useState<
    Array<{
      id: number;
      type: 'success' | 'error' | 'warning' | 'info';
      message: string;
    }>
  >([]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [search, setSearch] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const checkTheme = () => {
      const theme = document.documentElement.getAttribute('data-theme');
      setIsDarkMode(theme === 'dark');
    };

    checkTheme();

    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true });

    return () => observer.disconnect();
  }, []);

  const menuItems: MenuItem[] = [
    {
      id: '1',
      label: 'Dashboard',
      icon: '📊',
      onClick: () => {
        addToast('info', 'Navigated to Dashboard');
        setSidebarOpen(false);
      },
    },
    {
      id: '2',
      label: 'Profile',
      icon: '👤',
      children: [
        {
          id: '2-1',
          label: 'Personal Info',
          onClick: () => {
            addToast('success', 'Profile settings opened');
            setSidebarOpen(false);
          },
        },
        {
          id: '2-2',
          label: 'Security',
          onClick: () => {
            addToast('warning', 'Security settings opened');
            setSidebarOpen(false);
          },
        },
      ],
    },
    {
      id: '3',
      label: 'Settings',
      icon: '⚙️',
      children: [
        {
          id: '3-1',
          label: 'Theme',
          onClick: () => {
            addToast('info', 'Theme settings');
            setSidebarOpen(false);
          },
        },
        {
          id: '3-2',
          label: 'Notifications',
          onClick: () => {
            addToast('success', 'Notification settings');
            setSidebarOpen(false);
          },
        },
      ],
    },
  ];

  const addToast = (
    type: 'success' | 'error' | 'warning' | 'info',
    customMessage?: string
  ) => {
    const id = Date.now();
    const defaultMessages = {
      success: 'Operation completed successfully! 🎉',
      error: 'Something went wrong. Please try again. ⚠️',
      warning: 'Please check your settings. ⚠️',
      info: 'New information available. ℹ️',
    };

    setToasts([
      ...toasts,
      {
        id,
        type,
        message: customMessage || defaultMessages[type],
      },
    ]);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-top">
          <div className="header-title">
            <h1>React Component Library</h1>
            <p>A modern, accessible component library with theme support</p>
          </div>
          <div className="header-controls"></div>
        </div>

        <div className="theme-indicator">
          <span className={`theme-badge ${isDarkMode ? 'dark' : 'light'}`}>
            {isDarkMode ? '🌙 Dark Theme' : '☀️ Light Theme'}
          </span>
        </div>
      </header>

      <section className="section">
        <h2>Input Components</h2>
        <div className="component-grid">
          <div className="component-card">
            <h3>📝 Text Input</h3>
            <Input
              label="Email Address"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              clearable
            />
          </div>

          <div className="component-card">
            <h3>🔒 Password Input</h3>
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              clearable
            />
          </div>

          <div className="component-card">
            <h3>🔍 Search Input</h3>
            <Input
              label="Search"
              placeholder="Search components..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              clearable
            />
          </div>

          <div className="component-card">
            <h3>❌ Error State</h3>
            <Input
              label="Invalid Input"
              placeholder="This field has an error"
              error="Please enter a valid value"
              value="invalid@email"
              onChange={(e) => console.log(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Toast Notifications</h2>
        <div className="button-group">
          <button onClick={() => addToast('success')}>
            Show Success Toast
          </button>
          <button onClick={() => addToast('error')}>Show Error Toast</button>
          <button onClick={() => addToast('warning')}>
            Show Warning Toast
          </button>
          <button onClick={() => addToast('info')}>Show Info Toast</button>
        </div>

        <p className="section-description">
          Click buttons above to show notifications. They will auto-dismiss
          after 3 seconds.
        </p>
      </section>

      <section className="section">
        <h2>Sidebar Navigation</h2>
        <button
          className="button"
          onClick={() => setSidebarOpen(true)}
          style={{ marginBottom: 'var(--spacing-lg)' }}
        >
          Open Navigation Menu →
        </button>
        <p className="section-description">
          Click the button above to open the sidebar menu with nested
          navigation.
        </p>
      </section>

      <div className="toast-container">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            duration={3000}
            onClose={() => setToasts(toasts.filter((t) => t.id !== toast.id))}
          />
        ))}
      </div>
      <SidebarMenu
        items={menuItems}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        title="Navigation"
      />
    </div>
  );
}

export default App;
