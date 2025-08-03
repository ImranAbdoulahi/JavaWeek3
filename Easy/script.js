
//This defines a function and sets up the closure by preserving access to the surrounding scope
function createExerciseList() {
    
    return function(exerciseName){
        //Constructs a message string using template literals and the provided parameter
        const message = `Today's exercise: ${exerciseName}`;
       
        //Logs and returns the message to the console
        console.log(message)
        return message;
    };
}

//Calls the outer function and stores the returned inner function in a constant
const exercise = createExerciseList();

// Output: Today's exercise: Running
  console.log(exercise("Running")); 
// Output: Today's exercise: Swimming
  console.log(exercise("Swimming"));
// Output: Today's exercise: Dancing
  console.log(exercise("Dancing")); 
// Output: Today's exercise: Fencing
  console.log(exercise("Fencing")); 


