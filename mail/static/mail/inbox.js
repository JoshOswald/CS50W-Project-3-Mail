document.addEventListener('DOMContentLoaded', function() {

  // Use buttons to toggle between views
  document.querySelector('#inbox').addEventListener('click', () => load_mailbox('inbox'));
  document.querySelector('#sent').addEventListener('click', () => load_mailbox('sent'));
  document.querySelector('#archived').addEventListener('click', () => load_mailbox('archive'));
  document.querySelector('#compose').addEventListener('click', compose_email);
  document.querySelector('#compose-form').addEventListener('submit', (event) => submitEmail());
  // By default, load the inbox
  load_mailbox('inbox');
});

function submitEmail() {

  console.log("STEP2");

  fetch('/emails', {
    method: 'POST',
    body: JSON.stringify({
        recipients: 'pim@pim.com',
        subject: 'Meeting time',
        body: 'How about we meet tomorrow at 3pm?'
    })
  })
  .then(response => response.json())
  .then(result => {
      // Print result
      console.log(result);
  });
}

function compose_email() {

  // Show compose view and hide other views
  document.querySelector('#emails-view').style.display = 'none';
  document.querySelector('#compose-view').style.display = 'block';

  // Clear out composition fields
  document.querySelector('#compose-recipients').value = '';
  document.querySelector('#compose-subject').value = '';
  document.querySelector('#compose-body').value = '';

  //On form submit get submission
  //then idk but you need a seperate event listener type thingy

  /*
  console.log("step1");
      document.querySelector('compose-form').onsubmit = function() {
          fetch('/emails', {
            method: 'POST',
            body: JSON.stringify({
                recipients: 'pim@pim.com',
                subject: 'TEST time',
                body: 'How about we meet tomorrow at 3pm?'
            })
          })
          .then(response => response.json())
          .then(result => {
            // Print result
            console.log(result);
          });
      };*/
}

function load_mailbox(mailbox) {
  
  // Show the mailbox and hide other views
  document.querySelector('#emails-view').style.display = 'block';
  document.querySelector('#compose-view').style.display = 'none';

  let listedEmails = '';

  fetch('/emails/inbox')
  .then(response => response.json())
  .then(emails => {
      // Print emails

      for (const email of emails){
        listedEmails = listedEmails + `<p>From: ${email.sender}</p>` + `<h4>Subject: ${email.subject}</h4>`;

        //console.log(listedEmails + `TEST`);
      }
      document.querySelector('#emails-view').innerHTML = `<h3><u>${mailbox.charAt(0).toUpperCase() + mailbox.slice(1)}</u></h3>` + listedEmails;

  });

  // Show the mailbox name
  document.querySelector('#emails-view').innerHTML = `<h3><u>${mailbox.charAt(0).toUpperCase() + mailbox.slice(1)}</u></h3>`;
}

/*
//Only run is page is loaded
document.addEventListener('DOMContentLoaded', function() {
  //Get specific form
  const form = document.getElementById('compose-form');

  //listen for when specified form is submitted
  form.addEventListener('submit', function(event) {
    //make sure the submission is post
    if (event.target.method.toLowerCase() === 'post'){
      var nameValue = document.getElementById("compose-subject").value;

      console.log(nameValue);
      
      fetch('/emails', {
            method: 'POST',
            body: JSON.stringify({
                recipients: document.getElementById("compose-recipients").value,
                subject: document.getElementById("compose-subject").value,
                body: document.getElementById("compose-body").value
            })
          })
          .then(response => response.json())
          .then(result => {
            // Print result
            console.log(result);
          });
    }
  });
});

document.addEventListener('DOMContentLoaded', function() {
  //Get specific form
  const form = document.getElementById('compose-form');

  //listen for when specified form is submitted
  form.addEventListener('submit', function(event) {
    //make sure the submission is post
    if (event.target.method.toLowerCase() === 'post'){
      var nameValue = document.getElementById("compose-subject").value;

      console.log(nameValue);
      console.log("Recipiant: " + document.getElementById("compose-recipients").value);
      console.log("Subject: " + document.getElementById("compose-subject").value);
      console.log("Body: " + document.getElementById("compose-body").value);
      
      try {
    const response = fetch('/emails', {
            method: 'POST',
            body: JSON.stringify({
                recipients: document.getElementById("compose-recipients").value,
                subject: document.getElementById("compose-subject").value,
                body: document.getElementById("compose-body").value
            })
          })
          .then(response => response.json())
          .then(result => {
            // Print result
            console.log(result);
          });
    
    // Check if the server responded with an error code (404, 500, etc.)
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    
    const data = response.json();
    console.log(data);
  } catch (error) {
    // This will catch the "TypeError: NetworkError..." without crashing your app
    console.error("The request failed completely. Check CORS, connection, or extensions.", error);
  }


    }
  });
});*/