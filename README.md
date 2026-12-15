# Side by Side

Self-paced music lessons from Side by Side Arts. 

## Files

- index.html: the page shell
- style.css: the design
- app.js: the site logic 
- courses.json: all course content. 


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

## Lesson types

Every lesson has an id, a type and a title. The types are:

- text: reading. Add "body".
- video: add "url" (YouTube, Vimeo or an .mp4) and optional "body" notes.
- quiz: add "qs" (see above). Learners need 70% to pass.
- craft: a hands-on activity. Add "body" with headings like ## What you need and ## Steps. The learner taps "I did it!" to mark it complete.
- write: a written answer. "body" is the question. Extra fields:
  - "minWords": the fewest words allowed (default 10)
  - "keywords": a list of words or phrases. Matching ignores capital letters and finds partial words, so "improvis" matches improvise and improvising.
  - "need": how many different keywords the answer must contain to pass (default 1)
  - "hint": a friendly message shown if the answer is long enough but is missing ideas
  - "email": set to false to turn off emailing for this one lesson

A written answer passes when it has enough words and enough keywords. A passing answer marks the lesson complete. The answer itself is never stored in the learner’s browser.


One-time setup:

1. Put the site online.
2. Open the site and submit one test answer on any write lesson.
3. FormSubmit emails arts.sidebyside@gmail.com a message asking you to activate the form. Click the activation link (check spam). Until you do, answers are held and not delivered.
4. Submit another test answer. It should arrive in the inbox.

Optional: after activation, FormSubmit gives you a random string to use instead of the email address. Put it in "formKey" and set "email" to "" so the address is not visible in the page source. If you do that, the "email it yourself" backup button is turned off.

To turn emailing off completely, set both "email" and "formKey" to "". Write lessons still check keywords and mark complete, and the answer is not stored anywhere.

If sending fails (for example, the learner is offline), the lesson still completes and the learner sees a button that opens an email in their own mail app with the answer filled in.

FormSubmit’s free service has no guaranteed delivery, so check your spam folder and test it before sharing the site widely.

## Replying to students

Learners can type an optional email address under their name. It is sent along with the answer, and because FormSubmit treats a field called email as the reply address, you can reply straight from your inbox. The name and email stay filled in for the learner’s other write lessons until they close or reload the page. They are not saved on the device.

## Privacy

Written answers can come from young learners. The page reminds learners not to share last names, addresses or phone numbers. Before using email, make sure it fits your program’s rules for student data and parent permission, and consider mentioning in your program materials that answers are emailed through a third-party service.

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

## Notes

- Learner progress is stored in each person's own browser, so it does not follow them between devices.
- Fonts load from Google Fonts. The rest has no outside dependencies.
