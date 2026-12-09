import {products} from './menu.js';

export const byId = new Map(products.map(product => [product.id, product]));
export const lineKey = ({id, variant, extra}) => [id, variant, Number(extra)].join(':');
export const unitPrice = (product, variant, extra, quantity) =>
  (product.wholesale && quantity >= 20 ? product.wholesale : product.variants[variant][1]) + (extra ? product.extra : 0);
export const lineTotal = ({id, variant, extra, quantity}) =>
  Math.round(unitPrice(byId.get(id), variant, extra, quantity) * quantity);

export function restore(raw) {
  if (!Array.isArray(raw)) return [];
  const lines = new Map();
  for (const line of raw) {
    const product = byId.get(line?.id);
    if (!product || !Number.isInteger(line.variant) || !product.variants[line.variant]) continue;
    if (typeof line.extra !== 'boolean' || (line.extra && !product.extra)) continue;
    if (typeof line.quantity !== 'number' || !Number.isFinite(line.quantity) || line.quantity < (product.minimum ?? 1) || line.quantity > 999) continue;
    if ((!product.kg && !Number.isInteger(line.quantity)) || Math.abs(line.quantity * 100 - Math.round(line.quantity * 100)) > 0.00001) continue;
    lines.set(lineKey(line), line);
  }
  return [...lines.values()];
}

export function missingMinimum(lines, product) {
  const total = lines.filter(line => line.id === product.id).reduce((sum,line) => sum + line.quantity, 0);
  return total > 0 ? Math.max(0, (product.groupMinimum ?? 0) - total) : 0;
}
