/**
 * variant="full"    -> mostra o pôster inteiro (usado só na Home)
 * variant="texture" -> usa o mesmo arquivo de imagem, mas ampliado e
 *                      posicionado no canto sem texto/logo, para servir
 *                      apenas como textura de fundo nas páginas internas.
 */
export default function PageBackground({ variant = "texture", children }) {
  const className =
    variant === "full"
      ? "page-bg page-bg--full"
      : "page-bg page-bg--texture";

  return (
    <div className={className}>
      <div className="page-bg__overlay" />
      <div className="page-bg__content">{children}</div>
    </div>
  );
}
