/* =================================================================
   EXPENSE TRACKER PRO — DASHBOARD SCRIPT
   Scope (current step):
     - Render summary cards (Balance, Income, Expense, Transactions)
     - Render dynamic welcome date
     - Mobile sidebar open/close toggle
   NOT in scope yet: Add/Edit/Delete, Search, Filters, localStorage
   persistence (data layer is stubbed to plug those in later
   without touching render logic).

   Table of Contents:
   1. Config / Constants
   2. Data Layer (stubbed — future localStorage lives here)
   3. Calculation Layer (pure functions)
   4. Utility Helpers
   5. DOM Cache
   6. Render Layer
   7. Event Handlers
   8. Init
================================================================= */

(function () {
    'use strict';

    /* =============================================================
       1. CONFIG / CONSTANTS
    ============================================================== */
    const CONFIG = {
        STORAGE_KEY: 'expenseTrackerPro_transactions', // reserved for future localStorage step
        CURRENCY: 'INR',
        LOCALE: 'en-IN',
    };


    /* =============================================================
       2. DATA LAYER
       This is the ONLY place that should know where transaction
       data comes from. Right now it returns an empty array.
       Later, this function will read from localStorage:

           const raw = localStorage.getItem(CONFIG.STORAGE_KEY);
           return raw ? JSON.parse(raw) : [];

       Every other function in this file consumes data through
       this function, so swapping the source later requires
       zero changes anywhere else.
    ============================================================== */
    function getTransactions() {
        // TODO: connect to localStorage in a future step
        const transactions = [];
        return transactions;
    }


    /* =============================================================
       3. CALCULATION LAYER
       Pure functions: given the same transactions array, they
       always return the same result. No DOM access here — this
       keeps the math testable and reusable (e.g. in reports later).

       Expected transaction shape (for future reference):
       { id, title, amount, type: 'income' | 'expense', date }
    ============================================================== */
    function calculateSummary(transactions) {
        const summary = transactions.reduce(
            (acc, txn) => {
                if (txn.type === 'income') {
                    acc.totalIncome += txn.amount;
                } else if (txn.type === 'expense') {
                    acc.totalExpense += txn.amount;
                }
                return acc;
            },
            { totalIncome: 0, totalExpense: 0 }
        );

        return {
            balance: summary.totalIncome - summary.totalExpense,
            income: summary.totalIncome,
            expense: summary.totalExpense,
            transactionCount: transactions.length,
        };
    }


    /* =============================================================
       4. UTILITY HELPERS
    ============================================================== */
    function formatCurrency(amount) {
        return new Intl.NumberFormat(CONFIG.LOCALE, {
            style: 'currency',
            currency: CONFIG.CURRENCY,
            maximumFractionDigits: 2,
        }).format(amount);
    }

    function formatFriendlyDate(date) {
        return new Intl.DateTimeFormat(CONFIG.LOCALE, {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        }).format(date);
    }


    /* =============================================================
       5. DOM CACHE
       All DOM lookups happen once, here, instead of scattered
       across the file. Cheap insurance against repeated
       getElementById calls and easy to spot if an id is missing.
    ============================================================== */
    const dom = {
        currentDate: document.getElementById('currentDate'),
        totalBalance: document.getElementById('totalBalance'),
        totalIncome: document.getElementById('totalIncome'),
        totalExpense: document.getElementById('totalExpense'),
        totalTransactions: document.getElementById('totalTransactions'),
        sidebar: document.getElementById('sidebar'),
        menuToggle: document.getElementById('menuToggle'),
    };


    /* =============================================================
       6. RENDER LAYER
       These functions ONLY touch the DOM. They never calculate
       or fetch data themselves — they receive ready values.
    ============================================================== */
    function renderSummaryCards(summary) {
        dom.totalBalance.textContent = formatCurrency(summary.balance);
        dom.totalIncome.textContent = formatCurrency(summary.income);
        dom.totalExpense.textContent = formatCurrency(summary.expense);
        dom.totalTransactions.textContent = summary.transactionCount;
    }

    function renderWelcomeDate() {
        dom.currentDate.textContent = formatFriendlyDate(new Date());
    }


    /* =============================================================
       7. EVENT HANDLERS
    ============================================================== */
    function toggleSidebar() {
        dom.sidebar.classList.toggle('sidebar--open');
    }

    function registerEventListeners() {
        dom.menuToggle.addEventListener('click', toggleSidebar);
    }


    /* =============================================================
       8. INIT
       Single entry point. Runs once the DOM is fully parsed,
       guaranteeing every dom.* lookup above already resolved
       to a real element.
    ============================================================== */
    function init() {
        const transactions = getTransactions();
        const summary = calculateSummary(transactions);

        renderWelcomeDate();
        renderSummaryCards(summary);
        registerEventListeners();
    }

    document.addEventListener('DOMContentLoaded', init);

})();