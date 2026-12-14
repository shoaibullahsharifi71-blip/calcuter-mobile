// متغیر برای ذخیره عدد فعلی در نمایشگر
let currentNumber = '0';
// متغیر برای ذخیره عدد قبلی برای محاسبه
let previousNumber = '';
// متغیر برای ذخیره عملیات ریاضی
let operation = '';
// متغیر برای تشخیص اینکه آیا باید نمایشگر پاک شود
let shouldResetDisplay = false;
// متغیر برای ذخیره فرمول نمایش داده شده
let expressionDisplay = '';

// تابع اضافه کردن عدد به نمایشگر
function appendNumber(number) {
    // اگر باید نمایشگر پاک شود، عدد فعلی را خالی کن
    if (shouldResetDisplay) {
        currentNumber = '';
        shouldResetDisplay = false;
    }
    // جلوگیری از اضافه کردن چند نقطه اعشاری
    if (number === '.' && currentNumber.includes('.')) return;
    // حذف صفر اول اگر عدد بزرگتر از صفر است
    if (currentNumber === '0' && number !== '.') {
        currentNumber = number;
    } else {
        currentNumber += number;
    }
    // به‌روزرسانی نمایشگر
    updateDisplay();
    // به‌روزرسانی نمایشگر فرمول
    updateExpression();
}

// تابع اضافه کردن عملیات ریاضی
function appendOperator(op) {
    // اگر عدد قبلی وجود دارد و عملیات قبلی انجام نشده، محاسبه کن
    if (previousNumber !== '' && !shouldResetDisplay) {
        calculate();
    }
    // ذخیره عدد فعلی به عنوان عدد قبلی
    previousNumber = currentNumber;
    // ذخیره عملیات
    operation = op;
    // فعال کردن حالت پاک کردن نمایشگر برای عدد بعدی
    shouldResetDisplay = true;
    // به‌روزرسانی نمایشگر فرمول
    updateExpression();
}

// تابع محاسبه نتیجه
function calculate() {
    // اگر عدد قبلی یا عملیات وجود ندارد، کاری نکن
    if (previousNumber === '' || operation === '') return;
    let result;
    // تبدیل رشته‌ها به عدد
    const prev = parseFloat(previousNumber);
    const current = parseFloat(currentNumber);
    
    // جلوگیری از تقسیم بر صفر
    if (operation === '/' && current === 0) {
        currentNumber = 'خطا';
        previousNumber = '';
        operation = '';
        shouldResetDisplay = true;
        updateDisplay();
        return;
    }
    
    // انجام عملیات بر اساس نوع عملیات
    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            result = prev / current;
            break;
        default:
            return;
    }
    // گرد کردن نتیجه برای جلوگیری از اعشار طولانی
    currentNumber = parseFloat(result.toFixed(10)).toString();
    // پاک کردن متغیرهای قبلی
    previousNumber = '';
    operation = '';
    shouldResetDisplay = true;
    expressionDisplay = '';
    // به‌روزرسانی نمایشگر
    updateDisplay();
    updateExpression();
}

// تابع پاک کردن کامل نمایشگر
function clearDisplay() {
    currentNumber = '0';
    previousNumber = '';
    operation = '';
    shouldResetDisplay = false;
    expressionDisplay = '';
    updateDisplay();
    updateExpression();
}

// تابع حذف آخرین رقم
function deleteLast() {
    // اگر فقط یک رقم وجود دارد، صفر کن
    if (currentNumber.length === 1) {
        currentNumber = '0';
    } else {
        // حذف آخرین کاراکتر
        currentNumber = currentNumber.slice(0, -1);
    }
    updateDisplay();
}

// تابع به‌روزرسانی نمایشگر
function updateDisplay() {
    const display = document.getElementById('display');
    // اگر عدد خیلی طولانی است، آن را کوتاه کن
    if (currentNumber.length > 12) {
        display.textContent = parseFloat(currentNumber).toExponential(4);
    } else {
        display.textContent = currentNumber;
    }
}

// تابع به‌روزرسانی نمایشگر فرمول
function updateExpression() {
    const expressionElement = document.getElementById('expression');
    if (previousNumber !== '' && operation !== '') {
        // تبدیل عملیات به نماد نمایشی
        let opSymbol = operation;
        if (operation === '*') opSymbol = '×';
        if (operation === '/') opSymbol = '÷';
        // نشان دادن فرمول کامل (عدد قبلی + عملیات + عدد فعلی)
        expressionDisplay = previousNumber + opSymbol + currentNumber;
    } else {
        expressionDisplay = '';
    }
    expressionElement.textContent = expressionDisplay;
}

// تابع محاسبه درصد
function percentage() {
    const num = parseFloat(currentNumber);
    currentNumber = (num / 100).toString();
    shouldResetDisplay = true;
    expressionDisplay = '';
    updateDisplay();
    updateExpression();
}

// تابع محاسبه جذر
function squareRoot() {
    const num = parseFloat(currentNumber);
    if (num < 0) {
        currentNumber = 'خطا';
    } else {
        currentNumber = Math.sqrt(num).toString();
    }
    shouldResetDisplay = true;
    expressionDisplay = '';
    updateDisplay();
    updateExpression();
}

// تابع تغییر تم
function toggleTheme() {
    document.querySelector('.calculator').classList.toggle('dark-mode');
    const toggleBtn = document.querySelector('.theme-toggle');
    if (document.querySelector('.calculator').classList.contains('dark-mode')) {
        toggleBtn.textContent = '☀️';
    } else {
        toggleBtn.textContent = '🌙';
    }
}
