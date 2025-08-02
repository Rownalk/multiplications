// Function with parameters to multiply two numbers
    function multiply(a, b) {
      return a * b;
    }

    // Function to handle input and display result
    function handleMultiply() {
      let n1 = parseFloat(document.getElementById("num1").value);
      let n2 = parseFloat(document.getElementById("num2").value);

      let product = multiply(n1, n2); // Call function with parameters

      document.getElementById("result").innerText = "Result: " + product;
    }