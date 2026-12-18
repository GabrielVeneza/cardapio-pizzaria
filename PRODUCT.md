# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + TypeScript + Vite (chosen by the owner, same as his other portfolio demos). No backend: menu, settings and owner edits persist in the browser (localStorage). Static deploy on Vercel.

## Users

- **The pizzeria's customer**: on a phone, at home, usually hungry and in a hurry, often arriving from an Instagram or WhatsApp link. Job: pick pizzas (size, half-and-half, crust), drinks and desserts, see the total with delivery, and send the order to the pizzeria's WhatsApp.
- **The pizzeria owner**: on a phone or counter computer during service. Job: pause a sold-out item, change prices, open/close the shop, manage delivery neighborhoods and coupons.
- **Indirect audience**: small-business owners viewing this as a portfolio demo by Gabriel Oliveira, deciding whether to hire him.

## Product Purpose

A digital menu for a delivery pizzeria that replaces "send me the menu photo" conversations: the customer builds the order and it arrives on WhatsApp already formatted, with items, options, address, payment and total. Success = an order sent in under two minutes without any back-and-forth.

## Positioning

Demonstration project for Gabriel Oliveira's portfolio. The business is fictional and must be labeled as a demo on the site.

## Operating Context

Mobile-first; desktop must also work. Orders go out through a `wa.me` link with a pre-filled message. No payment processing; payment method is chosen and paid on delivery.

## Capabilities and Constraints

- Pizza options: sizes, half-and-half (two flavors), stuffed crust.
- Cart with notes per item ("sem cebola").
- Delivery fee and estimated time per neighborhood, or pickup.
- Opening hours: shop open/closed automatically, with notice when closed; owner can force open/closed.
- Discount coupon field in the cart.
- Owner panel: pause items, edit prices, open/close, neighborhoods, coupons. Demo access without real auth (clearly labeled).
- Language: Portuguese (pt-BR), prices in BRL.

## Brand Commitments

- Fictional pizzeria; name and menu are authored for the demo, never presented as a real business.
- Footer credit to Gabriel Oliveira (https://portfolio-lime-nine-54.vercel.app).

## Evidence on Hand

None: no photos, logo or real menu. All content is synthetic and labeled as demonstration.

## Product Principles

1. The order must be finishable with one thumb.
2. The total is always visible and never surprises (delivery and discount shown before sending).
3. The WhatsApp message must be readable by a busy pizzeria worker at a glance.

## Accessibility & Inclusion

WCAG 2.1 AA; respect `prefers-reduced-motion`.
