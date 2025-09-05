const TransactionsData = []
const validpin = 1234
const cuponpin = 1426
const bonusAmount = 5000


// common function to get value
 function inputNum (id){
     const inputMoney = parseInt(document.getElementById(id).value)
     return inputMoney
 }

 function inputValue (id){
    const inputdata = document.getElementById(id).value
    return inputdata
 }

 function getinnerText(id) {
   const inputText = parseInt(document.getElementById(id).innerText)
   return inputText
 }


// add money btn
document.getElementById('add-money').addEventListener('click', function(event){
    event.preventDefault()

    const bank = inputValue('banks')
    const accountNumber = inputValue('account-number')
    const addAmount = inputNum('add-Amount')
    const addPin = inputNum('add-pin')

    const Dollar = getinnerText('dollar')

    if(accountNumber.length < 11){
        alert("Account number Error")
        return
    }
    if(addPin != validpin){
        alert("Pin Error")
        return
    }

    const newMoney = Dollar + addAmount
    document.getElementById('dollar').innerText = newMoney

    const data = {
      name:'Add Money',
      date:new Date().toLocaleTimeString()
    }
    TransactionsData.push(data)
     console.log(TransactionsData);


})

// cashout btn
document.getElementById('cashout-money').addEventListener('click', function(event){
       event.preventDefault()
        const phoneNumber = inputNum('phone-number')
        const wirhdrawAmount = inputNum('withdraw-Amount')
        const cashoutPin = inputNum('cashout-pin')
       
        const Dollar = getinnerText('dollar')

        if(phoneNumber.length < 11){
        alert("Account number Error")
        return
    }
    if(cashoutPin != validpin){
        alert("Pin Error")
        return
    }

     const newMoney = Dollar - wirhdrawAmount
    document.getElementById('dollar').innerText = newMoney

      const data = {
      name:'Cash Out',
      date:new Date().toLocaleTimeString()
    }
    TransactionsData.push(data)
     console.log(TransactionsData);

})


// transfer btn
document.getElementById('transfer-money').addEventListener('click', function(event){
       event.preventDefault()
      
        const tranAccountNumber = inputNum('tran-account-num')
        const tranAmount = inputNum('transfer-Amount')
        const tranPin = inputNum('transfer-pin')
            
            
        const Dollar = getinnerText('dollar')
 
         if(tranAccountNumber.length < 11){
         alert("Account number Error")
         return
         }
         if(tranPin != validpin){
             alert("Pin Error")
             return
         }
     
          const newMoney = Dollar - tranAmount
         document.getElementById('dollar').innerText = newMoney

     const data = {
      name:'Transfer Money',
      date:new Date().toLocaleTimeString()
    }
    TransactionsData.push(data)
     console.log(TransactionsData);

})

// bnous btn
document.getElementById('bonus-money').addEventListener('click', function(event){
       event.preventDefault()
      
        const cuponNumber = inputNum('cupon-number')
        const Dollar = getinnerText('dollar')
        
         if(cuponNumber != cuponpin){
             alert("Cupon Error")
             return
         }
     
          const newMoney = Dollar + bonusAmount
         document.getElementById('dollar').innerText = newMoney

    const data = {
      name:'Get Bnous',
      date:new Date().toLocaleTimeString()
    }
    TransactionsData.push(data)
     console.log(TransactionsData);
})

// pay bill btn
document.getElementById('paybill-money').addEventListener('click', function(event){
       event.preventDefault()
      
        const payAccountNumber = inputNum('pay-act-number')
        const payAmount = inputNum('pay-Amount')
        const payPin = inputNum('pay-pin')
            
            
        const Dollar = getinnerText('dollar')
 
         if(payAccountNumber.length < 11){
         alert("Account number Error")
         return
         }
         if(payPin != validpin){
             alert("Pin Error")
             return
         }
     
          const newMoney = Dollar - payAmount
         document.getElementById('dollar').innerText = newMoney

           const data = {
      name:'Bill Paid',
      date:new Date().toLocaleTimeString()
    }
    TransactionsData.push(data)
    console.log(TransactionsData);
    

})




  

  


// togling system- add money------------------------
document.getElementById('add-btn').addEventListener('click', function(){
  const forms = document.getElementsByClassName('form')
  for(const form of forms){
    form.style.display = 'none'
    document.getElementById('add-money-prant').style.display = 'block'
  }
})

// togling system- cashout
document.getElementById('cash-out-btn').addEventListener('click', function(){
     const forms = document.getElementsByClassName('form')
  for(const form of forms){
    form.style.display = 'none'
    document.getElementById('cashout-prant').style.display = 'block'
  }
})
// togling system- transfer
document.getElementById('Transfer-btn').addEventListener('click', function(){
     const forms = document.getElementsByClassName('form')
  for(const form of forms){
    form.style.display = 'none'
    document.getElementById('Transfer-prant').style.display = 'block'
  }
})
// togling system- bonus
document.getElementById('bonus-btn').addEventListener('click', function(){
     const forms = document.getElementsByClassName('form')
  for(const form of forms){
    form.style.display = 'none'
    document.getElementById('bonus-prant').style.display = 'block'
  }
})

// togling system- paybill
document.getElementById('paybill-btn').addEventListener('click', function(){
     const forms = document.getElementsByClassName('form')
  for(const form of forms){
    form.style.display = 'none'
    document.getElementById('pay-prant').style.display = 'block'
  }
})

// togling system- bonus
document.getElementById('Transactions-btn').addEventListener('click', function(){
     const forms = document.getElementsByClassName('form')
  for(const form of forms){
    form.style.display = 'none'
    document.getElementById('Transactions-prant').style.display = 'block'
  }
})


// Transactions Data part
document.getElementById('Transactions-btn').addEventListener('click', function(){
   const transactionsContainer = document.getElementById('Transactions-container')

   transactionsContainer.innerText= ""

for(const data of TransactionsData){
  const div = document.createElement('div')
  div.innerHTML=`
                 <div class="bg-white rounded-xl p-3 flex justify-between items-center mt-4">
                 <div class="flex items-center">
                    <div class="p-3 rounded-full bg-[#f4f5f7] mr-3 ">
                        <img src="assets/wallet1.png" alt="">
                    </div>
                    <div >
                        <h1 class="font-semibold">${data.name}</h1>
                        <p class=" text-[#08080880]">${data.date}</p>
                    </div>
                   </div>
                 <i class="fa-solid fa-ellipsis-vertical"></i>
                  </div>
               `
    transactionsContainer.appendChild(div)           
}
  
  
})