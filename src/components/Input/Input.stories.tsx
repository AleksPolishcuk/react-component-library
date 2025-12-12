import type { Meta, StoryObj } from '@storybook/react';
import Input from './Input';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'password', 'number', 'email'],
    },
    clearable: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    label: 'Default Input',
    placeholder: 'Type something...',
    onChange: (e) => console.log('Value:', e.target.value),
  },
};

export const PasswordInput: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
  },
};

export const ClearableInput: Story = {
  args: {
    label: 'Clearable Input',
    clearable: true,
    placeholder: 'Type and clear...',
  },
};

export const WithError: Story = {
  args: {
    label: 'Input with error',
    error: 'This field is required',
    placeholder: 'Invalid input',
  },
};

export const DisabledInput: Story = {
  args: {
    label: 'Disabled Input',
    disabled: true,
    placeholder: 'Cannot edit this',
  },
};
