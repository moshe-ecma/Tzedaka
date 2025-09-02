/// set btns
const setBtn1 = document.getElementById('setBtn1')
const setBtn2 = document.getElementById('setBtn2')
const setBtn3 = document.getElementById('setBtn3')

const customBtn = document.getElementById('customBtn')
const donateBtn = document.getElementById('donateBtn')
const donateBtnDiv = document.getElementById('donateBtnDiv')
const goalBtn = document.getElementById('goalBtn')

const setCustomBtn = document.getElementById('setCustomBtn')
const setGoalBtn = document.getElementById('setGoalBtn')
const cancelBtn = document.getElementsByClassName('.cancel-btn')

const deleteBtn = document.getElementById('deleteBtn')

const giveGoalBtn = document.getElementById('giveGoalBtn')

const changeGoalBtn = document.getElementById('changeGoalBtn')

const notesCheckbox = document.getElementById('notesCheckbox') 

/// forms
// custom 
const customValueForm = document.getElementById('customValue')
const customInput = document.getElementById('customInput')
const customErrMsg = document.getElementById('customErrMsg')
customInput.value = 1
setCustomForm.style.display = 'none'

// gaol
const setGoalForm = document.getElementById('setGoalForm')
const goalInput = document.getElementById('goalInput')
goalInput.value = localStorage.getItem('goalAmount')
const goalErrMsg = document.getElementById('goalErrMsg')
setGoalForm.style.display = 'none'

// greater then msg
const greaterThenGoalMsg = document.getElementById('greaterThenGoalMsg')
greaterThenGoalMsg.style.display = 'none'
const goalLeft = document.getElementsByClassName('.goal-left')
goalLeft.innerHTML = '1'

// history
const notesInput = document.getElementById('notesInput')
notesInput.style.display = 'none'
const notesValue = document.getElementById('noteValue')
const history = document.getElementById('history')

/// variables
const amount = document.getElementById('amount')
const goal = document.getElementById('goal')
goal.innerHTML = localStorage.getItem('goalAmount')
const donatedDisplay = document.getElementById('donatedDisplay')
donatedDisplay.innerHTML = localStorage.getItem('donated')
const percentageEl = document.getElementById('percenateEl')
percentageEl.innerHTML = localStorage.getItem('percentage')
const bar = document.getElementById('bar')

let transactions = document.getElementById('transactions')
const transactionError = document.getElementById('transactionError')

const pushka = document.getElementById('pushka')
const pledge = document.getElementById('pledge')


const goalLeft1 = document.getElementById('goalLeft1')
const goalLeft2 = document.getElementById('goalLeft2')
goalLeft1.innerHTML = '0'
goalLeft2.innerHTML = '0'

bar.style.cssText = `width: ${localStorage.getItem('percentage')}%`


let pastDonations = 0
let currentDonations = 0
let amountValue = 0
let percentage = 0


const blur = () => {
    pushka.style.display = 'none'
    pledge.style.display = 'none'
    donateBtnDiv.style.display = 'none'
    history.style.display = 'none'
    transactions.style.display = 'none'
}

const unBlur = () => {
    pushka.style.display = 'block'
    pledge.style.display = 'block'
    donateBtnDiv.style.display = 'block'
    history.style.display = 'block'
    transactions.style.display = 'block'
}



let newTransaction
let pastTransactions = []




const saveHistory = () => {
    const d = new Date()
    const month = d.getMonth() + 1
    const day = d.getDate() 
    const year = d.getFullYear()
    const todaysDate = `${month}/${day}/${year}`

    if (localStorage.getItem('history')) {

        pastTransactions = JSON.parse(localStorage.getItem('history'))
        newTransaction = {'date': todaysDate, 'amount': amountValue, 'note': notesValue.value}
        pastTransactions.push(newTransaction)
        localStorage.setItem('history', JSON.stringify(pastTransactions))

    } else {
        newTransaction = {'date': todaysDate, 'amount': amountValue, 'note': notesValue.value}
        pastTransactions.push(newTransaction)
        localStorage.setItem('history', JSON.stringify(pastTransactions))
    }

}

const displayHistory = () => {

    pastTransactions = JSON.parse(localStorage.getItem('history'))

    for (let i = 0; i < pastTransactions.length; i++) {

        let transactionDiv = document.createElement('div')
        transactionDiv.setAttribute('class', 'transaction')

        let transactionDate = document.createElement('p')
        transactionDate.setAttribute('class', 'transaction-date')
        transactionDate.innerHTML = pastTransactions[i].date

        let transactionOrginization = document.createElement('p')
        transactionOrginization.setAttribute('class', 'transaction-orginization')

        if (pastTransactions[i].note == '') {
            transactionOrginization.innerHTML = `Charity`
        } else {
            transactionOrginization.innerHTML = `Organization: ${pastTransactions[i].note}`
        }

        let transactionAmount = document.createElement('p')
        transactionAmount.setAttribute('class', 'transaction-amount')
        transactionAmount.innerHTML = `Amount: $${pastTransactions[i].amount}`

        transactionDiv.appendChild(transactionDate)
        transactionDiv.appendChild(transactionOrginization)
        transactionDiv.appendChild(transactionAmount)

        transactions.appendChild(transactionDiv)
    }

}

