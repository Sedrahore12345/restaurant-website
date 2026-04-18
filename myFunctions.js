$(document).ready(function() {

    // إظهار وإخفاء تفاصيل الوجبات
    $('.details-btn').click(function() {
        let id = $(this).data('id');
        $('#details-' + id).toggle();
    });

    // عند الضغط على متابعة
    $('#proceedBtn').click(function() {
        let selectedMeals = [];
        $('.meal-select:checked').each(function() {
            selectedMeals.push({
                code: $(this).data('code'),
                price: parseInt($(this).data('price'))
            });
        });

        if (selectedMeals.length === 0) {
            alert("الرجاء اختيار وجبة واحدة على الأقل");
            return;
        }

        // تخزين الوجبات المختارة في sessionStorage
        sessionStorage.setItem('selectedMeals', JSON.stringify(selectedMeals));
        $('#orderForm').show();
    });

    // التحقق من صحة النموذج وإرسال الطلب
    $('#submitOrder').click(function() {
        let fullName = $('#fullName').val().trim();
        let bankAccount = $('#bankAccount').val().trim();
        let orderDate = $('#orderDate').val().trim();
        let mobile = $('#mobile').val().trim();

        let isValid = true;

        // التحقق من الاسم الكامل (أحرف إنجليزية فقط ومسافة واحدة)
        let namePattern = /^[A-Za-z]+ [A-Za-z]+$/;
        if (!namePattern.test(fullName)) {
            alert("الاسم الكامل يجب أن يكون باللغة الإنجليزية فقط مع مسافة واحدة بين الاسم والكنية");
            isValid = false;
        }

        // التحقق من رقم الحساب المصرفي (6 خانات)
        let bankPattern = /^[0-9]{6}$/;
        if (!bankPattern.test(bankAccount)) {
            alert("رقم الحساب المصرفي يجب أن يكون 6 خانات رقمية");
            isValid = false;
        }

        // التحقق من تاريخ الطلب (dd-mm-yyyy)
        let datePattern = /^(0[1-9]|[12][0-9]|3[01])-(0[1-9]|1[0-2])-([0-9]{4})$/;
        if (!datePattern.test(orderDate)) {
            alert("تاريخ الطلب يجب أن يكون بصيغة dd-mm-yyyy");
            isValid = false;
        } else {
            // التحقق من صحة التاريخ منطقياً
            let parts = orderDate.split('-');
            let day = parseInt(parts[0], 10);
            let month = parseInt(parts[1], 10);
            let year = parseInt(parts[2], 10);
            let dateObj = new Date(year, month - 1, day);
            if (dateObj.getDate() !== day || dateObj.getMonth() !== month - 1 || dateObj.getFullYear() !== year) {
                alert("تاريخ الطلب غير صحيح");
                isValid = false;
            }
        }

        // التحقق من رقم الموبايل (MTN أو Syriatel)
        let mobilePattern = /^(09[0-9]{8}|095[0-9]{7})$/;
        if (!mobilePattern.test(mobile)) {
            alert("رقم الموبايل يجب أن يكون تابعاً لشبكة MTN أو Syriatel (09xxxxxxxx أو 095xxxxxx)");
            isValid = false;
        }

        if (isValid) {
            let selectedMeals = JSON.parse(sessionStorage.getItem('selectedMeals'));
            let total = 0;
            let mealDetails = "";
            for (let i = 0; i < selectedMeals.length; i++) {
                total += selectedMeals[i].price;
                mealDetails += selectedMeals[i].code + " - " + selectedMeals[i].price + " ل.س\n";
            }
            let tax = total * 0.10;
            let netTotal = total - tax;

            let message = "الوجبات المختارة:\n" + mealDetails +
                          "\nالمجموع الإجمالي: " + total + " ل.س" +
                          "\nالضريبة (10%): " + tax + " ل.س" +
                          "\nالمبلغ الصافي بعد حسم الضريبة: " + netTotal + " ل.س";

            alert(message);
        }
    });
});