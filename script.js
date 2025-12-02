// دالة لطباعة رسالة ترحيبية في الكونسول (مطلوب في المشروع)
console.log("Welcome to Nawaf Website Project!");

// ننتظر حتى تكتمل الصفحة تحميلها
document.addEventListener("DOMContentLoaded", function() {
    
    // نمسك نموذج التواصل عن طريق اسمه
    var form = document.getElementById("contactForm");
    
    // إذا وجدنا النموذج في الصفحة (يعني نحن في صفحة التواصل)
    if (form) {
        
        // عند الضغط على زر الإرسال، نفذ هذه الوظيفة
        form.addEventListener("submit", function(event) {
            
            // نمنع النموذج من الإرسال الفعلي لكي نفحصه أولاً
            event.preventDefault();
            
            // نأخذ القيم التي كتبها المستخدم
            var name = document.getElementById("name").value;
            var email = document.getElementById("email").value;
            var message = document.getElementById("message").value;
            var feedback = document.getElementById("formFeedback");

            // التحقق: هل أحد الحقول فارغ؟
            if (name === "" || email === "" || message === "") {
                // إذا كان هناك نقص، نغير لون النص للأحمر ونطلب التعبئة
                feedback.style.color = "red";
                feedback.innerHTML = "Error: Please fill in all fields.";
            } else {
                // إذا كان كل شيء صحيح، نظهر رسالة نجاح (Alert) كما هو مطلوب
                alert("Thank you, " + name + "! Your message has been sent.");
                
                // ونمسح الكلام القديم
                feedback.style.color = "green";
                feedback.innerHTML = "Message sent successfully!";
                
                // تفريغ النموذج
                form.reset();
            }
        });
    }
});