// <---------Machines---------->

// Machine id --> input value
function getValueFromInput(id){
    const input = document.getElementById(id);
    const value = input.value;
    // console.log(id, value);
    return value;
}

// Machine to get balance
function getBalance(){
    const balanceElement = document.getElementById('balance');
    const balance = balanceElement.innerText;
    // console.log('Current balance: ', Number(balance));
    return Number(balance);
}

// Machine to set new balance
function setBalance(value){
    const balanceElement = document.getElementById('balance');
    balanceElement.innerText = value;
}

// Machine to get specific window like Add Money, CashOut, etc
function showOnly(id){
    const addMoney = document.getElementById('add-money');
    const cashOut = document.getElementById('cashout');
    const history = document.getElementById('history');

    addMoney.classList.add('hidden');
    cashOut.classList.add('hidden');
    history.classList.add('hidden');

    const selected = document.getElementById(id);
    selected.classList.remove('hidden');
}