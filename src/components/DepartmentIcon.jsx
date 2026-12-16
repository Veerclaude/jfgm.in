import { Atom, Calculator, FlaskConical, Leaf, Microscope } from 'lucide-react';

const ICON_MAP = {
  chemistry: FlaskConical,
  physics: Atom,
  botany: Leaf,
  mathematics: Calculator,
  zoology: Microscope,
};

export default function DepartmentIcon({ iconKey, size = 22 }) {
  const IconComponent = ICON_MAP[iconKey] || FlaskConical;
  return <IconComponent size={size} aria-hidden="true" />;
}
