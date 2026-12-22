classDiagram
    class Staff {
        +String id
        +String name
        +Role role
        +login(pin) bool
    }

    class Shift {
        +String shiftId
        +DateTime openedAt
        +DateTime closedAt
        +Float openingCash
        +Float closingCash
        +openShift()
        +closeShift(actualCash) Float
    }

    class Table {
        +String tableId
        +String label
        +TableStatus status
        +assignOrder(order)
        +release()
    }

    class Order {
        +String orderId
        +OrderStatus status
        +addItem(menuItem, qty)
        +removeItem(itemId)
        +calculateTotal() Float
    }

    class MenuItem {
        +String itemId
        +String name
        +String category
        +Float price
    }

    class Payment {
        +String paymentId
        +PaymentMethod method
        +Float amount
        +DateTime paidAt
        +process() bool
    }

    class SalesReport {
        +Date reportDate
        +Float totalCash
        +Float totalVisa
        +Float grandTotal
        +generate()
    }

    Staff "1" --> "*" Shift : operates
    Shift "1" --> "*" Order : tracks
    Table "1" --> "0..1" Order : hosts
    Order "1" --> "*" MenuItem : contains
    Order "1" --> "0..1" Payment : settledBy
    Manager_Report <|-- SalesReport
    SalesReport "1" --> "*" Shift : summarizes
