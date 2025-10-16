let chips = 0;
let pocket = false;
let twomult = false;
let threemult = false;
let fourmult = false;
const checkbox = document.getElementById('pocket');
const twomultcheckbox = document.getElementById('twomult');
const threemultcheckbox = document.getElementById('threemult');
const fourmultcheckbox = document.getElementById('fourmult');
window.onload = function() {
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
}

function ftwomultiply() {
    twomult = true;
}

function fthreemultiply() {
    threemult = true;
}

function ffourmultiply() {
    fourmult = true;
}

function fpocket() {
  pocket = true;
  checkbox.checked = true;
  console.log('pocket is now true');
}



function fpair() {
  if (pocket == true) {  
    chips += 2;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    pocket = false;
    checkbox.checked = false;
    console.log('pocket is now false');
  }
  else if (twomult == true) {
    chips += 2;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    twomult = false;
    twomultcheckbox.checked = false;
    console.log('twomult is now false');
  }
  else if (threemult == true) {
    chips += 3;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    threemult = false;
    threemultcheckbox.checked = false;
    console.log('threemult is now false');
  }
  else if (fourmult == true) {
    chips += 4;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    fourmult = false;
    fourmultcheckbox.checked = false;
    console.log('fourmult is now false');
  }
  else {
    
    chips += 1;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
  }
}

function fplus1() {
  chips += 1;
  document.getElementsByClassName("chips-display")[0].innerHTML = chips;
}

function fminus1() {
  if (chips > 0) {
    chips -= 1;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
  }
  else {
    alert("You can't have negative chips!");
  }
}

function freset() {
  chips = 0;
  alert("Chips have been reset to 0.");
  document.getElementsByClassName("chips-display")[0].innerHTML = chips;  
}

function fthreeofakind() {
  if (pocket == true) {
    
    chips += 4;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    pocket = false;
    checkbox.checked = false;
    console.log('pocket is now false');
  }
  else if (twomult == true) {
    chips += 6;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    twomult = false;
    twomultcheckbox.checked = false;
    console.log('twomult is now false');
  }

  else if (threemult == true) {
    chips += 9;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    threemult = false;
    threemultcheckbox.checked = false;
    console.log('threemult is now false');
  }

  else if (fourmult == true) {
    chips += 12;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    fourmult = false;
    fourmultcheckbox.checked = false;
    console.log('fourmult is now false');
  }

  else {
    chips += 3;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
  }
}

function fstraight() {
  if (pocket == true) {
    chips += 5;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    pocket = false;
    checkbox.checked = false;
    console.log('pocket is now false');
  }

  else if (twomult == true) {
    chips += 8;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    twomult = false;
    twomultcheckbox.checked = false;
    console.log('twomult is now false');
  }

  else if (threemult == true) {
    chips += 12;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    threemult = false;
    threemultcheckbox.checked = false;
    console.log('threemult is now false');
  }

  else if (fourmult == true) {
    chips += 16;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    fourmult = false;
    fourmultcheckbox.checked = false;
    console.log('fourmult is now false');
  }

  else {
    chips += 4;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
  }
}

function fflush() {
  if (pocket == true) {
    
    chips += 6;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    pocket = false;
    checkbox.checked = false;
    console.log('pocket is now false');
  }

  else if (twomult == true) {
    chips += 10;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    twomult = false;
    twomultcheckbox.checked = false;
    console.log('twomult is now false');
  }

  else if (threemult == true) {
    chips += 15;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    threemult = false;
    threemultcheckbox.checked = false;
    console.log('threemult is now false');
  }

  else if (fourmult == true) {
    chips += 20;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    fourmult = false;
    fourmultcheckbox.checked = false;
    console.log('fourmult is now false');
  }

  else {
    chips += 5;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
  }
}

