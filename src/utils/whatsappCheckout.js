import { business } from '../config/business'
import { formatCurrency as money } from './formatCurrency'
export function buildMessage(lines, total, { name, phone, fulfilment, notes }) {
  let m = `Hello, I would like to place an order.\n\nCustomer: ${name}\nPhone: ${phone}\n\nORDER DETAILS:\n\n`
  lines.forEach((l, i) => { m += `${i + 1}. ${l.p.name}\n   Quantity: ${l.q}\n   Unit Price: ${money(l.p.price)}\n   Subtotal: ${money(l.p.price * l.q)}\n\n` })
  m += `TOTAL: ${money(total)}\n\nFulfilment: ${fulfilment}.\n${notes ? `Notes: ${notes}\n` : ''}\nPlease confirm product availability and order details.\n\nThank you.`
  return m
}
export const buildUrl = (msg) => `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(msg)}`
