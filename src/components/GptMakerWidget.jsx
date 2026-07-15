import { useEffect } from "react";
import { gptMakerEmbedUrl } from "../data/business";

/**
 * Quando o assistente for publicado no GPTmaker, defina
 * `gptMakerEmbedUrl` em src/data/business.js com a URL/script
 * fornecida pela plataforma. Este componente injeta o script
 * automaticamente assim que a URL existir — nenhum outro
 * arquivo precisa ser alterado.
 */
export default function GptMakerWidget() {
  useEffect(() => {
    if (!gptMakerEmbedUrl) return;

    const script = document.createElement("script");
    script.src = gptMakerEmbedUrl;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return null;
}
