
// DOM content load
window.addEventListener('DOMContentLoaded', async () => {

    const response = await fetch('/get-word');
    const data = await response.json();

    const {hint, word, index} = data;
    game = new Hangman(hint, word, index);
    game.init();
})

class Hangman{
    constructor(hint, word, index){
        this.hint = hint;
        this.word = word;
        this.index = index;
        this.correctGuesses = 0;
        this.wrongGuesses = 0;

        this.hint_elm = document.getElementById('hint');
        this.blanks = document.querySelectorAll('#blanks span');
        this.keyboard = document.querySelectorAll('#keyboard button');
    }

    init(){
        this.hint_elm.innerHTML = "Hint: " + this.hint;
        this.blanks[this.index].innerHTML = this.word[this.index]

        this.keyboard.forEach(button => {
            button.addEventListener('click', () => {
                button.disabled = true;
                button.style.cssText = "opacity: 0.5";
                this.handle_guess(button);
            });
        });
    }

    handle_guess(button){
        const letter = button.innerHTML;
        let indices = [];
    
        for(let i = 0; i < this.word.length; i++){
            if(letter.toUpperCase() === this.word[i].toUpperCase())
                indices.push(i);
        }

        // If correct guess
        if(indices.length > 0){
            indices.forEach(i => {
                this.blanks[i].innerHTML = letter;
                this.correctGuesses++;
            });
        }
        // Else wrong guess
        else{
            this.wrongGuesses++;

            if(this.wrongGuesses == 1)
                this.show_head();
            else if(this.wrongGuesses == 2)
                this.show_body();
            else if(this.wrongGuesses == 3)
                this.show_left_arm();
            else if(this.wrongGuesses == 4)
                this.show_right_arm();
            else if(this.wrongGuesses == 5)
                this.show_left_leg();
            else if(this.wrongGuesses == 6)
                this.show_right_leg();
        }

        this.validate();
    }

    show_head(){
        const head = document.getElementById('head');
        head.style.display = 'inline';
    }

    show_body(){
        const body = document.getElementById('body');
        body.style.display = 'inline';
    }

    show_left_arm(){
        const left_arm = document.getElementById('left-arm');
        left_arm.style.display = 'inline';
    }

    show_right_arm(){
        const right_arm = document.getElementById('right-arm');
        right_arm.style.display = 'inline';
    }

    show_left_leg(){
        const left_leg = document.getElementById('left-leg');
        left_leg.style.display = 'inline';
    }

    show_right_leg(){
        const right_leg = document.getElementById('right-leg');
        right_leg.style.display = 'inline';
    }

    validate(){
        if( (this.correctGuesses + 1) === 6  )
            window.location.href = '/gameover?result=win';
        else if(this.wrongGuesses === 6)
            window.location.href = '/gameover?result=lose&word='+this.word;
    }
}

