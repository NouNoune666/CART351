# Feedback from classmates


- ## ARAN
    ### Concept & Implementation
    A navigable 3D world in which the user can walk up to a wall and upload pictures. Each picture appears on the sides of a cube, and the cubes are arranged in a row of five on the wall. The project also attempted to implement a filter so that only cat photos would be accepted. Turning uploads into physical objects. Putting images on cubes in a walkable space makes a gallery of user content feel spatial and tangible. A playful constraint. Limiting uploads to cat photos adds humour and a clear theme, and it raises an interesting question about who decides what belongs in a shared space. The idea is fun, but image classification is not perfectly reliable, so some non-cats could slip through or real cats could be rejected. Making it clear to the user what happens when a photo is rejected would help. Some suggestions: Allow the cubes to be rotated, rearranged, or clicked for a close-up of each image. Add multiple walls or rooms, each with a different allowed subject. Show playful feedback when a non-cat image is rejected, so the filter becomes part of the experience.

 

- ## BEN MACKNOFSKY

    ### CATCLAIM

    #### By: Philippe Beauchemin & Nou Noune (Amélie Barrette)

    ### What it is

    A 3D world where you walk around and put your cat on a wall. You start on a light blue intro screen, then you're in a first-person world with WASD, mouse to look, and space to jump. There's a green field, a blue sky, and a big white block that says "CLICK HERE TO UPLOAD UR CAT." You aim at it, click, upload a picture of your cat, and it gets stuck onto the block. Everyone else's cats show up as big cubes lined up across the field.

    It's built with Flask and Three.js. The upload gets sent to the server with a fetch POST and saved in an uploads folder, and a fetch GET grabs all the past uploads so Three.js can put each one on a cube.

    ### What was super

    I really liked the aesthetic. The flat green ground, the plain blue sky and the simple blocks reminded me of classic Roblox, like 2012 when I started playing. It's simple, but it felt nostalgic to me, and walking around in it was fun.

    The cats were silly, and I loved that gifs worked on there. Some of the "cats" were a nice touch for variety #catboys!, which made it funnier.

    It connects to the readings too. With Onuoha, it asks for cats, but people uploaded whatever they wanted and nothing checks, so the people decided what got collected, not the form. And with Steyerl, the whole field reads as "cats" even when some of them aren't, which is a small version of seeing patterns that aren't really there.

    On a personal note, a miniscule part, very minor piece of the code in here came from Escapism, the project Phil and I made together last winter. Seeing it turn into something new and help him out made me feel giddy heheheh.

    ### What was not so super

    It was good! If anything, it would just be nice to see more cats, since right now only the first 16 show up in the field. And it'd be cool if the cats stayed where you stuck them on the block after a reload, so they don't go back into the rows.

    ### Suggestion

    I think it might be fun if where everyone placed their cat got saved in a JSON file, so the façade slowly fills up with everyone's cats over time. That could make the "claim" part of CATCLAIM feel even stronger. Maybe a little name tag under each cat too, if that fits what they're going for.

 
- ## JACK

    I love cats! I think theres a lot of potential with storing uploaded data in physical space using ThreeJS. Theres so much that could be done with it, like creating community sites that are like museums for 3d objects and art.
    
    I forgot this site was about cats as I was voicing my opinions on this project, and I realized that you could do a lot with the "is this a cat" aspect of the upload system. You could penalize users or have different reactions within the space depending on whether or not the image is of a cat or not. There's a lot of statements to be made there about the communities we create around common topics and what happens to standouts and outliers in communities as well.

 

- ## NAT

    ### Cat Museum

    ### Concept & Implementation

    A Three.js application where users upload a photo of their cat, which then appears as a texture on a cube in a simple 3D environment, a kind of virtual museum of everyone's cats.

    ### What worked

    It's charming and immediately understandable. Everyone gets "put your cat in the museum" right away. There's no learning curve, and that makes people want to participate.
    The lo-fi 3D aesthetic suits it. Simple cubes in an empty space have a deadpan humour. Cats treated as solemn museum artifacts is funny.
    It's collective. The piece improves as more people add to it, which makes it social and not just something you look at.

    ### What could be stronger

    Each cat has little identity. Right now a cat is a face on a cube. Without names, stories or context, the cubes start to feel the same once there are many of them, and the "museum" framing isn't fully used. Real museums have placards, wings and curation.
    There's not much reason to stay or come back. After you add your cat and look around, the experience ends. Give us a reason to keep visiting!

    ### Suggestion

    Add placards. Let users submit a name, age and a short fact about their cat. Show it when you click or approach a cube, like a museum label. This gives each cat personality and leans into the museum concept.

    If that fits your direction, I would also think about adding some gamified elements to the experience. Can you steal a cat? Can you make points from adding more types of cats?

    Any of these could turn it into a real community project that people return to.

 

- ## SIMON

    ### CATCLAIM:

    Essentially a 3D walking sim & photo library / gallery. Saves uploaded images and stores them as cubes. Very well made. It works just as intended. It reminds me of a Roblox game, which is a compliment, it looks like a real game. I would personally love to see this as a multiplayer app where everyone has their own section or museum where they can display all their silly cat photos, and other players can come in and view the collection, maybe add likes or comments, or stick with the cat theme and give them treats.

 

- ## BEN MEHRI

    ### Catclaim

    The project, Catclaim, is quite pleasant in a silly way. I enjoy its unserious nature and the community it develops around cats. I found it to be quite reminiscent of old Minecraft servers I would frequent as a kid.

    An interesting implementation to this project would be the images of submitted cats getting turned into a moving model with the provided image pasted on the models. It would be funny to have cats roam around, with silly cat images as their representation.

 

- ## NERLY

    ### BRIEF DESCRIPTION
    Their project consisted of a digital gallery/museum of cat pictures that would be displayed on 3d cubes all around the scene. Each added image would add a cube with the imported image on it.

    ### SUGGESTIONS

    I thought this project was really nice. It had quite surpassed my expectations as I did not expect it to be done on three.js. The 3d scenery made it really nice, as the player could walk around the scene and take a closer look. It would be great to allow users to add some basic information, like the cat's name, the user's name, etc. Sometimes cat pictures can get even cuter when some context is given. Another way to play with data collection is for each image to be paired with time, date and location information of when the picture was posted; some way to connect with strangers through cat pictures.
