function calculate() {
  let inputMoney = document.forms["form"]["inputMoney"].value;
  let kg = document.forms["form"]["kg"].value;
  let gram = document.forms["form"]["gram"].value;

  if (kg == "" || gram == "" || inputMoney == "") {
    alert(" Please fill the input fill");
    return false;
  }

  kg = Number(kg);
  gram = Number(gram);
  inputMoney = Number(inputMoney);

  let totalWeight = kg + gram / 1000;
  let totalMoney = totalWeight * inputMoney;

  document.getElementById("display").value = totalMoney.toFixed(2);
  document.getElementById("display2").innerHTML = totalMoney.toFixed(2);

  console.log(kg, gram, totalWeight);
  return false;
}

function clearAll() {
  document.forms["form"]["inputMoney"].value = "";
  document.forms["form"]["kg"].value = "";
  document.forms["form"]["gram"].value = "";

  document.getElementById("display").value = "";
  document.getElementById("display2").innerHTML = "";
}
