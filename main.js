function bmiCheck() {

    // get values from input fields
    let age = document.getElementById("age").value;
    let gender = document.querySelector('input[name="gender"]:checked');
    let height = document.getElementById("height").value;
    let weight = document.getElementById("weight").value;
    let result = document.getElementById("result");
    let message = document.getElementById("message");

    //clear previous
    result.innerHTML = ""
    message.innerHTML = ""

    if (!age || !gender || !height || !weight) {
        result.innerHTML = `<p class="text-warning fw-bold">Please fill all fields !</p>`
        return;
    }
    let genderCheck = gender.value;
    // convert height (cm) to meters
    height = height / 100;
    let bmi = (weight / (height * height)).toFixed(2);

    result.innerHTML = `<p class="fw-bold">Your BMI is : ${bmi}</p>`

    let advice = ""
    if (bmi < 18.5) {
        advice = "You are Underweight. Eat a balanced, calorie-rich diet."
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        advice = "You are Normal. Keep Maintaining your healthy lifestyle."
    } else if (bmi >= 25 && bmi <= 29.9) {
        advice = "You are Overweight. Regular exercise is recommended."
    } else if (bmi >= 30 && bmi <= 34.9) {
        advice = "You are Obese. Please consult a doctor for guidance."
    } else {
        advice = "You are Severely Obese. Please consult a doctor for guidance."
    }

    message.innerHTML = `<p>${advice}</p>`

    let indicator = document.getElementById("indicator")

    let position = 0;
    if(bmi < 18.5){
        position = 12; // underweight
    }else if(bmi >= 18.5 && bmi <= 24.9){
        position = 37; // normal
    }else if(bmi >= 25 && bmi <= 29.9){
        position = 62; // overweight
    }else{
        position = 87; // obese
    }
    indicator.style.left = position + "%"
}
document.getElementById("btnBmi").addEventListener("click", bmiCheck);