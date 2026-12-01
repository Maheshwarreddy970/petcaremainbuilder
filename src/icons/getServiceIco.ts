import { createElement } from 'react';
import type { ComponentType } from 'react';
import { Stethoscope } from 'lucide-react';
import type { ServiceIconProps } from './IconBase';
import FullBodyGroomingIcon from './FullBodyGroomingIcon';
import BathBlowDryIcon from './BathBlowDryIcon';
import HaircutStylingIcon from './HaircutStylingIcon';
import NailTrimmingIcon from './NailTrimmingIcon';
import EarCleaningIcon from './EarCleaningIcon';
import TeethBrushingIcon from './TeethBrushingIcon';
import FleaTickIcon from './FleaTickIcon';
import SkinCoatCareIcon from './SkinCoatCareIcon';
import PuppyVisitIcon from './PuppyVisitIcon';
import InHomeVisitIcon from './InHomeVisitIcon';
import MaintenanceCleanIcon from './MaintenanceCleanIcon';

export type ServiceIcon = ComponentType<ServiceIconProps>;

// Consultation gets its own icon so it doesn't look like the teeth cleaning card.
// strokeWidth matches the 0.9 hairline of the custom icons.
const ConsultationIcon: ServiceIcon = (props) =>
  createElement(Stethoscope, { strokeWidth: 0.9, ...props });

const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// 1) Exact titles, slugified. Add every new service here.
const EXACT_ICONS: Record<string, ServiceIcon> = {
  // Teeth cleaning
  'full-service-teeth-clean':   TeethBrushingIcon,
  'maintenance-clean':          MaintenanceCleanIcon,
  'teeth-and-gum-consultation': ConsultationIcon,
  'ear-cleaning':               EarCleaningIcon,
  'nail-trimming':              NailTrimmingIcon,
  'puppy-visit':                PuppyVisitIcon,
  'in-home-visits':             InHomeVisitIcon,

  // Grooming
  'dog-full-grooming':          FullBodyGroomingIcon,
  'cat-full-groom':             FullBodyGroomingIcon,
  'dog-bath-and-tidy':          BathBlowDryIcon,
  'dog-bath-only':              BathBlowDryIcon,
  'cat-bath-only':              BathBlowDryIcon,
  'nail-trim-walk-in':          NailTrimmingIcon,

  // Slugs from the original file
  'full-body-grooming':         FullBodyGroomingIcon,
  'bath-and-blow-dry':          BathBlowDryIcon,
  'haircut-and-styling':        HaircutStylingIcon,
  'skin-and-coat-care':         SkinCoatCareIcon,
  'flea-and-tick-treatment':    FleaTickIcon,
  'teeth-brushing':             TeethBrushingIcon,
};

// 2) Keyword fallback for renamed or new titles. Matches whole words only,
//    so "ear" no longer matches "clear", "year", or "heartworm".
//    Order matters: most specific first.
const KEYWORD_RULES: Array<[string[], ServiceIcon]> = [
  [['flea', 'tick', 'pest'], FleaTickIcon],
  [['consult', 'consultation'], ConsultationIcon],
  [['ear', 'ears'], EarCleaningIcon],
  [['teeth', 'tooth', 'dental', 'gum', 'gums'], TeethBrushingIcon],
  [['nail', 'nails', 'claw'], NailTrimmingIcon],
  [['puppy', 'kitten'], PuppyVisitIcon],
  [['home', 'mobile', 'doorstep'], InHomeVisitIcon],
  [['skin', 'coat', 'fur'], SkinCoatCareIcon],
  [['haircut', 'hair', 'cut', 'style', 'styling', 'trim'], HaircutStylingIcon],
  [['bath', 'wash', 'blow', 'dry'], BathBlowDryIcon],
  [['maint', 'maintenance', 'clean', 'brush'], MaintenanceCleanIcon],
  [['full', 'body', 'groom', 'grooming'], FullBodyGroomingIcon],
];

/**
 * Pick the icon for a service.
 * 1) exact match on iconKey or title  2) whole-word keyword match  3) default
 */
export function getServiceIcon(service: { title?: string; iconKey?: string }): ServiceIcon {
  for (const source of [service.iconKey, service.title]) {
    if (!source) continue;
    const icon = EXACT_ICONS[slugify(source)];
    if (icon) return icon;
  }

  const words = new Set(slugify(`${service.iconKey ?? ''} ${service.title ?? ''}`).split('-'));
  for (const [keywords, icon] of KEYWORD_RULES) {
    if (keywords.some((k) => words.has(k))) return icon;
  }

  return FullBodyGroomingIcon;
}