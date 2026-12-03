// Named icons used across the site. Data files refer to icons by these names,
// e.g. icon: 'graduation'. Add a new name here to use another lucide icon.
import {
  GraduationCap, Compass, Blocks, Workflow, Code2, Factory, Landmark, HeartPulse, HandHeart, Briefcase,
  Sparkles, MessageSquareText, LayoutDashboard, FileSearch, Bot, ShieldCheck, Lock, Scale, Users, Lightbulb,
  Target, BookOpen, Wrench, Search, Globe2, Database, LineChart, Megaphone, HeartHandshake, Coins, Building2,
  ClipboardCheck, CalendarDays, Rocket, FlaskConical, PlayCircle, CircleCheck, Brain, Layers, Route, School,
  Leaf, Pickaxe, Store, HardHat, Truck, Stethoscope, BookMarked, MapPin, Clock, Mail, Phone, Download,
} from 'lucide-react'

const icons = {
  graduation: GraduationCap, compass: Compass, blocks: Blocks, workflow: Workflow, code: Code2, factory: Factory,
  landmark: Landmark, health: HeartPulse, 'hand-heart': HandHeart, briefcase: Briefcase, sparkles: Sparkles,
  chat: MessageSquareText, dashboard: LayoutDashboard, document: FileSearch, agent: Bot, shield: ShieldCheck,
  lock: Lock, scale: Scale, users: Users, idea: Lightbulb, target: Target, book: BookOpen, wrench: Wrench,
  search: Search, globe: Globe2, database: Database, chart: LineChart, megaphone: Megaphone, handshake: HeartHandshake,
  coins: Coins, building: Building2, checklist: ClipboardCheck, calendar: CalendarDays, rocket: Rocket,
  flask: FlaskConical, play: PlayCircle, check: CircleCheck, brain: Brain, layers: Layers, route: Route,
  school: School, leaf: Leaf, pickaxe: Pickaxe, store: Store, hardhat: HardHat, truck: Truck,
  stethoscope: Stethoscope, glossary: BookMarked, pin: MapPin, clock: Clock, mail: Mail, phone: Phone, download: Download,
}

export default function Icon({ name, className = 'h-5 w-5', strokeWidth = 1.75 }) {
  const C = icons[name] || Sparkles
  return <C className={className} strokeWidth={strokeWidth} aria-hidden="true" />
}
