document.getElementById('login-btn').addEventListener('click', function(event){
    event.preventDefault()
    const phonenum = 12345678910
    const pinnum = 1234 
    const mobileNumValue = document.getElementById('momile-num').value
    const mobileNumvalueConverted = parseInt(mobileNumValue)
    const pinNumValue = document.getElementById('pin-num').value
    const pinNumValueConverted = parseInt(pinNumValue) 
    
    if(mobileNumvalueConverted === phonenum, pinNumValueConverted === pinnum){
        window.location.href="./home.html"
    }
    else{alert('Login Error')}
})


