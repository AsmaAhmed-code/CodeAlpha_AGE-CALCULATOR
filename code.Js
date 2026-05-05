/*.............................................................. */
/*........This fuction will set the dropdown options........  */
function fillRange(elementId, label, start, end) {
    const select = document.getElementById(elementId);
    let defaultOption = document.createElement('option');
    defaultOption.innerText = `Select ${label}`;
    defaultOption.value = "";
    defaultOption.disabled = true;//User can only see it not change;
    defaultOption.selected = true;//So its show at first
    select.appendChild(defaultOption);
    for (let i = start; i <= end; i++) {
        let opt = document.createElement('option');
        opt.value = i;
        opt.innerText = i;
        select.appendChild(opt);
    }
}
//day list and year list dropwon option setting.
fillRange("dayList", "Day", 1, 31);    // Creates list 1-31
fillRange("yearList", "Year", 1900, 2026); // Creates list 1900-2026

/*.............................................................. */
/*........This fuction will set the dropdown options for months English
              latter are used insted of month number that why write 
                      separate function for it.............  */
const monthsList = document.getElementById('monthList');
let monthPlaceholder = document.createElement('option');
monthPlaceholder.innerText = "Select Month";
monthPlaceholder.value = "";
monthPlaceholder.disabled = true;
monthPlaceholder.selected = true;
monthsList.appendChild(monthPlaceholder);
const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];
//Bellower Funtion is for Month
monthNames.forEach((name, index) => {
    let opt = document.createElement('option');
    opt.value = index;
    opt.innerText = name;
    monthsList.appendChild(opt);
});

/*.............................................................. */
/*.............These variable store the ids of day month and years..............  */
days = document.getElementById('dayList');
months = document.getElementById('monthList');
years = document.getElementById('yearList');
/* The bellow line will do change while selecting year and month */
months.addEventListener('change', filterData);
years.addEventListener('change', filterData);

/* This fuction will automaticall disable the value for current mont or current year*/
function filterData() {
    const yearSelect = years;
    const monthselect = months;
    const dateselect = days;
    const today = new Date();
    const selectedYear = parseInt(yearSelect.value);
    const selectedMonth = parseInt(monthselect.value);
    const selectedDate = parseInt(dateselect.value);
    const currentYear = today.getFullYear();
    const currentMonth = parseInt(today.getMonth());
    const currentdate = parseInt(today.getDate());
    console.log(currentMonth + "=" + selectedMonth)
    if (selectedYear === currentYear) {
        for (let i = 0; i < monthselect.options.length; i++) {
            if (monthselect.options[i].value > currentMonth) {
                monthselect.options[i].disabled = true;
            } else {

                monthselect.options[i].disabled = false;
            }
        }
        for (let i = 0; i < dateselect.options.length; i++) {
            if (dateselect.options[i].value > currentdate) {
                dateselect.options[i].disabled = true;
            } else {
                dateselect.options[i].disabled = false;
            }
        }
    }
    if (selectedMonth == currentMonth) {
        yearSelect.options[yearSelect.length - 1].disabled = true;
    }
    erroMassage.style.display = "none"

}
const erroMassage = document.getElementById("erroshow");//Erro message id
const countAge = document.getElementById('calculateAge');//Age calcuate button id
days.addEventListener('change', ()=>{
    erroMassage.style.display = "none";
});
/*.............................................................. */
/*..........The bellower fuction will perform the age calculations..............  */
countAge.addEventListener("click", () => {
    const day = parseInt(days.value);
    const month = parseInt(months.value);
    const year = parseInt(years.value);
    if (isNaN(day) || isNaN(month) || isNaN(year)) {
        erroMassage.style.display = "inline-block";
        erroMassage.innerText = "Please select All fielsa fields!";
        return;
    } else {
        target = document.getElementById('divcreated');
        if (target) {
            target.remove();
            ageCalc(day, month, year);

        } else {
            ageCalc(day, month, year);
        }
    }
});
//Age calc fuction calculate the age in days monthh and years
function ageCalc(birthday, birthmonth, birthyear) {
    const today = new Date();
    const birthdate = new Date(birthyear, birthmonth, birthday);
    let yearscalculated = today.getFullYear() - birthdate.getFullYear();
    let monthscalculated = today.getMonth() - birthdate.getMonth();
    let dayscalculated = today.getDate() - birthdate.getDate();
    //if you get the day in nagetiv values.
    if (dayscalculated < 0) {
        monthscalculated--;
        const lastmonth = new Date(today.getFullYear(), today.getMonth(), 0);
        dayscalculated += lastmonth.getDate();
    }
    if (monthscalculated < 0) {
        yearscalculated--;
        monthscalculated += 12;
    }
    if (years < 0) {
        yearscalculated = 0;
    }
    document.getElementById('ageshow').style.display = "flex";
    document.getElementById('ageindays').innerText = dayscalculated;
    document.getElementById('ageinmonths').innerText = monthscalculated;
    document.getElementById('ageinyears').innerText = yearscalculated;
}
/*.............................................................. */
/*.............The reset buttons code..............  */
const reset = document.getElementById('resetbtn');//Reset button id
reset.addEventListener("click", () => {
    days.selectedIndex = 0;
    months.selectedIndex = 0;
    years.selectedIndex = 0;
    erroMassage.style.display = "none"
    ageshow.style.display = "none"
}); //the reset fuction will create the dive
