import { Modal, TitleBar, useModal } from "@react95/core";
import { useWindowsStore } from "../../store/windows";
import React, { useState } from "react";
import "../../styles/desktop.css";
import Icon from "./Icon";
import Window from "./Window";

export default function Desktop() {
  //lista inicial de icons
  const icons = [
    { id: "proj1", label: "Projeto 1" },
    { id: "proj2", label: "Projeto 2" },
    { id: "proj3", label: "Projeto 3" },
    { id: "proj4", label: "Projeto 4" },
    { id: "about", label: "Sobre" },
    { id: "contact", label: "Contato" },
  ];

  //estado das janelas abertas
  const [windows, setWindows] = useState([]);
  //contador para definir janela principal
  const [zCounter, setZCounter] = useState(1000);

  //funcao para abrir uma janela
  function openWindow(icon) {
    //evita abrir a mesma janela duas vezes
    const alreadyOpen = windows.find((w) => w.iconId === icon.id);
    if (alreadyOpen) {
      setWindows((ws) =>
        ws.map((w) =>
          w.id === alreadyOpen.id
            ? { ...w, minimized: false, z: zCounter + 1 }
            : w
        )
      );
      setZCounter((z) => z + 1);
      return;
    }

    const newWin = {
      id: `win_${icon.id}`,
      iconId: icon.id,
      title: icon.label,
      minimized: false,
      left: 120 + windows.length * 20,
      top: 80 + windows.length * 20,
      z: zCounter + 1,
    };

    setZCounter((z) => z + 1);
    setWindows((ws) => [...ws, newWin]);
  }

  function closeWindow(id) {
    setWindows((ws) => ws.filter((w) => w.id !== id));
  }

  function minimizeWindow(id) {
    setWindows((ws) =>
      ws.map((w) => (w.id === id ? { ...w, minimized: true } : w))
    );
  }

  function restoreWindow(id) {
    setZCounter((z) => z + 1);
    setWindows((ws) =>
      ws.map((w) =>
        w.id === id ? { ...w, minimized: false, z: zCounter + 1 } : w
      )
    );
  }

  function focusWindow(id) {
    setZCounter((z) => z + 1);
    setWindows((ws) =>
      ws.map((w) => (w.id === id ? { ...w, z: zCounter + 1 } : w))
    );
  }

  return (
    <div className="desktop-root">
      <div className="desktop-area">
        <div className="icons-grid" role="list">
          {icons.map((icon) => (
            <Icon
              key={icon.id}
              label={icon.label}
              icon={<span style={{ fontSize: 26 }}>🖥️</span>}
              onDoubleClick={() => openWindow(icon)}
            />
          ))}
        </div>

        {/* Renderiza janelas com Modal do @react95 para ficar com o mesmo estilo */}
        {windows.map((w) => {
          if (w.minimized) return null;

          return (
            <Window
              key={w.id}
              id={w.id}
              title={w.title}
              position={{ left: w.left, top: w.top, z: w.z }}
              onClose={closeWindow}
              onMinimize={minimizeWindow}
              onFocus={focusWindow}
            >
              <div style={{ minHeight: 120 }}>
                <h3 style={{ marginTop: 0 }}>{w.title}</h3>
                <p>
                  Descrição do {w.title} — coloque aqui seu texto, screenshot ou
                  botões.
                </p>

                <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                  <button
                    onClick={() => alert("Abrir demo (coloque link real aqui)")}
                    style={{
                      padding: "6px 10px",
                      border: "1px solid #000",
                      background: "#e7e7e7",
                      cursor: "pointer",
                      fontFamily: "MS Sans Serif",
                      borderRadius: 0,
                    }}
                  >
                    Ver projeto
                  </button>

                  <button
                    onClick={() => minimizeWindow(w.id)}
                    style={{
                      padding: "6px 10px",
                      border: "1px solid #000",
                      background: "#e7e7e7",
                      cursor: "pointer",
                      fontFamily: "MS Sans Serif",
                      borderRadius: 0,
                    }}
                  >
                    Minimizar
                  </button>
                </div>
              </div>
            </Window>
          );
        })}
      </div>

      {/* Taskbar inline (temporária) — quando integrar com WindowBar do @react95, remova esta div */}
      <div className="taskbar-inline" aria-hidden>
        {windows.map((w) => (
          <button
            key={w.id}
            className="taskbar-button"
            onClick={() => restoreWindow(w.id)}
            style={{ zIndex: 9999 }}
          >
            {w.title}
          </button>
        ))}

        <div style={{ marginLeft: "auto", color: "#333" }}>
          {new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>
    </div>
  );
}
