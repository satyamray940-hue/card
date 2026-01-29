// SIGNUP
function signup(){
  localStorage.setItem("email", email.value);
  localStorage.setItem("pin", pin.value);
  localStorage.setItem("balance", 0);
  localStorage.setItem("attempts", 3);
  localStorage.setItem("locked", "false");
  localStorage.setItem("history", JSON.stringify([]));
  location.href = "login.html";
}

// CARD SWIPE
function swipeCard(){
  document.querySelector(".card").style.display = "none";
  document.getElementById("loginBox").style.display = "block";
}

// LOGIN WITH LIMIT
function login(){
  let savedPin = localStorage.getItem("pin");
  let attempts = Number(localStorage.getItem("attempts"));
  let locked = localStorage.getItem("locked");

  if(locked === "true"){
    msg.innerText = "🔒 Account Locked!";
    return;
  }

  if(loginPin.value === savedPin){
    location.href = "dashboard.html";
  }else{
    attempts--;
    localStorage.setItem("attempts", attempts);
    msg.innerText = `❌ Wrong PIN | Left: ${attempts}`;

    if(attempts <= 0){
      localStorage.setItem("locked", "true");
      msg.innerText = "🚫 Account Locked!";
    }
  }
}

// NAVIGATION
function go(type){
  localStorage.setItem("type", type);
  location.href = "transaction.html";
}

// SET TITLE
if(document.getElementById("title")){
  let type = localStorage.getItem("type");
  title.innerText = type === "deposit" ? "Deposit Money" : "Credit Money";
}

// PROCESS TRANSACTION
function process(){
  let amt = Number(amount.value);
  let bal = Number(localStorage.getItem("balance"));
  let type = localStorage.getItem("type");
  let history = JSON.parse(localStorage.getItem("history"));

  if(type === "deposit"){
    bal += amt;
    history.push(`+ ₹${amt} credited`);
    result.innerText = `₹${amt} Credited Successfully`;
  }else{
    bal -= amt;
    history.push(`- ₹${amt} debited`);
    result.innerText = `₹${amt} Debited Successfully`;
  }

  localStorage.setItem("balance", bal);
  localStorage.setItem("history", JSON.stringify(history));
}

// EXIT
function exitATM(){
  alert("Thank you for using ATM\nBuilt by Satyam Kumar Ray");
  location.href = "index.html";
}
