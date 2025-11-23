<!DOCTYPE html>
<html lang="fa">
<head>
    <meta charset="UTF-8">
    <title>ثبت بیمار</title>
</head>
<body>

<h2>فرم ثبت بیمار</h2>

<form id="patientForm">
    <label>نام:</label>
    <input type="text" name="name" required><br><br>

    <label>تلفن:</label>
    <input type="text" name="phone"><br><br>

    <label>کد ملی:</label>
    <input type="text" name="national_id"><br><br>

    <label>پزشک:</label>
    <input type="text" name="doctor"><br><br>

    <label>عضو آسیب‌دیده:</label>
    <input type="text" name="affected_limb"><br><br>

    <button type="submit">ثبت</button>
</form>

<script>
document.getElementById("patientForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    const response = await fetch("http://127.0.0.1:8000/patients", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    });

    const result = await response.json();
    alert("ثبت شد. ID = " + result.id);
});
</script>

</body>
</html>