function ffullhouse() {
  if (pocket == true) {
    
    chips += 5;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    pocket = false;
    checkbox.checked = false;
    console.log('pocket is now false');
  }

  else if (twomult == true) {
    chips += 8;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    twomult = false;
    twomultcheckbox.checked = false;
    console.log('twomult is now false');
  }

  else if (threemult == true) {
    chips += 12;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    threemult = false;
    threemultcheckbox.checked = false;
    console.log('threemult is now false');
  }

  else if (fourmult == true) {
    chips += 16;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    fourmult = false;
    fourmultcheckbox.checked = false;
    console.log('fourmult is now false');
  }

  else {
    chips += 4;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
  }
}

function ftwopair() {
  if (pocket == true) {
    
    chips += 5;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    pocket = false;
    checkbox.checked = false;
    console.log('pocket is now false');
  }

  else if (twomult == true) {
    chips += 8;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    twomult = false;
    twomultcheckbox.checked = false;
    console.log('twomult is now false');
  }

  else if (threemult == true) {
    chips += 12;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    threemult = false;
    threemultcheckbox.checked = false;
    console.log('threemult is now false');
  }

  else if (fourmult == true) {
    chips += 16;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    fourmult = false;
    fourmultcheckbox.checked = false;
    console.log('fourmult is now false');
  }

  else {
    chips += 4;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
  }
}

function fthreeepair() {
  if (pocket == true) {
    
    chips += 7;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    pocket = false;
    checkbox.checked = false;
    console.log('pocket is now false');
  }

  else if (twomult == true) {
    chips += 12;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    twomult = false;
    twomultcheckbox.checked = false;
    console.log('twomult is now false');
  }

  else if (threemult == true) {
    chips += 18;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    threemult = false;
    threemultcheckbox.checked = false;
    console.log('threemult is now false');
  }

  else if (fourmult == true) {
    chips += 24;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    fourmult = false;
    fourmultcheckbox.checked = false;
    console.log('fourmult is now false');
  }

  else {
    chips += 6;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
  }
}
function ffourpair() {
  if (pocket == true) {
    
    chips += 9;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    pocket = false;
    checkbox.checked = false;
    console.log('pocket is now false');
  }

  else if (twomult == true) {
    chips += 16;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    twomult = false;
    twomultcheckbox.checked = false;
    console.log('twomult is now false');
  }

  else if (threemult == true) {
    chips += 24;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    threemult = false;
    threemultcheckbox.checked = false;
    console.log('threemult is now false');
  }

  else if (fourmult == true) {
    chips += 32;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    fourmult = false;
    fourmultcheckbox.checked = false;
    console.log('fourmult is now false');
  }

  else {
    chips += 8;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
  }
}


function fstraightflush() {
  if (pocket == true) {
    
    chips += 11;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    pocket = false;
    checkbox.checked = false;
    console.log('pocket is now false');
  }

  else if (twomult == true) {
    chips += 20;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    twomult = false;
    twomultcheckbox.checked = false;
    console.log('twomult is now false');
  }

  else if (threemult == true) {
    chips += 30;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    threemult = false;
    threemultcheckbox.checked = false;
    console.log('threemult is now false');
  }

  else if (fourmult == true) {
    chips += 40;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    fourmult = false;
    fourmultcheckbox.checked = false;
    console.log('fourmult is now false');
  }

  else {
    chips += 10;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
  }
}

function froyalflush() {
  if (pocket == true) {
    chips += 12;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    pocket = false;
    checkbox.checked = false;
    console.log('pocket is now false');
  }

  else if (twomult == true) {
    chips += 24;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    twomult = false;
    twomultcheckbox.checked = false;
    console.log('twomult is now false');
  }

  else if (threemult == true) {
    chips += 36;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    threemult = false;
    threemultcheckbox.checked = false;
    console.log('threemult is now false');
  }

  else if (fourmult == true) {
    chips += 48;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
    fourmult = false;
    fourmultcheckbox.checked = false;
    console.log('fourmult is now false');
  }

  else {
    chips += 11;
    document.getElementsByClassName("chips-display")[0].innerHTML = chips;
  }
}