# CAT MUSEUM: About the project

**CATCLAIM**, my first project, was a 3D world where visitors could place a picture of their cat on a big white façade. It drew on Hito Steyerl's 2016 essay *"A Sea of Data: Apophenia and Pattern (Mis-)Recognition"* and Mimi Onuoha's *"The Point of Collection"*. Both argue that data is political: deciding what counts as signal and what counts as noise is never neutral. By making cat pictures the data we extract, we offered a humorous détournement of data collection. The extraction was visible, it required the visitor's consent, and the collected data was displayed openly, unlike the opaque databases of corporations. The database became a place: a gathering spot, an exhibition, a playful virtual copy of the human world it collects from.

After the first project, we got lots of feedback. Most of it asked for **more interaction** and a **more structured, museum-like environment**, and that is exactly what I went with. The project was started with Philippe, but I continued it on my own. At the heart of it is still my love for cats, and the way all cat lovers love to show off their cats and give love to other people's cats. I also went to a Christmas cat show hosted by [Club Félin de Montréal](https://www.facebook.com/clubfelindemontreal), which made me think about cats as art pieces. Combining that with the technical requirements of this project, CATCLAIM became the **Cat Museum**.

The goal is simple: a fun, lighthearted place where cat lovers geek out over their babies. In the museum, a visitor can:

1. **Add their cat** by clicking on a wall and filling in the name, owner, age and a photo. It hangs there as a framed painting.
2. **React to other cats** by clicking a painting to give it a heart or leave a comment.
3. **Search through the cats** by name, age and minimum number of hearts.

The museum also refreshes by itself every 15 seconds, so new cats, hearts and comments from other visitors show up without reloading.

## Expected outcome

I expect people to add their cats (or other things, since there is no filtering system yet) and the museum to slowly fill up. For now there is no limit to the number of cats, hearts or comments.

Future ideas (I have lots, and I love the Cat Museum):

- Host the website live, for example on Render
- Cat recognition for the photos (no dogs allowed!)
- Drag, move and delete your own cat
- Better overall styling and a more advanced search
- Navigate through *all* the cats, not just paintings appearing and disappearing
- More than one room, with a new room generated automatically when the others fill up
- Accounts, to see how many cats you posted and how many you interacted with

## Tech used

Flask (Python), MongoDB Atlas and three.js (JavaScript).

## AI tools

Along with the very helpful notes from Sabine, I used AI (Claude) for this project. I gave it my first project and what I wanted to accomplish, and asked it for a plan of the steps to take accompanied byt outside resources I could consult. On occasion, when I hit a specific problem I couldn’t debug myself, I asked it for more resources. Here are some of the ressources it gave me.

### Resources

