/*--tabs---*/
function opentab(tabname, event) {
  
  let tablinks = document.getElementsByClassName("tab-links");

  let tabcontents = document.getElementsByClassName("tab-contents");

  for (let tablink of tablinks) {
      tablink.classList.remove("active-link");
  }

  for (let tabcontent of tabcontents) {
      tabcontent.classList.remove("active-tab");
  }
  event.currentTarget.classList.add("active-link");
  document.getElementById(tabname).classList.add("active-tab");
}
/*----typing----*/
const words = ["An Information Technology.", "A Student.", "An Avid Book Reader.", "An Hardworking Individual."];
let i = 0;
let timer;

function typingEffect() {
    let word = words[i].split("");
    var loopTyping = function() {
        if (word.length > 0) {
            document.getElementById('typing-text').innerHTML += word.shift();
        } else {
        
            setTimeout(deletingEffect, 2000);
            return false;
        }
        timer = setTimeout(loopTyping, 100);
    };
    loopTyping();
}
/*  deleting effect */
function deletingEffect() {
    let word = words[i].split("");
    var loopDeleting = function() {
        if (word.length > 0) {
            word.pop();
            document.getElementById('typing-text').innerHTML = word.join("");
        } else {
            
            if (words.length > i + 1) {
                i++;
            } else {
                i = 0; 
            }
            setTimeout(typingEffect, 500);
            return false;
        }
        timer = setTimeout(loopDeleting, 50); 
    };
    loopDeleting();
}
document.addEventListener("DOMContentLoaded", typingEffect);

/*-----passin cardes--------*/

document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll('.passion-card');
    
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
            card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        }, index * 200); 
    });
});
/*    Fontswesome &icons */
const fontAwesomeLink = document.createElement('link');
fontAwesomeLink.rel = 'stylesheet';
fontAwesomeLink.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css';
document.head.appendChild(fontAwesomeLink);
window.addEventListener('DOMContentLoaded', () => {
    
    const contactIcons = document.querySelectorAll('.contact-icons i');
    const sendButton = document.querySelector('.contact-form form .send');

    contactIcons.forEach((icon, index) => {
        icon.style.opacity = '1';
        icon.style.display = 'flex'; 
    });

    if (sendButton) {
        sendButton.style.opacity = '1';
    }
});
/*-----hidden text-------*/

window.addEventListener('DOMContentLoaded', () => {
    
    const homeTexts = document.querySelectorAll('.hidden-text');
    
    homeTexts.forEach((text, index) => {
        setTimeout(() => {
            text.classList.add('show-text');
        }, index * 300); 
    });
});
/*   intraction observers */
document.addEventListener("DOMContentLoaded", () => {
  
  const allSections = document.querySelectorAll('.hidden-section');

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show-section');
        observer.unobserve(entry.target); 
      }
    });
  }, {
    threshold: 0.2 
  });

  allSections.forEach(section => {
    observer.observe(section);
  });
});
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', function(event) {
    // 1. ፎርሙ ገጹን Refresh እንዳያደርገው እንከለክለዋለን
    event.preventDefault();

    // 2. በፎርሙ ውስጥ የተሞሉትን መረጃዎች እንሰበስባለን
    const formData = new FormData(form);

    // status ፅሁፉን "እየላከ ነው..." ወደሚል እንቀይረው
    status.style.color = "orange";
    status.textContent = "Sending...";

    // 3. መረጃውን በ Fetch API ወደ Formspree መላክ
    fetch(form.action, {
        method: form.method,
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(response => {
        if (response.ok) {
            // መረጃው በትክክል ከተላከ
            status.style.color = "green";
            status.textContent = "Success! Your message has been sent.";
            form.reset(); // ፎርሙ ውስጥ የተጻፉትን ነገሮች ያጠፋቸዋል (ባዶ ያደርገዋል)
        } else {
            // ከ Formspree በኩል ስህተት ካለ
            status.style.color = "red";
            status.textContent = "Oops! There was a problem sending your message.";
        }
    })
    .catch(error => {
        // የኔትወርክ ችግር ካጋጠመ
        status.style.color = "red";
        status.textContent = "Network error. Please try again later.";
    });
});