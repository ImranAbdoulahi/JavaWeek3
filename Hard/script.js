
function createPII() {
    //This is the private object, it can't be accessed outside of this function
    const PII = {
        name: "Imran",
        ssn: "123-654-3210"
    };
    //Returning only what we want others to see
    return {
        getName: function(){
            return PII.name;
        }
    };
}

const patient2 = createPII();

// Output: Undefined
  console.log(patient2.names); 
// Output: Undefined
  console.log(patient2.ssn); 
// Output: John
  console.log(patient2.getName());
// Output: 123-45-6789
  console.log(patient2.getSSN()); 

  
