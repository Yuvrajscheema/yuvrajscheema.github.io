import { Bot, BookOpen, Brain, Cpu, Gauge, Layers, Plane, SquareTerminal, Trophy, type LucideIcon } from 'lucide-react';
import type { ArsenalIcon } from '@/data/arsenal';

export const arsenalIcons: Record<ArsenalIcon, LucideIcon> = {
  robot: Bot,
  drone: Plane,
  cpu: Cpu,
  brain: Brain,
  gauge: Gauge,
  trophy: Trophy,
  terminal: SquareTerminal,
  layers: Layers,
  book: BookOpen,
};
