//  get class
let submits = document.querySelectorAll('.submits')[0];
let menu = document.querySelectorAll('.menu')[0];
let play = document.querySelectorAll('.play')[0];


// get Id

// content login
let name = document.getElementById('name');
let password = document.getElementById('password');
let submit = document.getElementById('submit');

// content menu
let btnJouer = document.getElementById('btnplayjoueur');
let title = document.getElementById('title');
let btnNav = document.getElementById('btnNav');




let tour = 'X';


// window 
window.onload = function () {
    if (localStorage.user != null && localStorage.user.length > 0) {
        submits.style.display = 'none';
        menu.style.display = 'block';
    } else {
        submits.style.display = 'block';
        menu.style.display = 'none';
    }
}



// create from
let dataUser = [];
if (localStorage.user != null) {
    dataUser = JSON.parse(localStorage.getItem('user'));
} else {
    let dataUser = []
}



submit.onclick = function(){
    let newUser = {
        name: name.value,
        password: password.value,
    }
    if (name.value != '' && name.value.length < 20 && password.value != '' && password.value.length < 20) {
        // cleare
        dataUser.push(newUser)
        
        // style menu and this 
        this.parentElement.style.display = 'none';
        setTimeout(function () {
            menu.style.display = 'block';
        },500)
        
    }
    localStorage.setItem('user', JSON.stringify(dataUser));
}

// btn enter in game
btnJouer.onclick = function () {
            menu.style.display = 'none';
            play.style.display = 'block';
}


// function setTimeout
function setTimeoutFu() {
    document.querySelectorAll('.btnreload')[0].style.display = 'none';
    setTimeout(function () {
        title.innerHTML = 1;
    },2000)
    setTimeout(function () {
        x = 2;
        title.innerHTML = 2;
    },3000)
    setTimeout(function () {
        x = 3;
        title.innerHTML = 3;
    },4000)
    setTimeout(function () {
        location.reload();
    },5000)
}

// style winner 
function end(num1, num2, num3) {
    title.innerHTML = squares[num1] + ' winner';
    
    document.getElementById('item' + num1).style.background = '#AC00EB';
    document.getElementById('item' + num2).style.background = '#AC00EB';
    document.getElementById('item' + num3).style.background = '#AC00EB';
    
    setTimeoutFu()
}

// condition winner 
let squares = []
function winner() {
    for (let i = 1; i < 10; ++i) {
        squares[i] = document.getElementById('item' + i).innerHTML;
    }
    if (squares[1] === squares[2] && squares[2] === squares[3] && squares[1] != '' ) {
        end(1,2,3);
    }
    else if (squares[4] === squares[5] && squares[5] === squares[6] && squares[4] != '' ) {
        end(4,5,6);

    
    }
    else if (squares[7] === squares[8] && squares[8] === squares[9] && squares[7] != '' ) {
        end(7,8,9);
    }
    else if (squares[1] === squares[4] && squares[4] === squares[7] && squares[7] != '' ) {
        end(1,4,7);
    }
    else if (squares[2] === squares[5] && squares[5] === squares[8] && squares[5] != '' ) {
        end(2,5,8);
    }
    else if (squares[3] === squares[6] && squares[6] === squares[9] && squares[6] != '' ) {
        end(3,6,9);
    }
    else if (squares[1] === squares[5] && squares[5] === squares[9] && squares[5] != '' ) {
        end(1,5,9);
    }
    else if (squares[3] === squares[5] && squares[5] === squares[7] && squares[5] != '' ) {
        end(3,5,7);
    } 
    
}


// system play game
function game(id) {
    let element = document.getElementById(id);
    if (tour === 'X' && element.innerHTML == '') {
        element.innerHTML = 'X';
        tour = 'O';
        title.innerHTML = 'O';
    }
    else if(tour === 'O' && element.innerHTML == '') {
        element.innerHTML = 'O';
        tour = 'X';
        title.innerHTML = 'X';
    }
    winner();
}


//  click btnNav
let x = 0
function homeclick() {
    x++;
    if (x === 1) {
        document.querySelectorAll('.home')[0].style.display = 'block';
        btnNav.innerHTML = '&#10761;';
    } else {
        document.querySelectorAll('.home')[0].style.display = 'none';
        btnNav.innerHTML = '☰';
        x = 0;
    }
}


// Back
function Back() {
    menu.style.display = 'block';
    play.style.display = 'none';
}


