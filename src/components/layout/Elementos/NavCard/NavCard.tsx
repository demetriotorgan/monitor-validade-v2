import type { LucideIcon } from 'lucide-react';
import './NavCard.css'
import { Link } from "react-router-dom";

interface NavCardProps {
    nome: string;
    to: string
    variante?: 'primaria' | 'secundaria';
    icone: LucideIcon;
}

const NavCard = ({ nome, variante, to, icone: Icone }: NavCardProps) => {
    return (
        <Link to={to} className={`nav-card nav-card--${variante}`}>
            <span className="nav-card-icone">
                <Icone aria-hidden="true" />
            </span>
            <span className="nav-card-label">
                {nome}
            </span>
        </Link>
    )
}

export default NavCard