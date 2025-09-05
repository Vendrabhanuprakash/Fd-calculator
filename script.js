function calculateMeturityAmount()
{
    const principle=parseFloat(document.getElementById('principle').value);
    const intrestsRate=parseFloat(document.getElementById('intrestRate').value);
    const tenure=parseFloat(document.getElementById('tenure').value);
    //main logic
    const MeturityAmount = principle + (principle * intrestsRate * tenure)/100;
     // display the Result
     document.getElementById('result').innerHTML = `Meturity Amount: ${MeturityAmount.toFixed(2)}`;
}

// Attach the listenere to the calculate button

document.getElementById('calculateBtn').addEventListener('click',calculateMeturityAmount);