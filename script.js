const dashboardbtn = document.querySelector("#dashboard-btn");
const section =  document.querySelector("section");
const body = document.querySelector("body");
const settingbtn = document.querySelector("#setting-btn");
const addtransactonbtn = document.querySelector("#addtransactonbtn");

const aside = document.querySelector("aside");
const mode = document.querySelector(".slider");
const logoh1 = document.querySelector("#logoh1");
const logoh2 = document.querySelector("#logoh2");
const main = document.querySelector("main");
const nav = document.querySelector(".navbox");
const logout = document.querySelector("#logout");
const colorchange = document.querySelector("#colorchange");
const overviewh1 = document.querySelector("#overviewh1");
const overviewh2 = document.querySelector("#overviewh2");


const themeToggle = document.getElementById("themeToggle");

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    themeToggle.checked = true;
}

themeToggle.addEventListener("change",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme","dark");
    }else{
        localStorage.setItem("theme","light");
    }

});

dashboardbtn.addEventListener("click", ()=>{
  dashboardbtn.style.color = "#1E40B6";
   dashboardbtn.style.backgroundColor = "#DBEAFE"
   settingbtn.style.color = "rgb(31, 30, 30)";
   settingbtn.style.backgroundColor = "#FFFFFF"
    section.innerHTML = `
    <div class="overview">
          <h1>Financial Overview</h1>
          <h2>Real-time tracking application</h2>
        </div>
        <div class="status">
          <div class="divbox">
            <img src="balance.JPG" alt="" />
            <h3>Current Balance</h3>
            <h1>₹0.00</h1>
          </div>
          <div class="divbox">
            <img src="profit.JPG" alt="" />
            <h3>Total Income</h3>
            <h1 id="green">₹0.00</h1>
          </div>
          <div class="divbox">
            <img src="expence.JPG" alt="" />
            <h3>Total Expense</h3>
            <h1 id="red">₹0.00</h1>
          </div>
          <div class="divbox">
            <img src="transaction.JPG" alt="" />
            <h3>Total Transactions</h3>
            <h1>₹0.00</h1>
          </div>
        </div>
        <div class="cash-flowbox">
          <div class="cash">
            <h2>Cash Flow Analysis</h2>

            <canvas id="cashFlowChart"></canvas>
          </div>
          <div class="preferences">
            <h1>Preferences</h1>
            <div class="mode">
              <span id="modechange">Dark Mode</span>
              <label class="switch">
                <input type="checkbox" id="themeToggle" />
                <span class="slider"></span>
              </label>
            </div>
            <hr />
            <button><i class="ri-delete-bin-6-line"></i>Reset All Data</button>
          </div>
        </div>
        <div class="all-transactions">
          <div class="transaction-header">
            <h2>All Transactions</h2>

            <div class="filters">
              <div class="search-box">
                <i class="ri-search-line"></i>
                <input
                  type="text"
                  id="searchInput"
                  placeholder="Search transactions..."
                />
              </div>

              <select id="filterType">
                <option value="all">All Types</option>
                <option value="income">Income Only</option>
                <option value="expense">Expense Only</option>
              </select>
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>DATE</th>
                <th>DESCRIPTION</th>
                <th>CATEGORY</th>
                <th>AMOUNT</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody id="transactionTable"></tbody>
          </table>
        </div>`
});

settingbtn.addEventListener("click", ()=>{
   settingbtn.style.color = "#1E40B6";
   settingbtn.style.backgroundColor = "#DBEAFE"
   dashboardbtn.style.color = "rgb(31, 30, 30)";
   dashboardbtn.style.backgroundColor = "#FFFFFF"
  section.innerHTML = `<div class="setting-box">
             <div class="settings-header">
        <h1>Settings</h1>
        <p>Manage your account profile and app formatting.</p>
    </div>
    <div class="settings-card">
        <h2>Profile Details</h2>
        <div class="form-grid">
            <div class="form-group">
                <label>Full Name</label>
                <input 
                    type="text"
                    id="fullName"
                    placeholder="Enter your name"
                >
            </div>
            <div class="form-group">
                <label>Primary Currency</label>
                <select id="currency">
                    <option value="₹">INR (₹)</option>
                    <option value="$">USD ($)</option>
                    <option value="€">EUR (€)</option>
                    <option value="£">GBP (£)</option>
                    <option value="¥">JPY (¥)</option>
                </select>
            </div>
        </div>
        <button id="saveSettings">Save Changes</button>
    </div>
        </div>`
});

const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");

const transactionForm = document.getElementById("transactionForm");
const transactionTable = document.getElementById("transactionTable");

// Form Inputs

const type = document.getElementById("type");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const date = document.getElementById("date");
const category = document.getElementById("category");

const editIndex = document.getElementById("editIndex");

// Dashboard

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const count = document.getElementById("count");




let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];


