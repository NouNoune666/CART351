# Catclaim
by Philippe Beauchemin and Nou Noune (Amélie Barrette), 2026

An interactive web experience that combines Three.js with an implementation of POST requests to retrieve and display cat images from users. On the experience's homepage, "Place a cat on the façade and admire the other cats" instructs the user to playfully add to the database.

---

![Homepage](documentation/homepage.png)
![Screengrab](documentation/screengrab.png)

## Description

At the core of this project is Nou Noune and Philippe Beauchemin's love for cats. The project draws and expands upon Hito Steyerl's 2016 essay "A Sea of Data: Apophenia and Pattern (Mis-)Recognition" and from the same year, Mimi Onuoha's essay "The Point of Collection". Hito Steyerl writes that data is political: "...separating signal and noise has a fundamental political dimension". The act of data collection (or extraction) is one committed in surveillance capitalism by corporations and the State alike in an attempt to gain an "objective" understanding of human behaviour. This process requires the filtering of data, and the classification and hierarchization of human information. By making cat pictures the data we extract, we offer a humouristic detournement to the data extraction process, making the political choice to treat something as mundane as a cat picture as meaningful data. The extraction process is made visible and requires the consent of the user. The information extracted is then also made visible, unlike the opaque databases of corporations who profit from selling our personal information. The database becomes a place: a gathering place, an exhibition, a celebration of multiplicity and a playful virtual duplicate of the human world it extracts its content from. We believe in play's affordance for defying and refusing to participate in the system: this piece exists outside of surveillance capitalism, decentering its existence while responding to it.

To build this world, we resorted to Three.js. Using our notes and projects from CART 263, the Creative Computation II course we took at Concordia University in which this library was taught, we developed first a prototype for how this would look. First, there had to be a basic world - a sky, land. Maybe this could be a street: we could fully decenter humans and instead have a cat world. We built boxes, maybe houses, but really a "physical" representation of the data. We needed a button, and a form, for users to upload their cat pictures. There would be some text, guiding the user in their navigation.

> In an earlier prototype, the "upload" block was initially blue and turned red once the raycast center of the screen intersected with it. Once red, the user could click on it to make the upload form appear.
> ![Blue Block](documentation/mini-project-cats.png)

> To make the experience more intuitive, we added text. To do this, we added text to the form-triggering block through adding an image, as suggested as an option on the [Three manual](https://threejs.org/manual/#creating-text).
> ![Block Texture Description](static/assets/block_description.png)

We used "Comic Relief", a font similar to Comic Sans, found on Google Fonts, which immediately gave our piece this feeling of unseriousness, and play. As we started adding pictures and populating our world, we expanded the definition of cat pictures, including catboys, anime characters, cat filters, etc. In the database, these stood out as "dirty data", as Hito Steyerl names data that exists outside the norm. *We welcome the dirty data in our silly cat world.*

## Attributions

- Made with the Three.js library, MIT License https://threejs.org/
- Pointer Lock Controls from 'three/addons/controls/PointerLockControls.js'
- Sky object from 'three/addons/objects/Sky.js'

> Built with some adapted code from *Escapism*, project realized in the Winter 2026 semester by Philippe Beauchemin and Ben Macknofsky, available [here](https://github.com/philippe-bn/cart263/tree/main/projects/project-2).

## License

> This project is licensed under a Creative Commons Attribution ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en)) license with the exception of libraries and other components with their own licenses.