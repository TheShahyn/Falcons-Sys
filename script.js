document.addEventListener("DOMContentLoaded", () => {

    // =========================================================================
    // 1. شاشة تسجيل الدخول (login.html)
    // =========================================================================
    const loginBtn = document.getElementById("login-btn");
    if (loginBtn) {
        const usernameInput = document.getElementById("username");
        const passwordInput = document.getElementById("password");
        const exitBtn = document.getElementById("exit-btn");
        const backspaceBtn = document.getElementById("backspace-btn");
        const keyButtons = document.querySelectorAll(".key-btn");

        let activeInput = usernameInput;

        function setActiveInput(inputElement) {
            activeInput = inputElement;
            usernameInput.style.outline = "none";
            passwordInput.style.outline = "none";
            activeInput.style.outline = "4px solid #808080";
        }

        setActiveInput(usernameInput);

        usernameInput.addEventListener("focus", () => setActiveInput(usernameInput));
        passwordInput.addEventListener("focus", () => setActiveInput(passwordInput));

        keyButtons.forEach((btn) => {
            if (btn.id === "backspace-btn") return;
            btn.addEventListener("click", () => {
                if (activeInput) {
                    activeInput.value += btn.textContent;
                    activeInput.focus();
                }
            });
        });

        if (backspaceBtn) {
            backspaceBtn.addEventListener("click", () => {
                if (activeInput && activeInput.value.length > 0) {
                    activeInput.value = activeInput.value.slice(0, -1);
                    activeInput.focus();
                }
            });
        }

        function handleLogin() {
            const user = usernameInput.value.trim();
            const pass = passwordInput.value.trim();

            if (user === "ay" && pass === "121105") {
                window.location.href = "dashboard.html";
            } else {
                alert("اسم المستخدم أو كلمة المرور غير صحيحة!");
                passwordInput.value = "";
                setActiveInput(usernameInput);
            }
        }

        loginBtn.addEventListener("click", handleLogin);

        document.addEventListener("keydown", (e) => {
            if (e.key === "Enter") handleLogin();
        });

        if (exitBtn) {
            exitBtn.addEventListener("click", () => {
                usernameInput.value = "";
                passwordInput.value = "";
                setActiveInput(usernameInput);
            });
        }
    }

    // =========================================================================
    // 2. الشاشة الرئيسية (dashboard.html)
    // =========================================================================
    const dashGrid = document.querySelector(".dash-grid");
    if (dashGrid) {
        const cards = document.querySelectorAll(".dash-card");
        const captainModal = document.getElementById("change-captain-modal");
        const closeCaptainModalBtn = document.getElementById("close-captain-modal-btn");
        const approveCaptainBtn = document.getElementById("approve-captain-btn");

        function openCaptainModal() {
            if (captainModal) captainModal.classList.add("active");
        }

        function closeCaptainModal() {
            if (captainModal) captainModal.classList.remove("active");
        }

        // دالة إغلاق اليوم وتصفير التقرير بشرط عدم وجود ترابيزات مفتوحة أو مطبوعة
        function handleEndDay() {
            const tableStatuses = JSON.parse(localStorage.getItem("tableStatuses") || "{}");

            // البحث عن أي ترابيزة حالتها "occupied" (عليها طلب) أو "printed" (طبعت)
            const busyTables = Object.entries(tableStatuses)
                .filter(([_, status]) => status === "occupied" || status === "printed")
                .map(([tableNum]) => `T.${tableNum}`);

            if (busyTables.length > 0) {
                alert(
                    `مينفعش تقفل اليوم دلوقتي! لسه في ترابيزات عليها طلب أو مطبوعة متصفّتش:\n(${busyTables.join(" , ")})`
                );
                return;
            }

            const confirmEnd = confirm("هل أنت متأكد من إغلاق اليوم وتصفير التقرير بالكامل؟");
            if (!confirmEnd) return;

            // تصفير بيانات التقرير بالكامل
            localStorage.removeItem("reportData");
            alert("تم إغلاق اليوم بنجاح وتصفير التقرير.");
        }

        cards.forEach((card) => {
            card.addEventListener("click", () => {
                const action = card.getAttribute("data-action");

                switch (action) {
                    case "change-captain":
                        openCaptainModal();
                        break;
                    case "end-day":
                        handleEndDay();
                        break;
                    case "logout":
                    case "switch-user":
                        window.location.href = "login.html";
                        break;
                    case "tables":
                        window.location.href = "tables.html";
                        break;
                    case "reports":
                        window.location.href = "report.html";
                        break;
                    default:
                        console.log("Action clicked:", action);
                        break;
                }
            });
        });

        if (closeCaptainModalBtn) closeCaptainModalBtn.addEventListener("click", closeCaptainModal);
        if (approveCaptainBtn) approveCaptainBtn.addEventListener("click", closeCaptainModal);
    }
    // =========================================================================
    // 3. شاشة الترابيزات (tables.html)
    // =========================================================================
    const tablesGrid = document.getElementById("tables-grid");
    if (tablesGrid) {
        const backBtn = document.getElementById("back-btn");
        const exitBtn = document.getElementById("exit-btn");
        const gate1Btn = document.getElementById("gate1-btn");
        const gate2Btn = document.getElementById("gate2-btn");
        const countReadyEl = document.getElementById("count-ready");
        const countOccupiedEl = document.getElementById("count-occupied");
        const countPrintedEl = document.getElementById("count-printed");

        if (backBtn) {
            backBtn.addEventListener("click", () => {
                window.location.href = "dashboard.html";
            });
        }

        if (exitBtn) {
            exitBtn.addEventListener("click", () => {
                window.location.href = "login.html";
            });
        }

        const gatesData = {
            gate1: [
                { num: 1, status: "ready" }, { num: 2, status: "ready" }, { num: 3, status: "ready" },
                { num: 4, status: "ready" }, { num: 5, status: "ready" }, { num: 6, status: "ready" },
                { num: 7, status: "ready" }, { num: 8, status: "ready" }, { num: 9, status: "ready" },
                { num: 10, status: "ready" }, { num: 11, status: "ready" }, { num: 12, status: "ready" },
                { num: 13, status: "ready" }, { num: 14, status: "ready" }, { num: 15, status: "ready" }
            ],
            gate2: [
                { num: 21, status: "ready" }, { num: 22, status: "ready" }, { num: 23, status: "ready" },
                { num: 24, status: "ready" }, { num: 25, status: "ready" }, { num: 26, status: "ready" },
                { num: 27, status: "ready" }, { num: 28, status: "ready" }, { num: 29, status: "ready" },
                { num: 30, status: "ready" }, { num: 31, status: "ready" }, { num: 32, status: "ready" },
                { num: 33, status: "ready" }, { num: 34, status: "ready" }, { num: 35, status: "ready" }
            ]
        };

        function renderTables(gateKey) {
            const savedStatuses = JSON.parse(localStorage.getItem("tableStatuses") || "{}");
            const tables = gatesData[gateKey].map((t) => ({
                ...t,
                status: savedStatuses[t.num] || t.status
            }));

            if (gate1Btn && gate2Btn) {
                gate1Btn.classList.toggle("active", gateKey === "gate1");
                gate2Btn.classList.toggle("active", gateKey === "gate2");
            }

            tablesGrid.innerHTML = "";
            tables.forEach((table) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = `table-btn ${table.status}`;
                btn.textContent = table.num;
                btn.dataset.table = table.num;
                tablesGrid.appendChild(btn);
            });

            if (countReadyEl) countReadyEl.textContent = tables.filter((t) => t.status === "ready").length;
            if (countOccupiedEl) countOccupiedEl.textContent = tables.filter((t) => t.status === "occupied").length;
            if (countPrintedEl) countPrintedEl.textContent = tables.filter((t) => t.status === "printed").length;
        }

        tablesGrid.addEventListener("click", (e) => {
            const tableBtn = e.target.closest(".table-btn");
            if (!tableBtn) return;

            const tableNum = tableBtn.dataset.table;
            localStorage.setItem("selectedTable", tableNum);
            window.location.href = "pos.html";
        });

        if (gate1Btn) gate1Btn.addEventListener("click", () => renderTables("gate1"));
        if (gate2Btn) gate2Btn.addEventListener("click", () => renderTables("gate2"));

        renderTables("gate1");
    }

    // =========================================================================
    // 4. شاشة الكاشير والأوردرات (pos.html)
    // =========================================================================
    const posContainer = document.querySelector(".pos-container");
    if (posContainer) {
        const tableNumberEl = document.getElementById("table-number");
        const receiptItemsEl = document.getElementById("receipt-items");
        const discountValEl = document.getElementById("discount-val");
        const totalValEl = document.getElementById("total-val");
        const catButtons = document.querySelectorAll(".cat-btn");
        const productsGrid = document.getElementById("products-grid");

        const sendOrderBtn = document.getElementById("send-order");
        const cancelOrderBtn = document.getElementById("cancel-order");
        const printReceiptBtn = document.getElementById("print-receipt");
        const payCashBtn = document.getElementById("pay-cash");
        const payVisaBtn = document.getElementById("pay-visa");
        const addNoteBtn = document.getElementById("add-note");

        const selectedTable = localStorage.getItem("selectedTable") || "12";
        tableNumberEl.textContent = `T.${selectedTable}`;

        const menuData = {
            "ice-coffee": [
                { name: "Ice Latte", price: 172, img: "./Ice Latte.jfif" },
                { name: "Ice Spanish Latte", price: 204, img: "./Ice Spanish Latte.jfif" },
                { name: "Ice Flat White", price: 180, img: "./Ice Flat White.jfif" },
                { name: "Ice Salted Caramel", price: 195, img: "./Ice Salted Caramel.jfif" }
            ],
            "milkshake": [
                { name: "MilkShake Pistacio", price: 210, img: "./MilkShake GreenHeaven.jfif" },
                { name: "MilkShake Chocolate", price: 190, img: "./MilkShake Chocolate.jfif" },
                { name: "MilkShake Mango", price: 185, img: "./MilkShake Mango.jfif" },
                { name: "MilkShake Strawberry", price: 185, img: "./MilkShake Strawberry.jfif" }
            ],
            "mocktail": [
                { name: "Blueberry Mocktail", price: 165, img: "./Blueberry Mocktail.jfif" },
                { name: "Passion Fruit Mocktail", price: 175, img: "./Passion fruit Mocktail.jfif" },
                { name: "Strawberry Mocktail", price: 160, img: "./Strawberry Mocktail.jfif" }
            ]
        };

        const savedOrders = JSON.parse(localStorage.getItem("posOrders") || "{}");
        let currentOrder = savedOrders[selectedTable] ? [...savedOrders[selectedTable]] : [];
        let discount = 0;

        function renderReceipt() {
            receiptItemsEl.innerHTML = "";
            let subtotal = 0;

            currentOrder.forEach((item, index) => {
                subtotal += item.price;

                const row = document.createElement("div");
                row.className = "receipt-row";
                row.style.cursor = "pointer";
                row.title = "اضغط لحذف الصنف";
                row.innerHTML = `
                    <span>${item.name}</span>
                    <span>${item.price}</span>
                `;

                row.addEventListener("click", () => {
                    currentOrder.splice(index, 1);
                    renderReceipt();
                });

                receiptItemsEl.appendChild(row);
            });

            const finalTotal = Math.max(0, subtotal - discount);
            discountValEl.textContent = discount.toFixed(1);
            totalValEl.textContent = finalTotal;
        }

        function renderProducts(categoryKey) {
            const items = menuData[categoryKey] || [];
            productsGrid.innerHTML = "";

            items.forEach((product) => {
                const card = document.createElement("div");
                card.className = "product-card";
                card.innerHTML = `
                    <img src="${product.img}" alt="${product.name}">
                    <span>${product.name}</span>
                `;

                card.addEventListener("click", () => {
                    currentOrder.push({ name: product.name, price: product.price });
                    renderReceipt();
                });

                productsGrid.appendChild(card);
            });
        }

        catButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                catButtons.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");

                const category = btn.getAttribute("data-category");
                renderProducts(category);
            });
        });

        sendOrderBtn.addEventListener("click", () => {
            if (currentOrder.length === 0) {
                alert("الفاتورة فارغة! اختر أصناف أولاً.");
                return;
            }

            const allOrders = JSON.parse(localStorage.getItem("posOrders") || "{}");
            allOrders[selectedTable] = currentOrder;
            localStorage.setItem("posOrders", JSON.stringify(allOrders));

            const tableStatuses = JSON.parse(localStorage.getItem("tableStatuses") || "{}");
            tableStatuses[selectedTable] = "occupied";
            localStorage.setItem("tableStatuses", JSON.stringify(tableStatuses));

            window.location.href = "tables.html";
        });

        cancelOrderBtn.addEventListener("click", () => {
            window.location.href = "tables.html";
        });

        printReceiptBtn.addEventListener("click", () => {
            if (currentOrder.length === 0) {
                alert("الفاتورة فارغة! مفيش أصناف للطباعة.");
                return;
            }

            const allOrders = JSON.parse(localStorage.getItem("posOrders") || "{}");
            allOrders[selectedTable] = currentOrder;
            localStorage.setItem("posOrders", JSON.stringify(allOrders));

            const tableStatuses = JSON.parse(localStorage.getItem("tableStatuses") || "{}");
            tableStatuses[selectedTable] = "printed";
            localStorage.setItem("tableStatuses", JSON.stringify(tableStatuses));

            const now = new Date();
            const dateStr = now.toLocaleDateString("en-GB");
            const timeStr = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

            document.getElementById("print-table-num").textContent = `ترابيزة: T.${selectedTable}`;
            document.getElementById("print-date-time").textContent = `${dateStr} - ${timeStr}`;

            const printItemsBody = document.getElementById("print-items-body");
            printItemsBody.innerHTML = "";
            let subtotal = 0;

            currentOrder.forEach((item) => {
                subtotal += item.price;
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td style="text-align: right;">${item.name}</td>
                    <td style="text-align: left; font-family: 'Comic Neue', sans-serif;">${item.price}</td>
                `;
                printItemsBody.appendChild(tr);
            });

            const finalTotal = Math.max(0, subtotal - discount);
            document.getElementById("print-subtotal").textContent = subtotal;
            document.getElementById("print-discount").textContent = discount.toFixed(1);
            document.getElementById("print-final-total").textContent = finalTotal;

            window.print();
        });

        function closeAndSettleTable(method) {
            if (currentOrder.length === 0) {
                alert("الفاتورة فارغة! مفيش شيك يتقفل.");
                return;
            }

            // حساب إجمالي الشيك الحالي
            const subtotal = currentOrder.reduce((sum, item) => sum + item.price, 0);
            const finalTotal = Math.max(0, subtotal - discount);

            // تحديث بيانات التقرير في localStorage
            const defaultReport = {
                cashAmount: 0,
                cashCount: 0,
                visaAmount: 0,
                visaCount: 0,
                clAmount: 0,
                clCount: 0,
                discountAmount: 0,
                discountCount: 0
            };

            const reportData = {
                ...defaultReport,
                ...JSON.parse(localStorage.getItem("reportData") || "{}")
            };

            if (method === "كاش") {
                reportData.cashAmount += finalTotal;
                reportData.cashCount += 1;
            } else if (method === "فيزا") {
                reportData.visaAmount += finalTotal;
                reportData.visaCount += 1;
            }

            if (discount > 0) {
                reportData.discountAmount += discount;
                reportData.discountCount += 1;
            }

            localStorage.setItem("reportData", JSON.stringify(reportData));

            // مسح طلب الترابيزة وإرجاعها لحالة "جاهزة"
            const allOrders = JSON.parse(localStorage.getItem("posOrders") || "{}");
            delete allOrders[selectedTable];
            localStorage.setItem("posOrders", JSON.stringify(allOrders));

            const tableStatuses = JSON.parse(localStorage.getItem("tableStatuses") || "{}");
            tableStatuses[selectedTable] = "ready";
            localStorage.setItem("tableStatuses", JSON.stringify(tableStatuses));

            alert(`تم إغلاق الشيك (${method}) بقيمة ${finalTotal} وتحديث التقرير.`);
            window.location.href = "tables.html";
        }

        payCashBtn.addEventListener("click", () => closeAndSettleTable("كاش"));
        payVisaBtn.addEventListener("click", () => closeAndSettleTable("فيزا"));

        addNoteBtn.addEventListener("click", () => {
            const note = prompt("اكتب ملحوظة للأوردر:");
            if (note && note.trim() !== "") {
                currentOrder.push({ name: `* ${note.trim()}`, price: 0 });
                renderReceipt();
            }
        });

        renderProducts("ice-coffee");
        renderReceipt();
    }

    // =========================================================================
    // 5. شاشة التقرير (report.html)
    // =========================================================================
    const reportScreen = document.querySelector(".report-screen");
    if (reportScreen) {
        const closeReportBtn = document.getElementById("close-report-btn");
        const printReportBtn = document.getElementById("print-report-btn");
        const printedAtEl = document.getElementById("printed-at");

        const grandTotalEl = document.getElementById("report-grand-total");
        const cashAmountEl = document.getElementById("cash-amount");
        const cashCountEl = document.getElementById("cash-count");
        const visaAmountEl = document.getElementById("visa-amount");
        const visaCountEl = document.getElementById("visa-count");
        const clAmountEl = document.getElementById("cl-amount");
        const clCountEl = document.getElementById("cl-count");
        const discountAmountEl = document.getElementById("discount-amount");
        const discountCountEl = document.getElementById("discount-count");

        const savedReport = JSON.parse(localStorage.getItem("reportData") || "{}");
        const cashAmount = Number(savedReport.cashAmount) || 0;
        const cashCount = Number(savedReport.cashCount) || 0;
        const visaAmount = Number(savedReport.visaAmount) || 0;
        const visaCount = Number(savedReport.visaCount) || 0;
        const clAmount = Number(savedReport.clAmount) || 0;
        const clCount = Number(savedReport.clCount) || 0;
        const discountAmount = Number(savedReport.discountAmount) || 0;
        const discountCount = Number(savedReport.discountCount) || 0;

        const grandTotal = cashAmount + visaAmount + clAmount - discountAmount;

        if (grandTotalEl) grandTotalEl.textContent = Math.max(0, grandTotal);
        if (cashAmountEl) cashAmountEl.textContent = cashAmount;
        if (cashCountEl) cashCountEl.textContent = cashCount;
        if (visaAmountEl) visaAmountEl.textContent = visaAmount;
        if (visaCountEl) visaCountEl.textContent = visaCount;
        if (clAmountEl) clAmountEl.textContent = clAmount;
        if (clCountEl) clCountEl.textContent = clCount;
        if (discountAmountEl) discountAmountEl.textContent = discountAmount;
        if (discountCountEl) discountCountEl.textContent = discountCount;

        if (closeReportBtn) {
            closeReportBtn.addEventListener("click", () => {
                window.location.href = "dashboard.html";
            });
        }

        if (printReportBtn) {
            printReportBtn.addEventListener("click", () => {
                if (printedAtEl) {
                    const now = new Date();
                    const day = String(now.getDate()).padStart(2, "0");
                    const month = String(now.getMonth() + 1).padStart(2, "0");
                    const year = now.getFullYear();

                    let hours = now.getHours();
                    const minutes = String(now.getMinutes()).padStart(2, "0");
                    const ampm = hours >= 12 ? "PM" : "AM";
                    hours = hours % 12 || 12;

                    printedAtEl.innerHTML = `${day}/${month}/${year}&nbsp;&nbsp;&nbsp;${hours}:${minutes} ${ampm}`;
                }

                window.print();
            });
        }
    }
})