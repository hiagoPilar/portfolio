import React from "react";
import "../../styles/desktop.css";

/*
  Icon.jsx
  Props:
    - label: texto do ícone
    - icon: emoji ou componente React do ícone
    - onDoubleClick: função que é chamada quando o ícone é duplamente clicado
    - className: classes extras, se necessário
*/

export default function Icon({ label, icon, onDoubleClick, className = "" }) {
  return (
    <div
      className={`icon ${className}`}
      onDoubleClick={onDoubleClick}
      title={`Abrir ${label} (duplo clique)`}
      role="button"
    >
      <div className="thumb" aria-hidden>
        {icon || <div style={{ fontSize: 26 }}>🖥️</div>}
      </div>
      <span>{label}</span>
    </div>
  );
}
