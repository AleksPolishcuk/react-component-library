import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import Toast from './Toast';

const meta: Meta<typeof Toast> = {
  title: 'Feedback/Toast',
  component: Toast,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['success', 'error', 'warning', 'info'],
    },
    duration: {
      control: { type: 'number', min: 0, max: 10000, step: 1000 },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Toast>;

export const Success: Story = {
  args: {
    message: 'Operation completed successfully!',
    type: 'success',
    duration: 3000,
  },
};

export const Error: Story = {
  args: {
    message: 'Something went wrong. Please try again.',
    type: 'error',
    duration: 5000,
  },
};

export const Warning: Story = {
  args: {
    message: 'Your session will expire in 5 minutes.',
    type: 'warning',
    duration: 4000,
  },
};

export const Info: Story = {
  args: {
    message: 'New update available. Check it out!',
    type: 'info',
  },
};

export const Closable: Story = {
  args: {
    message: 'You can close this notification manually.',
    type: 'info',
    duration: 0,
    closable: true,
  },
};

export const LongDuration: Story = {
  args: {
    message: 'This toast will stay for 10 seconds',
    type: 'info',
    duration: 10000,
  },
};

// Interactive story
const ToastDemoComponent = () => {
  const [toasts, setToasts] = useState<
    Array<{
      id: number;
      type: 'success' | 'error' | 'warning' | 'info';
      message: string;
    }>
  >([]);
  const [counter, setCounter] = useState(0);

  const addToast = (type: 'success' | 'error' | 'warning' | 'info') => {
    const id = counter;
    setCounter(counter + 1);
    setToasts([
      ...toasts,
      {
        id,
        type,
        message: `${type.charAt(0).toUpperCase() + type.slice(1)} message ${id + 1}`,
      },
    ]);
  };

  const removeToast = (id: number) => {
    setToasts(toasts.filter((toast) => toast.id !== id));
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        <button onClick={() => addToast('success')}>Show Success</button>
        <button onClick={() => addToast('error')}>Show Error</button>
        <button onClick={() => addToast('warning')}>Show Warning</button>
        <button onClick={() => addToast('info')}>Show Info</button>
      </div>
      <div
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          zIndex: 1000,
        }}
      >
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            duration={3000}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </div>
  );
};

export const ToastDemo: Story = {
  render: ToastDemoComponent,
};
