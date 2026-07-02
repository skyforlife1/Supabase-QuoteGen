//Project: Random Quote Generator

//Supabase client connection 
const supabaseUrl = 'https://bwrxrlemyxheouescyid.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ3cnhybGVteXhoZW91ZXNjeWlkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI5NTU4NDMsImV4cCI6MjA5ODUzMTg0M30.28-zuhfCWzBNFAHIna6e0PBPjl5bleTSrgAukm1GIHI';
const supabaseClient = window.supabase.createClient(supabaseUrl, supabaseKey);


//Variables 
let btn = document.querySelector('#new-quote');
let quote = document.querySelector('.quote');
let person = document.querySelector('.person');

//Fetch quotes from Supabase
async function fetchQuotes() {

    // Get total number of quotes
    const { count, error: countError } = await supabaseClient
        .from('Quotes')
        .select('*', { count: 'exact', head: true });

    if (countError) {
        console.error(countError);
        return null;
    }

    const randomIndex = Math.floor(Math.random() * count);

    // Fetch one random quote
    const { data, error } = await supabaseClient
        .from('Quotes')
        .select('*')
        .range(randomIndex, randomIndex)
        .single();

    if (error) {
        console.error(error);
        return null;
    }

    return data;
}


//update display with new quote
async function updateQuote() {
    const quoteData = await fetchQuotes();
    if (quoteData) {
        quote.innerText = quoteData.quote;
        person.innerText = quoteData.person;
    }
}

//Event listener for button click
btn.addEventListener('click', updateQuote);

updateQuote();




