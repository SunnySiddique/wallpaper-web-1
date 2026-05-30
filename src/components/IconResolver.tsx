import React from 'react';
import { 
  Home, 
  Users, 
  Sparkles, 
  Award, 
  Palette, 
  Eye, 
  Gem, 
  CheckCircle, 
  Building, 
  Briefcase, 
  MessageSquare, 
  Layers, 
  Wrench, 
  Quote, 
  Phone, 
  Mail, 
  MapPin, 
  Globe, 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  Calendar, 
  ArrowRight,
  PencilLine,
  Truck,
  ShieldCheck,
  Instagram,
  Facebook,
  Linkedin
} from 'lucide-react';

interface IconResolverProps {
  name: string;
  className?: string;
  size?: number;
}

export const IconResolver: React.FC<IconResolverProps> = ({ name, className = '', size = 20 }) => {
  const icons: Record<string, React.ComponentType<any>> = {
    home: Home,
    users: Users,
    sparkles: Sparkles,
    award: Award,
    palette: Palette,
    eye: Eye,
    gem: Gem,
    checkcircle: CheckCircle,
    building: Building,
    briefcase: Briefcase,
    messagesquare: MessageSquare,
    layers: Layers,
    wrench: Wrench,
    quote: Quote,
    phone: Phone,
    mail: Mail,
    mappin: MapPin,
    globe: Globe,
    chevronleft: ChevronLeft,
    chevronright: ChevronRight,
    star: Star,
    calendar: Calendar,
    arrowright: ArrowRight,
    pencilline: PencilLine,
    truck: Truck,
    shieldcheck: ShieldCheck,
    instagram: Instagram,
    facebook: Facebook,
    linkedin: Linkedin
  };

  const IconComponent = icons[name.toLowerCase()] || HelpIcon;
  return <IconComponent className={className} size={size} />;
};

const HelpIcon = (props: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.size || 20}
    height={props.size || 20}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);
