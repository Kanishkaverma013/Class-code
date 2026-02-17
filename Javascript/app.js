let seats = document.querySelectorAll(".seat");
let countSpan = document.querySelector(".count");
let amountSpan = document.querySelector(".amount");

let seatPrice = 200;
let selectedSeats = 0;
let totalAmount = 0;

seats.forEach(seat => {
    seat.addEventListener("click", function(){
        seat.classList.toggle("selected");

        if(seat.classList.contains("selected")){
            selectedSeats++;
            totalAmount = totalAmount + seatPrice;
        }
        else{
            selectedSeats--;
            totalAmount = totalAmount-seatPrice;
        }

        countSpan.innerText = selectedSeats;
        amountSpan.innerText = totalAmount;
    });
});
