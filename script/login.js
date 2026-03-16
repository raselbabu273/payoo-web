document.getElementById('login-btn').addEventListener('click', function(){
    // 1. get the mobile number input
    const inputNumber = document.getElementById('input-number');
    const contactNumber = inputNumber.value;
    
    
    // 2. get the pin input
    const inputPin = document.getElementById('input-pin');
    const pin = inputPin.value;
    
    
    // 3. match pin & mobile number
    if(contactNumber === '01627265311' && pin === '1589'){

        // 3-1. true:::>> alert > homepage
        alert('Login Successful');
        window.location.assign('/home.html');
    }
    else{
        // 3-2. false:::>> alert > return
        alert('Login Failed');
        return;
    }

    // clean input field
    inputNumber.value = '';
    inputPin.value = '';
})