if (localStorage.getItem('history')) {
    displayHistory()
    transactionError.style.display = 'none'
} 




if (localStorage.getItem('goalAmount') == null || localStorage.getItem('goalAmount') == 0) {
    setGoalForm.style.display = 'block'
    blur()
} else {
    setGoalForm.style.display = 'none'
    unBlur()
}

if (localStorage.getItem('percentage') == null) {
    localStorage.setItem('percentage', '0')
} 

if (localStorage.getItem('donated') == null) {
    localStorage.setItem('donated', '0')
}


notesCheckbox.onclick = () => {
    if (notesCheckbox.checked) {
        notesInput.style.display = 'block'
    } else {
        notesInput.style.display = 'none'
    }
}


/// btns functions
setBtn1.onclick = () => {
    amount.innerHTML = `$1`
    amountValue = `1`
}
setBtn2.onclick = () => {
    amount.innerHTML = `$18`
    amountValue = `18`
}
setBtn3.onclick = () => {
    amount.innerHTML = `$36`
    amountValue= `36`
}

customBtn.onclick = () => {
    setCustomForm.style.display = 'block'
    blur()
    customInput.value = amountValue
}

donateBtn.onclick = () => {
    saveHistory()
    calculate()
}


goalBtn.onclick = () => {
    setGoalForm.style.display = 'block'
    blur()
}



setCustomBtn.onclick = (e) => {
    e.preventDefault()

    if (customInput.value > 0) {
        amount.innerHTML = `$${customInput.value}`
        amountValue = `${customInput.value}`
        setCustomForm.style.display = 'none'
        customErrMsg.style.display = 'none'
        unBlur()
    } else {
        customErrMsg.style.display = 'block'
    }
}

setGoalBtn.onclick = (e) => {
    e.preventDefault()

    if (goalInput.value > 0) {
        localStorage.setItem('goalAmount', goalInput.value)
        setGoalForm.style.display = 'none'
        calculate()
        goalErrMsg.style.display = 'none'
        location.reload()
    } else {
        localStorage.setItem('percentage', 0)
        goalErrMsg.style.display = 'block'
    }
}

cancelBtn.onclick = () => {
    setCustomForm.style.display = 'none'
    setGoalForm.style.display = 'none'
    // location.reload()
}

const calculate = () => {
    pastDonations = localStorage.getItem('donated')
    currentDonations = amountValue
    let donation = parseFloat(pastDonations) + parseFloat(currentDonations)
    localStorage.setItem('donated', donation.toFixed(2))
    let percentage = (localStorage.getItem('donated') / localStorage.getItem('goalAmount')) * 100
    localStorage.setItem('percentage', percentage.toFixed(0))

    if (localStorage.getItem('percentage') > 100) {
        greaterThenGoalMsg.style.display = 'block'
        blur()
        goalLeft1.innerHTML = localStorage.getItem('goalAmount') - pastDonations
        goalLeft2.innerHTML = localStorage.getItem('goalAmount') - pastDonations

        localStorage.setItem('donated', pastDonations)
        percentage = (pastDonations / localStorage.getItem('goalAmount')) * 100
        localStorage.setItem('percentage', percentage.toFixed(0))
    } else {
        location.reload()
    }
}

giveGoalBtn.onclick = (e) => {
    e.preventDefault()
    amount.innerHTML = `$${localStorage.getItem('goalAmount') - pastDonations}` 
    amountValue = localStorage.getItem('goalAmount') - pastDonations
    greaterThenGoalMsg.style.display = 'none'
    unBlur()
}


deleteBtn.onclick = () => {
    localStorage.setItem('goalAmount', 0)
    localStorage.setItem('percentage', 0)
    localStorage.setItem('donated', 0)
    location.reload()
}

changeGoalBtn.onclick = (e) => {
    e.preventDefault()
    greaterThenGoalMsg.style.display = 'none'
    setGoalForm.style.display = 'block'
    blur()
}

const resetLs = document.getElementById('resetLs')

resetLs.onclick = () => {
    localStorage.clear()
    location.reload()
}


console.log(localStorage)

//testing



/// Notes / todo
// prog btns






