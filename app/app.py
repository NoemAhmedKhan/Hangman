import json
import random
from flask import Flask, render_template, jsonify, request

app = Flask(__name__, template_folder='../templates', static_folder='../static')

# app.route()
@app.route("/")  # <-- root
def main_page():
    return render_template("main.html")

@app.route("/gamestart")
def game_start():
    return render_template("gamestart.html")

@app.route("/get-word")
def get_word():
    # - opening words.json file - storing hint, word, and index (to place hint letter in an empty blank)
    with open('app/words.json', 'r') as file:
        words_bank = json.load(file)

    hint_list = list(words_bank.keys())
    hint = random.choice(hint_list)
    word = random.choice(words_bank[hint])
    index = random.randrange(len(word))

    return jsonify({
        "hint": hint,
        "word": word,
        "index": index
    })

@app.route("/gameover")
def game_over():
    result = request.args.get('result')
    message = ""

    if result == 'win':
        message = 'You Win!'
    elif result == 'lose':
        word = request.args.get('word')
        message = 'You Lose! The Word Was ' + word

    return render_template("gameover.html", message=message)

if __name__ == "__main__":
    app.run(debug=True)