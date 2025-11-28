import React from "react";
import { Modal, TitleBar } from "@react95/core";

/*
  Window.jsx
  Este componente representa uma JANELA do desktop.

  Props (parâmetros que ele recebe):
    - id → identificador interno da window (ex: "win_proj1")
    - title → título que aparece na barra azul (ex: "Projeto 1")
    - onClose → função para fechar a janela
    - onMinimize → função para minimizar
    - onFocus → função que traz a janela para frente (z-index)
    - position → { left, top, z } controla onde a janela abre na tela e a sobreposição
    - children → conteúdo que vai dentro da janela (texto, imagens, botões etc)
*/

export default function Window({
  id,
  title,
  onClose,
  onMinimize,
  onFocus,
  position,
  children,
}) {
  //posicoes e z-index passados do desktop
  const { left, top, z } = position;

  return (
    <Modal
      icon={null} //mais tarde pode passar um icone real
      title={title}
      style={{
        left: `${left}px`,
        top: `${top}px`,
        position: "absolute",
        zIndex: z,
        width: "420px",
      }}
      titleBarOptions={[
        <TitleBar.Close
          key="close"
          onClick={() => onClose(id)}
          aria-label={`Fechar ${title}`}
        />,
      ]}
      onClick={() => onFocus(id)} //quando clicar na window ela vem pra frente
    >
      {/* clicar na barra vai focar tambem */}
      <div style={{ cursor: "grab" }} onMouseDown={() => onFocus(id)}>
        {/* Titlebar igual às janelas 95 */}

        <div style={{ fontWeight: "bold" }}>{title}</div>

        {/* botao de minimizar */}
        <button
          onClick={() => onMinimize(id)}
          style={{
            width: "16px",
            height: "16px",
            background: "#C0C0C0",
            borderTop: "1px solid #FFFFFF",
            borderLeft: "1px solid #FFFFFF",
            borderRight: "1px solid #000000",
            borderBottom: "1px solid #000000",
            fontSize: "10px",
            fontWeight: "bold",
            fontFamily: "MS Sans Serif",
            cursor: "pointer",
          }}
        >
          _
        </button>
      </div>

      {/* conteudo interno */}
      <Modal.Content>{children}</Modal.Content>
    </Modal>
  );
}
