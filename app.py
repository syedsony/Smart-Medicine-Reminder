from flask import Flask,jsonify,request;app=Flask(__name__,static_folder='.',static_url_path='')
import sqlite3
reminders =["dawai khana"]
conn=sqlite3.connect('reminders.db')
conn.execute("CREATE TABLE IF NOT EXISTS reminders(id INTEGER PRIMARY KEY,task TEXT)")
conn.commit()
conn.close()


@app.route('/')
def home():
   return app.send_static_file('index.html')




@app.route('/reminders')




def get_reminders():
    conn=sqlite3.connect('reminders.db')
    rows=conn.execute("SELECT * FROM reminders").fetchall()
    conn.close()
    return jsonify(rows)

@app.route('/add',methods=['POST'])
def add_reminder():
    data=request.get_json()
    conn=sqlite3.connect('reminders.db')
    conn.execute("INSERT INTO reminders(task)VALUES(?)",(data['task'],))
    conn.commit()
    conn.close()
    return "added"
app.run(debug=True)