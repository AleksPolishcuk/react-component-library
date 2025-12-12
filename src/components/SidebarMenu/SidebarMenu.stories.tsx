import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import SidebarMenu from './SidebarMenu';
import type { MenuItem } from './SidebarMenu';

const meta: Meta<typeof SidebarMenu> = {
  title: 'Navigation/SidebarMenu',
  component: SidebarMenu,
  tags: ['autodocs'],
  argTypes: {
    isOpen: { control: 'boolean' },
    title: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof SidebarMenu>;

const sampleItems: MenuItem[] = [
  {
    id: '1',
    label: 'Dashboard',
    icon: '🏠',
    onClick: () => console.log('Dashboard clicked'),
  },
  {
    id: '2',
    label: 'Profile',
    icon: '👤',
    children: [
      {
        id: '2-1',
        label: 'Personal Info',
        onClick: () => console.log('Personal Info clicked'),
      },
      {
        id: '2-2',
        label: 'Settings',
        onClick: () => console.log('Settings clicked'),
      },
    ],
  },
  {
    id: '3',
    label: 'Products',
    icon: '📦',
    children: [
      {
        id: '3-1',
        label: 'All Products',
        onClick: () => console.log('All Products clicked'),
      },
      {
        id: '3-2',
        label: 'Categories',
        children: [
          {
            id: '3-2-1',
            label: 'Electronics',
            onClick: () => console.log('Electronics clicked'),
          },
          {
            id: '3-2-2',
            label: 'Clothing',
            onClick: () => console.log('Clothing clicked'),
          },
        ],
      },
    ],
  },
  {
    id: '4',
    label: 'Orders',
    icon: '📋',
    onClick: () => console.log('Orders clicked'),
  },
  {
    id: '5',
    label: 'Help & Support',
    icon: '❓',
    onClick: () => console.log('Help clicked'),
  },
];

const DefaultComponent = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setIsOpen(true)}>Open Sidebar Menu</button>
      <SidebarMenu
        items={sampleItems}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Main Menu"
      />
    </div>
  );
};

export const Default: Story = {
  render: DefaultComponent,
};

const NestedMenuComponent = () => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <SidebarMenu
      items={sampleItems}
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      title="Deep Menu"
    />
  );
};

export const NestedMenu: Story = {
  render: NestedMenuComponent,
};

const SimpleMenuComponent = () => {
  const [isOpen, setIsOpen] = useState(true);
  const simpleItems: MenuItem[] = [
    { id: '1', label: 'Home', onClick: () => console.log('Home') },
    { id: '2', label: 'About', onClick: () => console.log('About') },
    { id: '3', label: 'Contact', onClick: () => console.log('Contact') },
  ];

  return (
    <SidebarMenu
      items={simpleItems}
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      title="Simple Menu"
    />
  );
};

export const SimpleMenu: Story = {
  render: SimpleMenuComponent,
};
