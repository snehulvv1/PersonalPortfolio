      
$("#submit-form").submit(function (e) {
    e.preventDefault();

    let btn = $(this).find("button");
    btn.prop("disabled", true).text("Sending...");

    $.ajax({
        url: "https://script.google.com/macros/s/AKfycbwIdZv9CTHWg9SiOLXdhNcgoGG2l-QjU8RkEox3Amc2QaUyHwUNIfubaaou6W7-TMSz/exec",
        data: $(this).serialize(),
        method: "post",

        success: function (response) {
            alert("Form submitted successfully ✅");
            $("#submit-form")[0].reset(); // clears form
            btn.prop("disabled", false).text("Send Message");
        },

        error: function () {
            alert("Something went wrong ❌");
            btn.prop("disabled", false).text("Send Message");
        }
    });
});

   