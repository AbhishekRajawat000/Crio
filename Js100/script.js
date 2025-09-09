onEvent("button1", "click", function() {
    var n = getNumber("text_input1"); // Get the number from text_input box & assign here
    var count = 1; // Initialize count by 1
    var sum = 0;   // Initialize sum by 0
  
    while (count <= n) { // While count doesn't reach the limit n
      sum = sum + count; // Add count to sum
      console.log("Added: " + count); // Print the number added to sum
      console.log("Sum so far: " + sum); // Print the sum
      count = count + 1; // Increase count by 1
    }
  });
  