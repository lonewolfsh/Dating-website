from flask import Flask, render_template, request, redirect, url_for, flash, session
import sqlite3
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
app.secret_key = 'secret123'  # used for session and flash

# ================== DATABASE SETUP ==================

def init_db():
    conn = sqlite3.connect('database/users.db')
    c = conn.cursor()
    c.execute('''CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        fullname TEXT,
        username TEXT UNIQUE,
        password TEXT,
        gender TEXT,
        branch TEXT,
        passing_year TEXT
    )''')
    conn.commit()
    conn.close()

init_db()

# ================== ROUTES ==================

@app.route('/')
def entry():
    return render_template('index.html')

@app.route('/home')
def home():
    print("login")
    return render_template('login.html')

@app.route('/signup', methods=['POST'])
def signup():
    fullname = request.form['fullname']
    username = request.form['username']
    password = request.form['password']
    gender = request.form['gender']
    branch = request.form['branch']
    year = request.form['year']

    hashed_pw = generate_password_hash(password)

    try:
        conn = sqlite3.connect('database/users.db')
        c = conn.cursor()
        c.execute("INSERT INTO users (fullname, username, password, gender, branch, passing_year) VALUES (?, ?, ?, ?, ?, ?)",
                  (fullname, username, hashed_pw, gender, branch, year))
        conn.commit()
        conn.close()
        flash("Signup successful! You can log in now.")
    except sqlite3.IntegrityError:
        flash("Username already exists!")

    return redirect(url_for('home'))

@app.route('/login', methods=['POST'])
def login():
    username = request.form['username']
    password = request.form['password']

    conn = sqlite3.connect('database/users.db')
    c = conn.cursor()
    c.execute("SELECT * FROM users WHERE username = ?", (username,))
    user = c.fetchone()
    conn.close()

    if user and check_password_hash(user[3], password):
        session['username'] = username
        flash(f"Welcome, {user[1]}! Login successful.")
        return redirect(url_for('dashboard'))
    else:
        flash("Invalid credentials.")
        return redirect(url_for('home'))
    
    
@app.route('/dashboard')
def dashboard():
    if 'username' in session:
        return render_template('dashboard.html', user=session['username'])
    else:
        flash("Please log in first.")
        return redirect(url_for('home'))


@app.route('/logout')
def logout():
    session.pop('username', None)
    flash("You have been logged out.")
    return redirect(url_for('home'))
# ================== MAIN ==================

if __name__ == '__main__':
    app.run(debug=True)




