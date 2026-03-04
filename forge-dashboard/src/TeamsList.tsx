import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Team {
  id: string;
  name: string;
  hasProposed: boolean;
}

const initialTeams: Team[] = [
  { id: 'A', name: 'Team A', hasProposed: false },
  { id: 'B', name: 'Team B', hasProposed: false },
  { id: 'C', name: 'Team C', hasProposed: false },
  { id: 'D', name: 'Team D', hasProposed: false },
  { id: 'E', name: 'Team E', hasProposed: false },
  { id: 'F', name: 'Team F', hasProposed: false },
  { id: 'G', name: 'Team G', hasProposed: false },
  { id: 'H', name: 'Team H', hasProposed: false },
  { id: 'I', name: 'Team I', hasProposed: false },
  { id: 'J', name: 'Team J', hasProposed: false },
  { id: 'K', name: 'Team K', hasProposed: false },
  { id: 'L', name: 'Team L', hasProposed: false },
  { id: 'M', name: 'Team M', hasProposed: false },
];

interface TeamsListProps {}

export const TeamsList: React.FC<TeamsListProps> = () => {
  const [teams, setTeams] = useState<Team[]>(initialTeams);

  const toggleTeam = (teamId: string) => {
    setTeams(prevTeams =>
      prevTeams.map(team =>
        team.id === teamId ? { ...team, hasProposed: !team.hasProposed } : team
      )
    );
  };

  const proposedCount = teams.filter(t => t.hasProposed).length;

  return (
    <div className="h-full flex flex-col texture-leather medieval-border-thick rounded-sm">
      {/* Panel Header */}
      <div className="bg-gradient-to-b from-[#3d322b] to-[#2a2422] border-b-2 border-[#8b6914] px-6 py-4">
        <h2 className="text-xl font-bold text-[#b8933c] uppercase tracking-wider engraved">
          War Bands
        </h2>
        <p className="text-sm text-[#9a7d2f] mt-1 tracking-wide">
          Proposal Registry
        </p>
      </div>

      {/* Teams List */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="space-y-2">
          {teams.map((team, index) => (
            <motion.div
              key={team.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`
                flex items-center gap-4 px-4 py-3 rounded-sm cursor-pointer
                transition-all duration-200 border border-transparent
                ${team.hasProposed 
                  ? 'bg-gradient-to-r from-[#8b6914]/20 to-[#6d5410]/20 border-[#8b6914]/50' 
                  : 'bg-gradient-to-r from-[#2a2422]/60 to-[#1a1410]/60 hover:border-[#8b6914]/30'
                }
              `}
              onClick={() => toggleTeam(team.id)}
            >
              {/* Checkbox */}
              <div className={`checkbox-medieval ${team.hasProposed ? 'checked' : ''}`}></div>

              {/* Team Name */}
              <div className="flex-1">
                <span className={`
                  font-semibold tracking-wide
                  ${team.hasProposed ? 'text-[#b8933c]' : 'text-[#9a7d2f]'}
                `}>
                  {team.name}
                </span>
              </div>

              {/* Status indicator */}
              {team.hasProposed && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-[#b8933c] text-sm font-medium"
                >
                  ✓ Proposed
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer Counter */}
      <div className="bg-gradient-to-b from-[#2a2422] to-[#1a1410] border-t-2 border-[#8b6914] px-6 py-4">
        <div className="flex justify-between items-center">
          <span className="text-[#9a7d2f] text-sm uppercase tracking-wider">
            Proposals Submitted
          </span>
          <span className="text-[#b8933c] text-lg font-bold">
            {proposedCount} / {teams.length}
          </span>
        </div>
      </div>
    </div>
  );
};
