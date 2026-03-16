document.getElementById('add-money-btn').addEventListener('click', function(){
    // 1 - get the bank account
    const bankAccount = getValueFromInput('add-money-bank');
    
    if(bankAccount === 'Select bank'){
        alert('Please select a bank');
        return;
    }

    // 2 - get bank account number
    const bankAccountNumber = getValueFromInput('add-money-number');
    
    if(bankAccountNumber.length !== 11){
        alert('Invalid account number');
        return;
    }

    // 3 - get the add amount
    const addAmount = getValueFromInput('add-money-amount');
    const currentBalance = getBalance();
    const newBalance = currentBalance + Number(addAmount);
    
    // get the pin and verify
    const addMoneyPin = getValueFromInput('add-money-pin');

    if(addMoneyPin === '1589'){
        alert(`Add money successful from 
            ${bankAccount} 
            at ${new Date()}`);
        setBalance(newBalance);

        // 1- get the history container
        const history = document.getElementById('history-container');

        // 2- create new div
        const newHistory = document.createElement('div');

        // 3- add innerHTML in the new div
        newHistory.innerHTML = `
        <div class="transaction-card p-5 bg-base-100">
            Add money successful from 
            ${bankAccount} , acc-no ${bankAccountNumber} at ${new Date()}
        </div>`;
        
        // 4- append the new div in the history container
        history.append(newHistory);
    }
    else{
        alert('Invalid pin');
        return;
    }
    
})