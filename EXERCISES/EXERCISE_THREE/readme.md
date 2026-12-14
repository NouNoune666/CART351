# Exercise THREE

## View 3: Positive moods
![3](/static/images/3.png)
### How the query works
- `find({'$or': [...]})` returns an entry if at least one condition is true.
- The 5 conditions check whether `after_mood` is `happy`, `neutral`, `calm`, `serene` or `well`.
- There's no `.sort()`, so entries come back in the order they're stored in the database.
- The route also sends the `days` and `weather` helper arrays so the javascript can build its colour and opacity lists.

### How the code works
- Uses: **day**.
- Colour: one colour per day (`coloredDays`).
- Opacity: one opacity per day (`opacityDays`, 0.3 to 0.9).
- Layout: a grid of 40 columns, 20px per cell, filled left to right and then down.

### Intention
- Show only the "good outcome" moments as a calm, even grid.
- Colour and opacity both change with the day, so you can see how positive moments are spread across ur week.
- I started with the default view and switched it up a bit to make sure I understood the assignment.

---

## View 4: Sorted by event
![4](/static/images/4.png)
### How the query works
- `find()` with nothing inside returns every entry.
- `.sort("event_name", 1)` sorts them alphabetically (`1` = ascending, A to Z).
- All entries for the same event end up next to each other.
- The route sends `days` and `weather` too, for the colour and opacity lists.

### How the code works
- Uses: day and event_affect_strength.
- Colour and opacity: by day, same as view 3.
- Size: `event_affect_strength × 3`, so each dot is 3px to 27px.
- Shape: every dot is a circle (`borderRadius = 50%`), in a 40-column grid with 30px cells.

### Intention
- Show how strongly each event affected people, with size as the main parameter.
- Because the data is sorted by event, the same activity sits in one side of the grid. You can see whether a certain activity has mostly big or small dots.

---

## View 5: Monday vs Tuesday
![5](/static/images/5.png)
### How the query works
- `find({'$or': [{'day': 'Monday'}, {'day': 'Tuesday'}]})` keeps only entries from those two days.
- `.sort("event_affect_strength", 1)` orders them from weakest (1) to strongest (9).
- Only `results` is sent. The colours are written by hand in the javascript, so no helper array is needed.

### How the code works
- Uses: day, weather and event_affect_strength.
- Layout: two blocks of 15 columns, Monday on the left and Tuesday. Each  has its own counter.
- Colour: one colour per weather, written by hand (`weatherColors`).
- Shape: `borderRadius = strength × 5%`, so each block goes from squares at the top to circles at the bottom.

### Intention
- Compare these two days through the weather and their event affect.
- Strength is shown by shape instead of size: weak events are sharp squares and strong events are soft circles. 
- The sort makes the shapes change smoothly from top to bottom.
- The "lemon yellow" was purely a personal aesthetic choice and makes the other colors pop.
- The blue shades by weather add a second layer without breaking the comparison.
- My personal favorite <3

---

## View 6: Negative moods
![6](/static/images/6.png)

### How the query works
- `find({'$and': [...]})` returns an entry only if both conditions are true.
- `{'start_mood': {"$in": negative_moods}}` means the starting mood is in the `negative_moods` list.
- `{'after_mood': {"$in": negative_moods}}` means the mood afterwards is still negative :(
- `$in` means "equal to any value in this list".
- `.sort("weather", 1)` sorts by weather alphabetically,entries with the same weather end up next to each other.

### How the code works
- Uses: weather and after_mood.
- Layout: one row per weather. Each weather has its own counter.
- Colour: one colour per `after_mood` (`moodColors`).
- Wave: x moves 10px each time, and `Math.sin(n × 0.3) × 25` moves each dot up and down. Vive les mathématiques.

### Intention
- Show moments where people started and stayed in a negative mood. 
- Waves suggest mood going up and down.
- One wave per weather = a longer wave means more entries.
- Colours by mood (red for angry, blue for sad, etc.) shows which negative feelings dominate on each wave line.
- A dark background to contrast view 5's bright cheerful background.