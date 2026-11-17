document.addEventListener("DOMContentLoaded", function () {
  // Use buttons to toggle between views
  document
    .querySelector("#inbox")
    .addEventListener("click", () => load_mailbox("inbox"));
  document
    .querySelector("#sent")
    .addEventListener("click", () => load_mailbox("sent"));
  document
    .querySelector("#archived")
    .addEventListener("click", () => load_mailbox("archive"));
  document.querySelector("#compose").addEventListener("click", compose_email);

  // On Email Submit
  document
    .querySelector("#compose-form")
    .addEventListener("submit", (event) => {
      event.preventDefault();
      submitEmail();
    });

  // By default, load the inbox
  load_mailbox("inbox");
});

function submitEmail() {
  fetch("/emails", {
    method: "POST",
    body: JSON.stringify({
      recipients: document.getElementById("compose-recipients").value,
      subject: document.getElementById("compose-subject").value,
      body: document.getElementById("compose-body").value,
    }),
  })
    .then((response) => response.json())
    .then((result) => {
      // Print result
      console.log(result);
      load_mailbox("sent");
    });
}

function compose_email() {
  // Show compose view and hide other views
  blockEverything();
  document.querySelector("#compose-view").style.display = "block";

  // Clear out composition fields
  document.querySelector("#compose-recipients").value = "";
  document.querySelector("#compose-subject").value = "";
  document.querySelector("#compose-body").value = "";
}

function compose_email_reply(email_id) {
  // Show compose view and hide other views
  blockEverything();
  document.querySelector("#compose-view").style.display = "block";

  fetch("/emails/" + email_id)
    .then((response) => response.json())
    .then((email) => {
      document.querySelector("#compose-recipients").value = email.sender;
      if (email.subject.slice(0, 4) === "Re: "){
        document.querySelector("#compose-subject").value = email.subject;
      } else {
        document.querySelector("#compose-subject").value = "Re: " + email.subject;
      }
      document.querySelector("#compose-body").value = "On " + email.timestamp + " " + email.sender + " wrote:\n" + email.body;
    });
}

function load_mailbox(mailbox) {

  // Show the mailbox and hide other views
  blockEverything();
  document.querySelector("#emails-view").style.display = "block";

  // Show the mailbox name
  document.querySelector("#emails-view").innerHTML =
    `<h3><u>${mailbox.charAt(0).toUpperCase() + mailbox.slice(1)}</u></h3>`;

  fetch("/emails/" + mailbox, {
    method: "GET",
  })
    .then((response) => response.json())
    .then((emails) => {
      // Print emails

      for (const email of emails) {

        const new_email = document.createElement("button");
        new_email.className = "email-container";
        new_email.innerHTML = `<div class="email-sender">From: ${email.sender}</div><div class="email-subject">Subject: ${email.subject}</div><div class="email-timestamp">Sent: ${email.timestamp}</div>`;
        new_email.id = email.id;

        if (email.read == false) {
          new_email.className = "email-container";
        } else {
          new_email.className = "email-container email-container-read";
        }

        document.querySelector("#emails-view").append(new_email);
      }

      const buttons = document.querySelectorAll(".email-container");

      buttons.forEach((button) => {
        button.addEventListener("click", (event) => {
          load_email(event.target.id, mailbox);
        });
      });
    });
}

function load_email(email_id, mailbox) {

  fetch('/emails/'+email_id)
    .then((response) => response.json())
    .then((email) => {
      const inner = `<div>
            <p><b>From:</b> ${email.sender}</p>
            <p><b>To:</b> ${email.recipients}</p>
            <p><b>Subject:</b> ${email.subject}</p>
            <p><b>Timestamp:</b> ${email.timestamp}</p>
        </div>
        <div>${email.body}</div>`;
      document.querySelector("#email-view").innerHTML = inner;

      blockEverything();
      document.querySelector("#email-view").style.display = "block";

      const element = document.createElement("button");
      element.innerHTML = "Reply";
      element.id = "reply";
      element.classList = "btn btn-sm btn-outline-primary email-nav-div";
      element.addEventListener("click", function () {
        compose_email_reply(email_id);
      });
      document.querySelector("#email-view").append(element);

      console.log(mailbox);

      if (mailbox != "sent") {
        const archive = document.createElement("button");
        archive.id = "archive";
        archive.classList = "btn btn-sm btn-outline-primary email-nav-div";
        if (email.archived === false) {
          archive.innerHTML = "Archive";
          archive.addEventListener("click", function () {
            archive_email(email_id, true);
          });
        } else {
          archive.innerHTML = "Unarchive";
          archive.addEventListener("click", function () {
            archive_email(email_id, false);
          });
        }
        document.querySelector("#email-view").append(archive);
      }
      
    });

    fetch("/emails/" + email_id, {
      method: "PUT",
      body: JSON.stringify({
        read: true,
      })
    });
}

async function archive_email(email_id, archive) {

  blockEverything();

  fetch("/emails/" + email_id, {
    method: "PUT",
    body: JSON.stringify({
      archived: archive,
    }),
  }).then(response => {
      load_mailbox("inbox");
    });
}

function blockEverything(){
  document.querySelector("#emails-view").style.display = "none";
  document.querySelector("#compose-view").style.display = "none";
  document.querySelector("#email-view").style.display = "none";
}