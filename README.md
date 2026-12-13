# Side by Side

Self-paced music lessons from Side by Side Arts. A plain static site: no build step, no framework.

## Files

- index.html: the page shell
- style.css: the design
- app.js: the site logic (you should rarely need to touch this)
- courses.json: all course content. This is the only file you edit to add or change lessons.

## Put it online with GitHub Pages

1. Create a new repository and upload these files to the top level.
2. In the repo, go to Settings, then Pages.
3. Under "Build and deployment", choose "Deploy from a branch", pick the main branch and the / (root) folder, then save.
4. After a minute the site is live at https://YOUR-USERNAME.github.io/REPO-NAME/

Opening index.html by double-clicking will not load the courses, because browsers block file loading from disk. To test locally, run `python3 -m http.server` in this folder and visit http://localhost:8000

## Add a course

1. Open courses.json in GitHub and click the pencil icon to edit.
2. Add a new course object to the "courses" list (copy the sample below), then commit.
3. GitHub Pages redeploys in a minute or so. Refresh the site.

Each course has:

- id: a short unique word, lowercase, no spaces or dashes (for example "rhythm1")
- title and desc: shown on the course card
- order: a number. Courses are shown lowest first.
- lessons: an ordered list of steps

Each lesson has an id (unique within the course, no dashes), a type ("text", "video" or "quiz"), and a title.

Text lesson: add "body". Formatting: a blank line starts a new paragraph, "## " makes a heading, "- " makes a bullet, and **double asterisks** make bold. Use \n for line breaks inside the JSON string.

Video lesson: add "url" with a YouTube link, a Vimeo link, or an .mp4 link. You can also commit an mp4 into the repo and use its relative path, such as "videos/clap-along.mp4" (GitHub limits single files to 100 MB). "body" is optional notes shown under the video.

Quiz lesson: add "qs", a list of questions. Each has "q" (the question), "o" (the answer choices) and "a" (the position of the correct choice, counting from 0). Learners need 70% to pass.

## Sample course

```json
{
  "id": "rhythm1",
  "title": "Rhythm Basics",
  "desc": "Clap it, count it, play it.",
  "order": 2,
  "lessons": [
    { "id": "v1", "type": "video", "title": "Clap along", "url": "https://www.youtube.com/watch?v=XXXXXXXXXXX", "body": "Try it with a friend." },
    { "id": "t1", "type": "text", "title": "Counting beats", "body": "## Count out loud\n\nSay 1, 2, 3, 4 and clap on every number.\n\n- Slow\n- Medium\n- Fast" },
    { "id": "q1", "type": "quiz", "title": "Rhythm check", "qs": [
      { "q": "How many beats are in a bar of 4/4?", "o": ["2", "3", "4"], "a": 2 }
    ] }
  ]
}
```

Watch the commas: every item in a list needs one between it, and the last item has none. If the site shows no courses after an edit, paste courses.json into a JSON checker such as jsonlint.com to find the typo.

## Notes

- Learner progress is stored in each person's own browser, so it does not follow them between devices.
- Fonts load from Google Fonts. The rest has no outside dependencies.
