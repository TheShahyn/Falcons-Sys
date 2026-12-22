flowchart LR
    Cashier([Cashier / Waiter])
    Manager([Manager])

    subgraph FalconsPOS[Falcons POS System]
        UC1(Login via Keypad)
        UC2(Open / Close Shift)
        UC3(View & Select Tables)
        UC4(Create / Edit Order)
        UC5(Settle Check - Cash/Visa)
        UC6(Void / Refund Order)
        UC7(View EOD Sales Report)
    end

    Cashier --> UC1
    Cashier --> UC2
    Cashier --> UC3
    Cashier --> UC4
    Cashier --> UC5

    Manager --> UC1
    Manager --> UC6
    Manager --> UC7
    UC5 -.->|includes| UC4
