import { useState } from 'react';
import Input from './components/Input/Input';
import Toast from './components/Toast/Toast';
import SidebarMenu from './components/SidebarMenu/SidebarMenu';
import type { MenuItem } from './components/SidebarMenu/SidebarMenu';
import './App.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toasts, setToasts] = useState<
    Array<{ id: number; type: 'success' | 'error' }>
  >([]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const menuItems: MenuItem[] = [
    { id: '1', label: 'Dashboard', onClick: () => alert('Dashboard clicked') },
    {
      id: '2',
      label: 'Settings',
      children: [
        {
          id: '2-1',
          label: 'Profile',
          onClick: () => alert('Profile clicked'),
        },
        {
          id: '2-2',
          label: 'Security',
          onClick: () => alert('Security clicked'),
        },
      ],
    },
  ];

  const addToast = (type: 'success' | 'error') => {
    const id = Date.now();
    setToasts([...toasts, { id, type }]);
  };

  return (
    <div className="app">
      <h1>React Component Library Demo</h1>

      <section className="section">
        <h2>Input Component</h2>
        <Input
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          label="Password"
          type="password"
          clearable
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Input
          label="Search"
          clearable
          onChange={(e) => console.log('Search:', e.target.value)}
        />
      </section>

      <section className="section">
        <h2>Toast Component</h2>
        <div className="button-group">
          <button onClick={() => addToast('success')}>
            Show Success Toast
          </button>
          <button onClick={() => addToast('error')}>Show Error Toast</button>
        </div>

        <div className="toast-container">
          {toasts.map((toast) => (
            <Toast
              key={toast.id}
              message={
                toast.type === 'success'
                  ? 'Operation successful!'
                  : 'Something went wrong!'
              }
              type={toast.type}
              duration={3000}
              onClose={() => setToasts(toasts.filter((t) => t.id !== toast.id))}
            />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Sidebar Menu Component</h2>
        <button className="button" onClick={() => setSidebarOpen(true)}>
          Open Sidebar Menu
        </button>
        <SidebarMenu
          items={menuItems}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          title="Navigation"
        />
      </section>
    </div>
  );
}

export default App;
