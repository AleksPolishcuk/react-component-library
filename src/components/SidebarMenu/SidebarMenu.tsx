import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './SidebarMenu.module.css';

export interface MenuItem {
  id: string;
  label: string;
  icon?: string;
  children?: MenuItem[];
  onClick?: () => void;
}

interface SidebarMenuProps {
  items: MenuItem[];
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

const SidebarMenu: React.FC<SidebarMenuProps> = ({
  items,
  isOpen,
  onClose,
  title = 'Menu',
}) => {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    setExpandedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const renderMenuItem = (item: MenuItem, level = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.has(item.id);

    return (
      <div key={item.id} className={styles.menuItem}>
        <div
          className={`${styles.menuItemContent} ${level > 0 ? styles.nested : ''}`}
          style={{ paddingLeft: `${level * 20 + 16}px` }}
          onClick={() => {
            if (hasChildren) {
              toggleItem(item.id);
            } else {
              item.onClick?.();
            }
          }}
        >
          {item.icon && <span className={styles.icon}>{item.icon}</span>}
          <span className={styles.label}>{item.label}</span>
          {hasChildren && (
            <span className={styles.arrow}>{isExpanded ? '▼' : '▶'}</span>
          )}
        </div>
        <AnimatePresence>
          {hasChildren && isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              {item.children!.map((child) => renderMenuItem(child, level + 1))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={styles.overlay}
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className={styles.sidebar}
            >
              <div className={styles.header}>
                <h2 className={styles.title}>{title}</h2>
                <button
                  onClick={onClose}
                  className={styles.closeButton}
                  aria-label="Close menu"
                >
                  ×
                </button>
              </div>
              <nav className={styles.menu}>
                {items.map((item) => renderMenuItem(item))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default SidebarMenu;
