function generateTable() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let root = document.getElementById("root");
    let mul = "";
  
    if (!num1 || !num2) {
      root.innerHTML = "<span style='color:red'>Please enter valid numbers!</span>";
      return;
    }
  
    for (let i = 1; i <= num2; i++) {
      mul += `${num1} x ${i} = ${num1 * i}<br>`;
    }
  
    root.innerHTML = mul;
  }
  