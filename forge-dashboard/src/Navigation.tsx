import React, { useState } from 'react';
import { motion } from 'framer-motion';

const menuItems = ['Inventory', 'Skills', 'Quests', 'Map', 'Codex'];

interface NavigationProps {}

export const Navigation: React.FC<NavigationProps> = () => {
  const [activeItem, setActiveItem] = useState<string>('Inventory');

  return (
    <nav className="bg-gradient-to-b from-[#2a2422] to-[#1a1410] border-b-4 border-[#8b6914] shadow-lg">
      <div className="max-w-full mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Title */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-[#b8933c] uppercase tracking-widest engraved">
              The Forge of Ingenium
            </h1>
          </div>

          {/* Menu Items */}
          <div className="flex space-x-1">
            {menuItems.map((item) => (
              <motion.button
                key={item}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveItem(item)}
                className={`
                  relative px-6 py-2 text-sm font-semibold uppercase tracking-wider
                  transition-all duration-300 border-2 rounded-sm
                  ${
                    activeItem === item
                      ? 'text-[#b8933c] border-[#8b6914] bg-gradient-to-b from-[#3d322b] to-[#2a2422]'
                      : 'text-[#9a7d2f] border-transparent hover:border-[#8b6914]/50 hover:text-[#b8933c]'
                  }
                `}
                style={{
                  boxShadow: activeItem === item 
                    ? 'inset 0 0 15px rgba(0, 0, 0, 0.5)' 
                    : 'none'
                }}
              >
                {item}
                {activeItem === item && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#b8933c]"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};