**Flask / Python**
- [Flask quickstart](https://flask.palletsprojects.com/en/stable/quickstart/) (routes, `app.run` last)
- [Flask `request.args`](https://flask.palletsprojects.com/en/stable/api/#flask.Request.args) (`.get` with a default)
- [Python `re.escape`](https://docs.python.org/3/library/re.html#re.escape) (name search)
- [Python `datetime`](https://docs.python.org/3/library/datetime.html) (unique filenames)

**MongoDB / PyMongo**
- [Flask-PyMongo docs](https://flask-pymongo.readthedocs.io/)
- [PyMongo tutorial](https://pymongo.readthedocs.io/en/stable/tutorial.html) (`find`, `insert_one`)
- [`$inc`](https://www.mongodb.com/docs/manual/reference/operator/update/inc/) (hearts)
- [`$push`](https://www.mongodb.com/docs/manual/reference/operator/update/push/) (comments)
- [`$gte`](https://www.mongodb.com/docs/manual/reference/operator/query/gte/) (min hearts)
- [`$and`](https://www.mongodb.com/docs/manual/reference/operator/query/and/) (combined search)
- [`$regex`](https://www.mongodb.com/docs/manual/reference/operator/query/regex/) (name search)

**three.js** 
- [Raycaster](https://threejs.org/docs/#api/en/core/Raycaster) (aiming at walls and paintings)
- [PointerLockControls](https://threejs.org/docs/#examples/en/controls/PointerLockControls)
- [PlaneGeometry](https://threejs.org/docs/#api/en/geometries/PlaneGeometry) (walls, floor, frames)
- [CanvasTexture](https://threejs.org/docs/#api/en/textures/CanvasTexture) (welcome sign)
- [TextureLoader](https://threejs.org/docs/#api/en/loaders/TextureLoader)
- [Object3D](https://threejs.org/docs/#api/en/core/Object3D) (`add`, `rotation`)
- [Object3D.userData](https://threejs.org/docs/#api/en/core/Object3D.userData) (cat info stored on each painting)

**JavaScript / browser (MDN)**
- [FormData](https://developer.mozilla.org/en-US/docs/Web/API/FormData)
- [URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams)
- [Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [Array.map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map)
- [Array.filter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)
- [Array.includes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes)
- [Spread syntax `...`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax)
- [Conditional operator `? :`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator)
- [Event.target](https://developer.mozilla.org/en-US/docs/Web/API/Event/target) (typing doesn't move you)
- [JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
- [`setInterval`](https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval) (auto-refresh)
- [Canvas `fillText`](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/fillText)
- [`document.createElement`](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement)
- [MongoDB Atlas docs](https://www.mongodb.com/docs/atlas/) (network access, connection strings)
- [python-dotenv](https://pypi.org/project/python-dotenv/) (`.env` file)

# CAT MUSEUM: Screenshots

![instructions](/documentation/mini_project_two/instructions.png)
- *instructions*

![welcome](/documentation/mini_project_two/welcome.png)
- *welcome*

![brigitte_search](/documentation/mini_project_two/brigitte_search.png)
- *Search feature + Brigitte*

![mousse](/documentation/mini_project_two/mousse.png)
- *Mousse*

![umpi](/documentation/mini_project_two/umpi.png)
- *Umpi*

#  CAT MUSEUM: Analysis

### 1. New Environment

- **Walls:** instead of grass and a blue sky, the user now exists inside a room with 4 walls. The walls are built using the `makeWall` function.
- **Welcome sign:** the sign is text drawn on a 2D canvas, which is then used as an image.
  1. A canvas is created: `const signCanvas = document.createElement("canvas"); signCanvas.width = 1024; signCanvas.height = 128;`
  2. The variable `pen` is used as the drawing tool for this canvas, setting the color, font, alignment and text:
     ```js
     const pen = signCanvas.getContext("2d");
     pen.fillStyle = "#2d5b30";
     pen.font = "bold 64px sans-serif";
     pen.textAlign = "center";
     pen.fillText("Welcome to the Cat Museum", 512, 85);
     ```
  3. The canvas is then turned into a 3D object by:
     - creating a new mesh (a plane);
     - assigning the canvas image as the texture of the plane;
     - using `transparent: true` so only the green letters show;
     - adding it to the scene: `sign.position.set(0, 80, -199); scene.add(sign);`

### 2. Movement

- The clamping and the camera position were changed as a result of the new environment.

### 3. Frames for Cats

- For each cat, using `three.js`, two meshes are created for the frame and one for the cat image:
    ```js
    const frame = new THREE.Mesh(new THREE.BoxGeometry(24, 24, 2), new THREE.MeshBasicMaterial({ color: "#8a6a2f" })); // golden brown frame
        const border = new THREE.Mesh(new THREE.PlaneGeometry(22, 22), new THREE.MeshBasicMaterial({ color: "white" })); // white frame
        const picture = new THREE.Mesh(new THREE.PlaneGeometry(19, 19), new THREE.MeshBasicMaterial({ map: texture })); // the picture
    ```

### 4. Raycasting

- I use `hits` as the variable for the intersected objects (walls and cat meshes, both stored in arrays and unpacked with the spread operator `...`).
- `hits[0]` is the first thing the ray intersects.
- `hoveredCat = first && catMeshes.includes(first.object) && first.object.visible ? first.object : null;`
  - Is it hitting anything? Is it a cat mesh? Is it visible? If not, it's `null` (no cat under the cursor).
- `lastPoint = first && walls.includes(first.object) ? first.point : null;`
  - If the closest hit is a wall, it remembers the exact spot (coordinates); if not, it's `null`.
- `lastSurface = lastPoint ? first.object : null;`
  - Is the last point I touched a wall? If yes, it remembers which wall.

### 5. Click Events

- The image upload form is no longer on a cube: you can now select the wall to hang the image on directly.
- With `if (controls.isLocked)`, we know the user was walking around when the click happened.

#### 5.1 Clicking on a cat

1. If the click happened on a `hoveredCat` (set earlier with raycasting), the `openCatPanel()` function is called and receives the hovered cat as a parameter.
2. `openCatPanel()` unlocks the controls so you can use your cursor. Inside the function, `hoveredCat` is renamed `mesh`, and `currentCat` becomes the variable pointing to it (`currentCat = mesh`).
3. `const c = mesh.userData` is the cat's MongoDB data, stored as an object.
4. The panel's text content uses the MongoDB data to write in the cat's name, age and owner.
5. It does the same with the current heart count: `document.getElementById('heartCount').textContent = c.hearts;`
6. It does the same with the comments: a new paragraph is created with the user's name and comment, then appended to the comments section:
    ``` js
    const list = document.getElementById('commentList');
    list.innerHTML = ""; // empty old comments
    c.comments.forEach(cm => { // one line per comment
        let para = document.createElement("p");
        para.textContent = cm.user + ": " + cm.text;
        list.appendChild(para);
    });
    ```
7. It also shows the cat panel by changing its class, which gives it different CSS settings.
8. Another event listener does the opposite when `closeBtn` is clicked. It also uses `controls.lock()` to bring back walking mode.

#### 5.2 Clicking on a wall

1. If the click happened on a wall (`lastPoint`), the `makeFormAppear()` function is called.
2. CSS and HTML are used to make the form appear: `document.getElementById('insertImageForm').classList.add('showing');`
3. The controls are unlocked.
4. The function sets `pendingPoint` (previously `null`) to a specific location on the wall using `lastPoint.clone()`.
5. `lastSurface` remembers which wall was clicked and makes sure the same y rotation is applied to the painting.
6. The z and x values are set using `Math.cos` (an object that contains static properties and methods for mathematical constants and functions) and `THREE.MathUtils.clamp` (a math utility function from `three.js`; clamp takes three parameters: a minimum value, a preferred value and a maximum allowed value).
7. Another click event and function handle closing the form:
   ```js
   const overlayForm = document.getElementById('insertImageForm');
   overlayForm.classList.remove('showing');
   ```

#### 5.3 Clicking anywhere else

- If you click anywhere else, the form or the cat panel disappears and the controls lock again so the user goes back to walking.

### 6. MongoDB

#### 6.1 Connection

- The initial connection: `uri = os.getenv("MONGODB_URI") + "/database_name?..."`. The URI tells Python where MongoDB lives and how to log in.
- `mongo = PyMongo(app)` opens that connection.
- `cats` is the handle to the collection: `cats = mongo.db.cats`

#### 6.2 Sending data: `@app.route("/catForm", methods=['POST'])`

1. The `catForm` function starts by saving the image file to my computer (no interaction with MongoDB yet):
   ```python
   uploadedfile = request.files['the_file']
   filename = f"{int(datetime.now().timestamp())}_{uploadedfile.filename}"
   uploadedfile.save(os.path.join(app.config['UPLOAD_FOLDER'], filename))
   ```
2. I build a Python dictionary with the parameters I wanted and sent it to MongoDB:
   ```python
   dataToMongo = {'cat_name': ..., 'age': int(...), 'hearts': 0, 'comments': []}
   cats.insert_one(dataToMongo)
   ```
3. `hearts` and `comments` have initial defaults because all cats start uncommented and unloved :(
4. Once stored, the document is similar to a JSON object.

#### 6.3 Searching: `@app.route('/pastUploads')`

This route is used to search through the cats.

1. I get the filter values from the request:
   ```python
   age = request.args.get('age', '')
   minHearts = request.args.get('min_hearts', '')
   name = request.args.get('name', '')
   ```
2. I build the MongoDB conditions: `conditions.append({'cat_name': {'regex':re.escape(name),'options': 'i'}})`. This uses a pattern ("not just equals"), escapes any special characters and is case-insensitive.
3. I combine the conditions into a query and execute it:
   ```python
   results = cats.find(query, {'_id': 0}).sort('hearts', -1).limit(30)
   return {"test-response": list(results)}
   ```
4. MongoDB then gives me back all the documents that match the filter:
   - it leaves out the `_id`, which isn't needed (and is ugly);
   - the cats are sorted by hearts in descending order;
   - no more than 30 are returned;
   - `list(results)` is a list of Python dicts, which Flask converts to JSON for the return.

#### 6.4 Updating: `@app.route('/heart')` and `@app.route('/comment')`

- These routes update the fields with:
  - `$inc` (increment) for the hearts;
  - `$push` to add a new comment to the comments.

### 7. Changes Over Time

- The technical description listed the need for changes over time. This is my answer to that: `setInterval(displayPastCats, 15000);`
- It checks for updates every 15 seconds.
- Right now the project isn't live, so you wouldn't notice any changes since only one user can make them. Once it's online, this will be very helpful for seeing changes in real time (a cat is added, a new comment appears, etc.).

## License

> This project is licensed under a Creative Commons Attribution ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en)) license with the exception of libraries and other components with their own licenses.