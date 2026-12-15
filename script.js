(function() {
    var adoptButtons = document.getElementsByClassName("adopt-btn");
    var statusMsg = document.getElementById("status-msg");

    for (var i = 0; i < adoptButtons.length; i++) {
        adoptButtons[i].addEventListener("click", function() {
            var petName = this.parentNode.getElementsByTagName("h3")[0].innerHTML;
            this.innerHTML = "تم اختيار الحيوان ✓";
            this.style.backgroundColor = "green";
            statusMsg.innerHTML = "رائع! لقد اخترت (" + petName + ")، انتقل لصفحة تواصل معنا لإكمال الطلب.";
        });
    }

    var form = document.getElementById("adoption-form");
    if (form) {
        form.addEventListener("submit", function(event) {
            event.preventDefault();
            var userName = document.getElementById("fullname").value;
            alert("شكراً لك يا " + userName + "! تم استلام طلب التبني بنجاح وسنتواصل معك قريباً.");
            form.reset();
        });
    }
}());