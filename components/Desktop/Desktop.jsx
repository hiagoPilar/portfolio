import { Modal, TitleBar, useModal } from "@react95/core";
import { useWindowsStore } from "../../store/windows";
import React, { useState } from "react";
import "../../styles/desktop.css";
import Icon from "./Icon";
import Window from "./Window";

export default function Desktop() {
  //lista inicial de icons
  const icons = [
    {
      id: "proj1",
      label: "Projeto 1",
      icon: <span style={{ fontSize: 40 }}>📁</span>,
      position: "left",
    },
    {
      id: "proj2",
      label: "Projeto 2",
      icon: <span style={{ fontSize: 40 }}>📝</span>,
      position: "left",
    },
    {
      id: "proj3",
      label: "Projeto 3",
      icon: <span style={{ fontSize: 40 }}>💻</span>,
      position: "left",
    },
    {
      id: "proj4",
      label: "Projeto 4",
      icon: <span style={{ fontSize: 40 }}>📊</span>,
      position: "left",
    },
    {
      id: "about",
      label: "Sobre",
      icon: <span style={{ fontSize: 40 }}>ℹ️</span>,
      position: "right",
    },
    {
      id: "contact",
      label: "Contato",
      icon: <span style={{ fontSize: 40 }}>📞</span>,
      position: "right",
    },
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

    const windowWidth = 420;
    const windowHeigth = 200;
    const newWin = {
      id: `win_${icon.id}`,
      iconId: icon.id,
      title: icon.label,
      minimized: false,
      left: (window.innerWidth - windowWidth) / 2,
      top: (window.innerHeight - windowHeigth) / 2,
      z: zCounter + 1,
    };

    setZCounter((z) => z + 1);
    setWindows((ws) => [...ws, newWin]);
  }

  function closeWindow(id) {
    setWindows((ws) => ws.filter((w) => w.id !== id));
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
        <div className="icons-left">
          {icons
            .filter((i) => i.position === "left")
            .map((icon) => (
              <Icon
                key={icon.id}
                label={icon.label}
                icon={icon.icon}
                onDoubleClick={() => openWindow(icon)}
              />
            ))}
        </div>

        <div className="icons-right">
          {icons
            .filter((i) => i.position === "right")
            .map((icon) => (
              <Icon
                key={icon.id}
                label={icon.label}
                icon={icon.icon}
                onDoubleClick={() => openWindow(icon)}
              />
            ))}
        </div>

        {windows.map((w) => {
          if (w.minimized) return null;

          return (
            <Window
              key={w.id}
              id={w.id}
              title={w.title}
              position={{ left: w.left, top: w.top, z: w.z }}
              onClose={closeWindow}
              onFocus={focusWindow}
            >
              <div style={{ minHeight: 120 }}>
                <p>
                  Descrição do {w.title} — coloque aqui seu texto, screenshot ou
                  botões.
                </p>

                <div style={{ display: "flex", gap: 8, marginTop: 12 }}></div>
              </div>
            </Window>
          );
        })}
      </div>
    </div>
  );
}
