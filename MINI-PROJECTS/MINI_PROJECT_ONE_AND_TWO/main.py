import os
import json
from flask import Flask, request, redirect, url_for, render_template
from dotenv import load_dotenv
from datetime import datetime 
from flask_pymongo import PyMongo
import re # python text pattern tool


app = Flask(__name__) # creates my flask app

load_dotenv()  # Load key/value pairs of .env into the environment

# reads info string from .env
uri = os.getenv("MONGODB_URI") 
db_user = os.getenv("MONGODB_USERNAME") 
db_pass = os.getenv("MONGODB_PASSWORD")
db_name = os.getenv("DATABASE_NAME")
uri = uri+f"/{db_name}?retryWrites=true&w=majority" # this adds the database name to the end of the connection string

# quick tests
print(db_user)
print(db_name)

app.config["MONGO_URI"] = uri # gives connection string to flask with exact name flask-pymongo looks for
app.secret_key = "BAD_SECRET_KEY" # for sessions later?
mongo = PyMongo(app) # creates the mongo connection 
format_string = "%Y-%m-%d" # useful?

cats = mongo.db.cats

try:
    print(mongo.cx) # prints client details if connection works
    print(mongo.db.cats) # prints collection object
except Exception as e:
    print(e)


UPLOAD_FOLDER = 'static/uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif'}
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024 # 16 MB limit

@app.route('/')
def index():
    return render_template("index.html")

@app.route("/catForm",methods = ['POST'])
def catForm():
    #key is the same as in the form :)
    uploadedfile = request.files['the_file']
    #save file to uploads folder
    filename = f"{int(datetime.now().timestamp())}_{uploadedfile.filename}" # adds time to the name
    print(filename)
    uploadedfile.save(os.path.join(app.config['UPLOAD_FOLDER'],filename)) # writes the bytes to disk
    app.logger.info(request.form) # prints
   
    # document to store, uses same values as in the html
    dataToMongo = {
        'cat_name': request.form['cat_name'],
        'owner': request.form['cat_owner'],
        'age': int(request.form['cat_age']), # turns text into number
        'imagePath':f"uploads/{filename}",
        'rotation': float(request.form['rotation']),
        # float = turns text into number
        'x': float(request.form['x']),
        'y': float(request.form['y']),
        'z': float(request.form['z']),
        'hearts': 0,
        'comments': []
    }

    try: 
        cats.insert_one(dataToMongo) # inserts data to mongo into mongo!
        return {"filename": uploadedfile.filename} 
    except Exception as e:
        print(e)
        return {"error": "db"}, 500


# Handle past uploaded images
@app.route('/pastUploads')
def pastUploads():
    age = request.args.get('age', '') # age = key, value even if empty string
    minHearts =  request.args.get('min_hearts', '') 
    name = request.args.get('name', '') 
    conditions = [] # filled below
    if name !='': # if there is a name
        conditions.append({'cat_name': {'$regex': re.escape(name), '$options':
         'i'}}) # $regex = ex: "whisk" can find "whiskers"
        # re.escape = partial match, ignores capitals + treats symbols as plain text, 
        # $options: 'i' - makes it case-insensitive
    if age !='': # if there is an age
        conditions.append({'age': int(age)})
    if minHearts !='': # if there is a minimum hearts
        conditions.append({'hearts': {'$gte': int(minHearts)}}) # gte = greater then or equal
    if len(conditions) > 0: # if at least one condition was sent
        query = {'$and': conditions} # and operator
    else:
        query= {} # this will match all the documents/cats
    try: 
        results = cats.find(query, {'_id':0}).sort('hearts', -1).limit(30)
        return {"test-response": list(results)}
    except Exception as e:
        print(e)
        return {"error": "db"},500


@app.route('/heart')  # will run when js asks for /heart
def heart():
    cats.find_one_and_update( # finds a cat and changes it
        {'imagePath': request.args['imagePath']}, # which cat: matched by image path
        {'$inc': {'hearts':1}} # adds one heart
    )    
    return{"ok": True} # says to js: it worked

@app.route('/comment') # will run when js asks for /comment
def comment():
    newComment = {'user': request.args['user'], # visitor's name
                  'text': request.args['text']} # visitor's comment
    cats.find_one_and_update(
        {'imagePath': request.args['imagePath']}, # which cat
        {'$push': {'comments': newComment}}    # adds to comments list
    )
    return{"ok": True}


app.run(debug = True)
