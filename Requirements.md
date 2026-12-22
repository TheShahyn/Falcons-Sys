# Software Requirements Specification (SRS) - Falcons POS

## 1. Business Requirements
- **BR-1:** Reduce order-to-checkout processing time during peak cafe hours by at least 30%.
- **BR-2:** Eliminate cash drawer discrepancies across staff shifts through mandatory shift handover logging.
- **BR-3:** Provide management with accurate, tamper-resistant daily sales reports to support inventory and financial decisions.

## 2. User Requirements
- **UR-1:** As a cashier/waiter, I want to log in quickly using a numeric keypad so I can access the system without typing complex passwords.
- **UR-2:** As a cashier, I want to open and close my shift with starting and ending cash balances so my financial responsibility is clearly tracked.
- **UR-3:** As a waiter, I want to view all cafe tables and their occupancy status on one screen to manage customer seating and orders efficiently.
- **UR-4:** As a cashier, I want to settle checks using Cash or Visa and generate an itemized receipt for the customer.
- **UR-5:** As a cafe manager, I want to view protected end-of-day sales reports to audit total revenue and payment method breakdowns.

## 3. Domain Requirements
- **DR-1 (Tax & Service Calculation):** All orders must comply with local cafe VAT/tax rates and optional dine-in service charges before final check settlement.
- **DR-2 (Shift Continuity):** A new cashier shift cannot be initiated while a previous shift remains unclosed on the same terminal.
- **DR-3 (Table State Integrity):** A table marked as "Occupied" cannot be closed or reset until all associated active orders are settled or voided by an authorized user.
- **DR-4 (Financial Auditability):** Completed transactions cannot be deleted; adjustments must be logged as refunds/voids with manager authorization.

## 4. System Requirements

### 4.1 Functional Requirements
- **FR-1 Authentication:** The system shall authenticate users via a 4-to-6 digit numeric PIN on a touch keypad interface.
- **FR-2 Shift Management:** The system shall allow authorized staff to start a shift (recording opening cash) and end a shift (reconciling expected vs. actual cash).
- **FR-3 Table Management:** The system shall display an interactive floor/table map indicating table states (Available, Occupied, Reserved, Pending Payment).
- **FR-4 Menu & Order Entry:** The system shall categorize menu items (e.g., Hot Beverages, Cold Drinks, Desserts) and allow adding, removing, or modifying item quantities per table.
- **FR-5 Check Settlement:** The system shall calculate subtotals, taxes, and totals, and process payments via Cash or Visa.
- **FR-6 End-of-Day (EOD) Reporting:** The system shall restrict access to the EOD sales dashboard via a manager PIN and display total sales, cash vs. card totals, and shift summaries.

### 4.2 Non-Functional Requirements
- **NFR-1 Usability:** The UI shall feature large touch targets suitable for tablet/POS screens with minimal clicks per order.
- **NFR-2 Performance:** Menu filtering and table switching shall respond in under 200 milliseconds.
- **NFR-3 Security:** Manager-level actions (voiding orders, viewing EOD reports) shall require elevated PIN verification.
- **NFR-4 Reliability:** Order states shall persist locally in browser storage (`localStorage` / `sessionStorage`) to prevent data loss on accidental page refresh.