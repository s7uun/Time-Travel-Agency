$(document).ready(function() {
    // Configure Toastr globally for all forms
    toastr.options = {
        "closeButton": true,
        "debug": false,
        "newestOnTop": false,
        "progressBar": true,
        "positionClass": "toast-top-right",
        "preventDuplicates": false,
        "onclick": null,
        "showDuration": "300",
        "hideDuration": "1000",
        "timeOut": "5000",
        "extendedTimeOut": "1000",
        "showEasing": "swing",
        "hideEasing": "linear",
        "showMethod": "fadeIn",
        "hideMethod": "fadeOut"
    };

    // Helper function for email validation
    function validateEmail(email) {
        const re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    // بيانات الوجهات
    const destinations = {
        1: {
            title: "مصر القديمة",
            description: "استكشف أسرار الفراعنة والأهرامات الشاهقة في قلب الحضارة المصرية القديمة."
        },
        2: {
            title: "أوروبا في العصور الوسطى",
            description: "عش حياة الفرسان والملوك في القلاع الحصينة والمدن القديمة."
        },
        3: {
            title: "المدن الفضائية",
            description: "انطلق إلى المستقبل وشاهد المدن العائمة والتكنولوجيا المتقدمة."
        }
    };

    // عرض التفاصيل مباشرة من البيانات
    $(document).on("click", ".view-details", function() {
        const destinationId = $(this).data("id");
        const modal = new bootstrap.Modal(document.getElementById('destinationModal'));
        const destination = destinations[destinationId];
        if (destination) {
            $("#destinationModalLabel").text(destination.title);
            $("#destinationModalBody").text(destination.description);
        } else {
            $("#destinationModalLabel").text("وجهة غير معروفة");
            $("#destinationModalBody").text("لا توجد تفاصيل لهذه الوجهة.");
        }
        modal.show();
    });

    // Login Form Validation
    $("#loginForm").submit(function(event) {
        event.preventDefault();
        const email = $("#loginEmail").val();
        const password = $("#loginPassword").val();

        if (!validateEmail(email)) {
            $("#loginEmail").addClass("is-invalid");
            toastr.error("الرجاء إدخال بريد إلكتروني صالح.");
            return;
        } else {
            $("#loginEmail").removeClass("is-invalid");
        }

        if (password.length < 6) {
            $("#loginPassword").addClass("is-invalid");
            toastr.error("كلمة المرور يجب أن تكون 6 أحرف على الأقل.");
            return;
        } else {
            $("#loginPassword").removeClass("is-invalid");
        }

        // Simulate login success
        toastr.success("تم تسجيل الدخول بنجاح!");
        // Here you would typically send data to a server
        console.log("Login Attempt:", { email, password });
        this.reset();
    });

    // Register Form Validation
    $("#registerForm").submit(function(event) {
        event.preventDefault();
        const email = $("#registerEmail").val();
        const password = $("#registerPassword").val();
        const confirmPassword = $("#confirmPassword").val();

        if (!validateEmail(email)) {
            $("#registerEmail").addClass("is-invalid");
            toastr.error("الرجاء إدخال بريد إلكتروني صالح.");
            return;
        } else {
            $("#registerEmail").removeClass("is-invalid");
        }

        if (password.length < 6) {
            $("#registerPassword").addClass("is-invalid");
            toastr.error("كلمة المرور يجب أن تكون 6 أحرف على الأقل.");
            return;
        } else {
            $("#registerPassword").removeClass("is-invalid");
        }

        if (password !== confirmPassword) {
            $("#confirmPassword").addClass("is-invalid");
            toastr.error("كلمتا المرور غير متطابقتين.");
            return;
        } else {
            $("#confirmPassword").removeClass("is-invalid");
        }

        // Simulate registration success
        toastr.success("تم إنشاء الحساب بنجاح!");
        // Here you would typically send data to a server
        console.log("Register Attempt:", { email, password });
        this.reset();
    });

    // Contact Form Validation
    $("#contactForm").submit(function(event) {
        event.preventDefault();
        const name = $("#contactName").val();
        const email = $("#contactEmail").val();
        const message = $("#contactMessage").val();

        let isValid = true;

        if (name.trim() === "") {
            $("#contactName").addClass("is-invalid");
            isValid = false;
        } else {
            $("#contactName").removeClass("is-invalid");
        }

        if (!validateEmail(email)) {
            $("#contactEmail").addClass("is-invalid");
            isValid = false;
        } else {
            $("#contactEmail").removeClass("is-invalid");
        }

        if (message.trim() === "") {
            $("#contactMessage").addClass("is-invalid");
            isValid = false;
        } else {
            $("#contactMessage").removeClass("is-invalid");
        }

        if (isValid) {
            toastr.success("تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.");
            console.log("Contact Form Submission:", { name, email, message });
            this.reset();
        } else {
            toastr.error("الرجاء تصحيح الأخطاء في النموذج.");
        }
    });
});

