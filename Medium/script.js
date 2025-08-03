
function sharePizza(totalSlices,numPeople) {
    //Calutates how many slices each person gets 
    const slicesPerPerson = totalSlices / numPeople;
    //Returns a string with the result formatted 2 demical places
    return `Each person gets ${slicesPerPerson.toFixed(2)} slices of pizza; fromt our ${totalSlices} slice pizza`
}




// Output: Each person gets 4 slices of pizza; from our 8 slice pizza
  console.log(sharePizza(8, 2)); 
// Output: Each person gets 2.67 slices of pizza; from our 8 slice pizza
  console.log(sharePizza(8, 3)); 
// Output: Each person gets 1.05 slices of pizza; from our 21 slice pizza
  console.log(sharePizza(21, 20));
// Output:Each person gets 3.33 slices of pizza; from our 10 slice pizza
  console.log(sharePizza(10, 3)); 