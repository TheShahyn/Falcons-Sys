# User Stories - Falcons POS

## Authentication & Shift Management
- **US-01:** As a **Cashier**, I want to log in using a numeric PIN keypad so that I can start working quickly on a touch screen.
  - *Acceptance Criteria:* Valid PIN opens the POS workspace; invalid PIN shows an error without exposing the PIN.
- **US-02:** As a **Cashier**, I want to open a shift with an opening cash amount so that cash accountability starts accurately.
  - *Acceptance Criteria:* Shift status becomes `OPEN` and opening balance is recorded.
- **US-03:** As a **Cashier**, I want to close my shift and enter actual counted cash so that variances are flagged before handover.
  - *Acceptance Criteria:* System calculates expected vs. actual cash variance and locks the shift.

## Tables & Orders
- **US-04:** As a **Waiter / Cashier**, I want to view table statuses (Available, Occupied, Reserved, Pending Payment) so that I can seat guests without conflicts.
  - *Acceptance Criteria:* Clicking a table opens its active order context or starts a new ticket.
- **US-05:** As a **Waiter / Cashier**, I want to filter menu items by category (Hot Drinks, Cold Drinks, Desserts, etc.) and add/adjust quantities so that orders are entered fast.
  - *Acceptance Criteria:* Subtotal and tax recalculate immediately on every change.

## Settlement & Reporting
- **US-06:** As a **Cashier**, I want to settle a table check via Cash or Visa so that bills can be closed cleanly.
  - *Acceptance Criteria:* Payment marks the check as `PAID` and frees/updates the table state.
- **US-07:** As a **Manager**, I want to access End-of-Day (EOD) sales reports behind a manager gate so that daily revenue and payment methods stay protected.
  - *Acceptance Criteria:* Unauthorized PIN is rejected; authorized PIN reveals total sales, Cash vs. Visa breakdown, and shift summaries.