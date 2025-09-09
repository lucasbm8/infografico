

import React from 'react';
import { format } from 'date-fns';

const Infographic = () => {
  // Variáveis
  const titulo = "Título Teste";
  const dataHoje = format(new Date(), 'dd/MM/yyyy');
  const subtitulo = "Subtítulo de teste para visualização rápida";
  
  // Cores da empresa
  const corPrincipal = "#1f7b6e";
  const corCinza = "#7f7f7f";
  const corFundo = "#ffffff";
  const corBorda = "#e0e0e0";

  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="595" 
      height="842" 
      viewBox="0 0 595 842"
      style={{ fontFamily: 'Arial, sans-serif' }}
    >
      {/* Fundo */}
      <rect width="100%" height="100%" fill={corFundo}/>
      
      <g transform="translate(40, 40)">
        {/* Barra lateral esquerda */}
        <rect x="0" y="0" width="8" height="762" rx="4" fill={corPrincipal}/>
        
        <g transform="translate(30, 0)">
          {/* Cabeçalho */}
          <g>
            <g>
              <text 
                x="0" 
                y="18" 
                fontSize="20" 
                fontWeight="bold" 
                fill={corPrincipal}
              >
                {titulo}
              </text>
              <text 
                x="180" 
                y="18" 
                fontSize="16" 
                fill={corCinza} 
                fontWeight="normal"
              >
                {" - "}
              </text>
              <text 
                x="190" 
                y="18" 
                fontSize="16" 
                fill={corCinza} 
                fontWeight="normal"
              >
                {dataHoje}
              </text>
            </g>
            <line 
              x1="0" 
              y1="35" 
              x2="515" 
              y2="35" 
              stroke={corBorda} 
              strokeWidth="1"
            />
            <text 
              x="0" 
              y="60" 
              fontSize="16" 
              fill={corCinza} 
              fontWeight="normal"
            >
              {subtitulo}
            </text>
            <line 
              x1="0" 
              y1="75" 
              x2="515" 
              y2="75" 
              stroke={corBorda} 
              strokeWidth="1"
            />
          </g>

          {/* Container principal com as duas divisões horizontais */}
          <g transform="translate(0, 90)">
            {/* Divisão superior - Destaques e Fatores lado a lado */}
            <g>
              {/* Container Destaques (esquerda) */}
              <g transform="translate(0, 0)">
                <rect 
                  x="0" 
                  y="0" 
                  width="250" 
                  height="300" 
                  fill={corFundo} 
                  stroke={corBorda} 
                  strokeWidth="1" 
                  rx="8"
                />
                <text 
                  x="125" 
                  y="25" 
                  textAnchor="middle" 
                  fontSize="16" 
                  fontWeight="bold" 
                  fill={corPrincipal}
                >
                  Destaques
                </text>
                {/* Área de conteúdo dos destaques */}
                <text 
                  x="125" 
                  y="150" 
                  textAnchor="middle" 
                  fontSize="14" 
                  fill={corCinza} 
                  opacity="0.5"
                >
                  Conteúdo dos Destaques
                </text>
              </g>

              {/* Container Fatores (direita) */}
              <g transform="translate(265, 0)">
                <rect 
                  x="0" 
                  y="0" 
                  width="250" 
                  height="300" 
                  fill={corFundo} 
                  stroke={corBorda} 
                  strokeWidth="1" 
                  rx="8"
                />
                <text 
                  x="125" 
                  y="25" 
                  textAnchor="middle" 
                  fontSize="16" 
                  fontWeight="bold" 
                  fill={corPrincipal}
                >
                  Fatores
                </text>
                {/* Área de conteúdo dos fatores */}
                <text 
                  x="125" 
                  y="150" 
                  textAnchor="middle" 
                  fontSize="14" 
                  fill={corCinza} 
                  opacity="0.5"
                >
                  Conteúdo dos Fatores
                </text>
              </g>
            </g>

            {/* Divisão inferior - Área de conteúdo principal */}
            <g transform="translate(0, 320)">
              <rect 
                x="0" 
                y="0" 
                width="515" 
                height="312" 
                fill={corFundo} 
                stroke={corBorda} 
                strokeWidth="1" 
                rx="8"
              />
              <text 
                x="257.5" 
                y="156" 
                textAnchor="middle" 
                fontSize="14" 
                fill={corCinza} 
                opacity="0.5"
              >
                Área de conteúdo do infográfico
              </text>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
};

export default Infographic;