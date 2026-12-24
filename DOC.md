# Falcons POS & Table Management System — Technical Documentation

## 1. System Overview
Falcons POS is a web-based Point-of-Sale (POS) and table-management application designed for cafés and restaurants. It translates Figma UI screens into an interactive HTML, CSS, and JavaScript prototype covering:
- Numeric keypad staff authentication
- Shift opening, handover, and closing
- Multi-gate table status tracking and order entry
- Categorized food and beverage menus
- Cash and Visa check settlement
- Gated End-of-Day (EOD) sales reporting

## 2. Architecture & Folder Structure
- **Presentation Layer (UI):** HTML5 templates, CSS3 layout/responsive rules, touch-friendly keypad and modals.
- **State & Business Logic (JS):** Modules/controllers responsible for shift state, active table tickets, tax/total calculation, and payment settlement.
- **Persistence Layer:** Browser storage (`localStorage` / `sessionStorage`) for prototype continuity across refreshes, structured to be replaceable by a backend API.
- **Documentation & Diagrams:** Markdown specifications and Mermaid diagrams stored under the root and `Diagrams/`.

## 3. Core Workflows
1. **Authentication & Shift Start:** Staff enter a PIN on the keypad -> system validates role -> cashier opens a shift with an opening cash balance.
2. **Table Ordering:** Staff select a table -> filter menu items by category -> add/adjust quantities -> totals update dynamically.
3. **Settlement:** Cashier chooses Cash or Visa -> payment is recorded -> order is marked `PAID` -> table returns to `Available`.
4. **Shift Handover & EOD Report:** Cashier enters counted cash to compute variance; manager PIN unlocks daily totals and payment breakdowns.

## 4. SOLID Design Mapping
- **S (Single Responsibility):** Separate UI rendering, order calculations, payment processing, and storage persistence.
- **O (Open/Closed):** Support new payment methods (e.g., Cash, Visa, InstaPay) via a shared payment interface without rewriting checkout flow.
- **L (Liskov Substitution):** Any specialized report or payment handler must satisfy base contracts without breaking callers.
- **I (Interface Segregation):** Split waiter ordering actions from manager-only voiding and EOD reporting permissions.
- **D (Dependency Inversion):** Keep order/report services dependent on storage/repository abstractions rather than direct `localStorage` calls.

## 5. Git & Branching Workflow
- Create a branch per task/member (e.g., `docs/documentation`, `feat/table-settlement`).
- Commit atomic changes with clear messages.
- Open a Pull Request into `main`, review, and merge.

## 6. Known Limitations & Next Steps
- Client-side storage is suitable for prototyping; production requires server-side authentication, database transactions, and receipt printing integration.
- Add automated unit tests for tax/rounding logic, split-bill edge cases, and shift variance calculations.