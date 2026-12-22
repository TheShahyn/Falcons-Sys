sequenceDiagram
    actor Cashier
    participant UI as POS Interface
    participant TableMgr as Table Manager
    participant OrderSvc as Order Service
    participant PaymentSvc as Payment Service

    Cashier->>UI: Select Table
    UI->>TableMgr: getTableStatus(tableId)
    TableMgr-->>UI: Status: Available / Occupied

    Cashier->>UI: Add Menu Items
    UI->>OrderSvc: createOrUpdateOrder(tableId, items)
    OrderSvc-->>UI: Updated Subtotal & Tax

    Cashier->>UI: Settle Check (Cash / Visa)
    UI->>PaymentSvc: processPayment(orderId, method, amount)
    PaymentSvc-->>OrderSvc: Mark Order PAID
    OrderSvc->>TableMgr: releaseTable(tableId)
    TableMgr-->>UI: Table Available
    UI-->>Cashier: Display Receipt
