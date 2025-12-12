import type { Meta, StoryObj } from '@storybook/react';
import { useForm } from 'react-hook-form';
import { Input } from '..';

interface FormData {
  email: string;
  password: string;
}

const meta: Meta = {
  title: 'Examples/Form with React Hook Form',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

const LoginFormComponent = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (data: FormData) => {
    alert(JSON.stringify(data, null, 2));
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      style={{
        maxWidth: '400px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
      }}
    >
      <Input
        label="Email"
        type="email"
        error={errors.email?.message}
        {...register('email', {
          required: 'Email is required',
          pattern: {
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: 'Invalid email address',
          },
        })}
      />

      <Input
        label="Password"
        type="password"
        error={errors.password?.message}
        {...register('password', {
          required: 'Password is required',
          minLength: {
            value: 6,
            message: 'Password must be at least 6 characters',
          },
        })}
      />

      <button
        type="submit"
        style={{
          padding: '12px',
          background: '#646cff',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
        }}
      >
        Submit
      </button>
    </form>
  );
};

export const LoginForm: Story = {
  render: LoginFormComponent,
};
