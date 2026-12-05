function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

document.getElementById("operations").onclick = (e) => {
  const op = e.target.dataset.op;

  if (!op) return;

  const inputA = document.getElementById("a").value;
  const inputB = document.getElementById("b").value;
  const result = document.getElementById("result");

  if (inputA.trim() === "" || inputB.trim() === "") {
    result.textContent = "Please enter both numbers.";
    return;
  }

  const a = Number(inputA);
  const b = Number(inputB);

  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    result.textContent = "Please enter valid numbers.";
    return;
  }

  if (op === "/" && b === 0) {
    result.textContent = "Cannot divide by zero.";
    return;
  }

  let answer;

  if (op === "+") {
    answer = add(a, b);
  } else if (op === "-") {
    answer = subtract(a, b);
  } else if (op === "*") {
    answer = multiply(a, b);
  } else if (op === "/") {
    answer = divide(a, b);
  }

  result.textContent = "Result: " + answer;
};