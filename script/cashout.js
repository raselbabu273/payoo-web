document.getElementById('cashout-btn').addEventListener('click', function(){
    // 1 - get the agent number and validate
    const cashOutNumber = getValueFromInput('cashout-number');

    // 2 - get the amount
    const cashOutAmount = getValueFromInput('cashout-amount');
    
    const currentBalance = getBalance();

    // 4 - calculate new balance
    const newBalance = currentBalance - Number(cashOutAmount);

    if(newBalance < 0){
        alert('Not Enough Balance');
        return;
    }

    // 5 - get the pin and verify
    const pin = getValueFromInput('cashout-pin');

    if(pin === '1589'){
       // 5.1 - true::> show an alert -> set balance
        alert(`CashOut Successful to ${cashOutNumber}, at ${new Date()}`);
        setBalance(newBalance);

        // 1- get the history container
        const history = document.getElementById('history-container');

        // 2- create new div
        const newHistory = document.createElement('div');

        // 3- add innerHTML in the new div
        newHistory.innerHTML = `
        <div class="transaction-card p-5 bg-base-100">
            CashOut ${cashOutAmount} Successful to 
            ${cashOutNumber} , at ${new Date()}
        </div>`;
        
        // 4- append the new div in the history container
        history.append(newHistory);
    }
    else{
        // 5.2 - false::> show an error alert -> return
        alert('Invalid Pin');
        return;
    }
})


// document.getElementById('cashout-btn').addEventListener('click', function(){
//     // 1 - get the agent number and validate
//     const cashOutNumberInput = document.getElementById('cashout-number');
//     const cashOutNumber = cashOutNumberInput.value;

//     if(cashOutNumber.length !== 11){
//         alert('Invalid Agent Number');
//         return;
//     }

//     // 2 - get the amount , validate, convert to number
//     const casOutAmountInput = document.getElementById('cashout-amount');
//     const casOutAmount = casOutAmountInput.value;

//     // 3 - get the current balance, validate, convert to number
//     const balanceElement = document.getElementById('balance');
//     const balance = balanceElement.innerText;
//     console.log(balance);
    
//     // 4 - calculate new balance
//     const newBalance = Number(balance) - Number(casOutAmount);
//     console.log('new balance: ', newBalance);

//     if(newBalance < 0){
//         alert('Not Enough Balance');
//         return;
//     }
    
//     // 5 - get the pin and verify
//     const cashOutPinInput = document.getElementById('cashout-pin');
//     const pin = cashOutPinInput.value;

//     if(pin === '1589'){
//         // 5.1 - true::> show an alert -> set balance
//         alert('Withdraw Successful');
//         balanceElement.innerText = newBalance;
//     }
//     else{
//         // 5.2 - false::> show an error alert -> return
//         alert('Invalid Pin');
//         return;
//     }
    
// })