// --- مصفوفة السلة (لتخزين المنتجات محلياً) ---
let cart = [];

// بيانات المنتجات (تأكدي أن الأسماء مطابقة لما في الـ HTML)
const printnesData = {
    "بوكسات": [
        { name: "بوكس شحن كرتون مقوى", price: 1.2, img: "images/b1.webp" },
        { name: "بوكس هدايا فاخر مغناطيس", price: 4.5, img: "images/b2.webp" }
    ],
    "ورقيات": [
        { name: "كروت شخصية مات", price: 5.0, img: "images/c1.webp" },
        { name: "بروشور إعلاني مطوي", price: 0.8, img: "images/f1.webp" }
    ],
    "ملصقات": [
        { name: "ستيكر منتجات دائري", price: 0.4, img: "images/s1.webp" }
    ]
};

let activeItem = { name: "", base: 0, total: 0 };

// 1. وظيفة عرض المنتجات
function filterShop(cat) {
    const grid = document.getElementById('products-render');
    if(!grid) return;
    grid.innerHTML = "";
    
    let list = [];
    if(cat === 'الكل') {
        Object.values(printnesData).forEach(arr => list.push(...arr));
    } else {
        list = printnesData[cat] || [];
    }

    list.forEach(item => {
        grid.innerHTML += `
            <div class="product-card">
                <div class="p-img">
                    <img src="${item.img}" alt="${item.name}" onerror="this.style.display='none'; this.parentNode.innerText='PRINTNES'">
                </div>
                <div class="p-info">
                    <h3>${item.name}</h3>
                    <p class="p-price">من ${item.price} ريال</p>
                    <button class="btn-select" onclick="openConfig('${item.name}', ${item.price})">
                        <i class="fas fa-cart-plus"></i> إضافة للسلة
                    </button>
                </div>
            </div>
        `;
    });
}

// 2. فتح درج التخصيص
function openConfig(name, price) {
    activeItem = { name: name, base: price, total: price };
    document.getElementById('order-drawer').classList.remove('hidden');
    document.getElementById('d-item-title').innerText = name;
    calculate();
}

// 3. حساب السعر بناءً على الاختيارات
function calculate() {
    const extra = parseFloat(document.getElementById('material').value);
    activeItem.total = activeItem.base + extra;
    document.getElementById('d-total').innerText = activeItem.total.toFixed(2);
}

// 4. الإضافة الفعلية للسلة (بدل ما يروح واتساب فوراً)
function confirmWA() {
    // جمع البيانات المختارة
    const selectedMaterial = document.getElementById('material').selectedOptions[0].text;
    const notes = document.getElementById('d-notes').value || "بدون ملاحظات";

    // إنشاء كائن المنتج المضاف
    const orderItem = {
        name: activeItem.name,
        material: selectedMaterial,
        notes: notes,
        price: activeItem.total
    };

    // إضافة المنتج للمصفوفة
    cart.push(orderItem);

    // تحديث عداد السلة في الهيدر
    updateCartBadge();

    // رسالة نجاح
    alert("تمت إضافة ( " + activeItem.name + " ) إلى السلة بنجاح! يمكنك إتمام الطلب لاحقاً.");

    // إغلاق الدرج
    closeDrawer();
}

// تحديث الرقم اللي فوق الأيقونة
function updateCartBadge() {
    const badge = document.getElementById('cart-dot');
    if(badge) {
        badge.innerText = cart.length;
        badge.style.display = cart.length > 0 ? "flex" : "none";
    }
}

// 5. وظيفة إرسال كل السلة للواتساب (تُستدعى عند الضغط على السلة الكبيرة)
function sendFullCartToWA() {
    if(cart.length === 0) {
        alert("سلة المشتريات فارغة!");
        return;
    }

    let message = `*طلب طباعة جديد من متجر برنتس*%0A---------------------------%0A`;
    let grandTotal = 0;

    cart.forEach((item, index) => {
        message += `*(${index + 1}) المنتج:* ${item.name}%0A*الخامة:* ${item.material}%0A*ملاحظات:* ${item.notes}%0A*السعر:* ${item.price} ريال%0A---------------------------%0A`;
        grandTotal += item.price;
    });

    message += `*الإجمالي النهائي للمشتريات:* ${grandTotal.toFixed(2)} ريال عماني`;
    
    window.open(`https://wa.me/96892111393?text=${message}`, '_blank');
}

function closeDrawer() { document.getElementById('order-drawer').classList.add('hidden'); }

window.onload = () => {
    filterShop('الكل');
    updateCartBadge();
};

function toggleAccordion(header) {
    const item = header.parentElement;
    
    // إغلاق أي سؤال مفتوح آخر (اختياري)
    document.querySelectorAll('.accordion-item').forEach(el => {
        if (el !== item) el.classList.remove('active');
    });

    // تبديل حالة السؤال الحالي
    item.classList.toggle('active');
}