addtransactonbtn.addEventListener("click", () => {

    modal.classList.remove("hidden");

    transactionForm.reset();

    editIndex.value = "";

});


closeModal.addEventListener("click", () => {

    modal.classList.add("hidden");

});

window.addEventListener("click", (e)=>{

    if(e.target===modal){

        modal.classList.add("hidden");

    }

});



transactionForm.addEventListener("submit",function(e){

    e.preventDefault();

    const transaction={

        type:type.value,

        description:description.value,

        amount:Number(amount.value),

        date:date.value,

        category:category.value

    };

    if(editIndex.value===""){

        transactions.push(transaction);

    }

    else{

        transactions[editIndex.value]=transaction;

    }

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    renderTransactions();

    updateDashboard();

    transactionForm.reset();

    modal.classList.add("hidden");

});


function renderTransactions(){

    transactionTable.innerHTML="";

    if(transactions.length===0){

        transactionTable.innerHTML=`

        <tr>

            <td colspan="5" class="empty">

                No Transactions Found

            </td>

        </tr>

        `;

        return;

    }

    transactions.forEach((t,index)=>{

        transactionTable.innerHTML+=`

        <tr>

            <td>${t.date}</td>

            <td>${t.description}</td>

            <td>

                <span class="category">

                    ${t.category}

                </span>

            </td>

            <td class="${t.type}">

                ${t.type==="income" ? "+" : "-"} ₹${t.amount}

            </td>

            <td>

                <div class="action-buttons">

                    <button
                    class="edit-btn"
                    onclick="editTransaction(${index})">

                        <i class="ri-pencil-line"></i>

                    </button>

                    <button
                    class="delete-btn"
                    onclick="deleteTransaction(${index})">

                        <i class="ri-delete-bin-line"></i>

                    </button>

                </div>

            </td>

        </tr>

        `;

    });

}
function updateDashboard(){

    let totalIncome=0;

    let totalExpense=0;

    transactions.forEach(t=>{

        if(t.type==="income"){

            totalIncome+=t.amount;

        }

        else{

            totalExpense+=t.amount;

        }

    });

    balance.textContent=`₹${totalIncome-totalExpense}`;

    income.textContent=`₹${totalIncome}`;

    expense.textContent=`₹${totalExpense}`;

    count.textContent=transactions.length;

}


renderTransactions();

updateDashboard();
function editTransaction(index){

    const transaction = transactions[index];

    editIndex.value = index;

    type.value = transaction.type;
    description.value = transaction.description;
    amount.value = transaction.amount;
    date.value = transaction.date;
    category.value = transaction.category;

    modal.classList.remove("hidden");

}


function deleteTransaction(index){

    const confirmDelete = confirm(
        "Are you sure you want to delete this transaction?"
    );

    if(!confirmDelete) return;

    transactions.splice(index,1);

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    renderTransactions();

    updateDashboard();

    updateChart();

}


const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup",filterTransactions);


const filterType = document.getElementById("filterType");

filterType.addEventListener("change",filterTransactions);



function filterTransactions(){

    const keyword = searchInput.value.toLowerCase();

    const typeFilter = filterType.value;

    transactionTable.innerHTML="";

    const filtered = transactions.filter(transaction=>{

        const matchText =

            transaction.description
            .toLowerCase()
            .includes(keyword);

        const matchType =

            typeFilter==="all"

            ||

            transaction.type===typeFilter;

        return matchText && matchType;

    });

    if(filtered.length===0){

        transactionTable.innerHTML=`

        <tr>

            <td colspan="5" class="empty">

                No Matching Transactions

            </td>

        </tr>

        `;

        return;

    }

    filtered.forEach((transaction)=>{

        const index = transactions.indexOf(transaction);

        transactionTable.innerHTML += `

        <tr>

            <td>${transaction.date}</td>

            <td>${transaction.description}</td>

            <td>

                <span class="category">

                    ${transaction.category}

                </span>

            </td>

            <td class="${transaction.type}">

                ${transaction.type==="income" ? "+" : "-"}

                ₹${transaction.amount}

            </td>

            <td>

                <div class="action-buttons">

                    <button
                    class="edit-btn"
                    onclick="editTransaction(${index})">

                        <i class="ri-pencil-line"></i>

                    </button>

                    <button
                    class="delete-btn"
                    onclick="deleteTransaction(${index})">

                        <i class="ri-delete-bin-line"></i>

                    </button>

                </div>

            </td>

        </tr>

        `;

    });

}
const resetBtn = document.getElementById("resetData");
resetBtn.addEventListener("click",()=>{

    const ok = confirm("Are you sure you want to reset all data?");

    if(!ok) return;

    transactions=[];

    localStorage.removeItem("transactions");

    searchInput.value="";
    filterType.value="all";

    renderTransactions();

    updateDashboard();

    updateChart(); // if using chart

    alert("All data has been reset successfully.");

});