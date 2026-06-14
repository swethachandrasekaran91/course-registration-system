function showCourse() {
    let course = document.querySelector('input[name="course"]:checked');

    if (!course) {
        alert("Please select a course");
        return;
    }

    localStorage.setItem("selectedCourse", course.value);

    window.location.href ="details.html";
}