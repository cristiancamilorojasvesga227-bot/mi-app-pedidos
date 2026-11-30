/**
 * Formatea un número como pesos colombianos, p. ej. 36000 -> "$ 36.000 COP".
 * El cálculo se hace siempre con números; el símbolo solo se agrega al mostrar.
 */
export function formatearCOP(valor: number): string {
  const conPuntos = Math.round(valor)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `$ ${conPuntos} COP`;
}
