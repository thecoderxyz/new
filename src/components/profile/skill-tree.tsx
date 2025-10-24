'use client';

import { motion } from 'framer-motion';
import { Code, Palette, Bot } from 'lucide-react';

const skills = [
  {
    name: 'Creative Coding',
    level: 5,
    icon: Code,
    color: 'bg-blue-200 text-blue-800',
    subSkills: [
      { name: 'p5.js', level: 4 },
      { name: 'GLSL Shaders', level: 3 },
    ],
  },
  {
    name: 'Fashion Design',
    level: 4,
    icon: Palette,
    color: 'bg-pink-200 text-pink-800',
    subSkills: [
      { name: 'Pattern Making', level: 4 },
      { name: 'Natural Dyes', level: 2 },
    ],
  },
  {
    name: 'Game Development',
    level: 3,
    icon: Bot,
    color: 'bg-green-200 text-green-800',
    subSkills: [
      { name: 'Pixel Art', level: 5 },
      { name: 'Dialogue Systems', level: 2 },
    ],
  },
];

const SkillNode = ({ name, level, icon: Icon, color, isSubSkill = false }: { name: string; level: number; icon?: React.ElementType; color?: string; isSubSkill?: boolean }) => {
  return (
    <motion.div
      className="flex items-center gap-3"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: level * 0.1 }}
    >
      {!isSubSkill && Icon && (
        <div className={`p-2 rounded-lg ${color}`}>
          <Icon className="h-5 w-5" />
        </div>
      )}
      <div className="flex-1">
        <div className="flex justify-between items-center mb-1">
          <p className={`font-medium ${isSubSkill ? 'text-sm' : ''}`}>{name}</p>
          <p className={`text-xs font-semibold ${isSubSkill ? 'text-muted-foreground' : 'text-foreground'}`}>Lv. {level}</p>
        </div>
        <div className="w-full bg-secondary rounded-full h-2.5">
          <motion.div
            className="bg-primary h-2.5 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${level * 20}%` }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default function SkillTree() {
  return (
    <div className="space-y-6">
      {skills.map((skill) => (
        <div key={skill.name}>
          <SkillNode name={skill.name} level={skill.level} icon={skill.icon} color={skill.color} />
          {skill.subSkills.length > 0 && (
            <div className="mt-4 pl-8 border-l-2 border-dashed border-border ml-5 space-y-4">
              {skill.subSkills.map((sub) => (
                <SkillNode key={sub.name} name={sub.name} level={sub.level} isSubSkill={true} />
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
