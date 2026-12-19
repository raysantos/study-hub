// Study Hub data. Add a new test or study guide at the TOP of `items`.
// Pages live in pages/<id>/. Each item needs a thumbnail. README.md explains every field.
window.HUB = {
  "subjects": {
    "math": {"icon": "calculate", "name": "Mathematics", "tint": "#dce8ff", "ink": "#0b57d0"},
    "science": {"icon": "science", "name": "Science", "tint": "#d3f1dc", "ink": "#137333"},
    "social": {"icon": "public", "name": "Social Studies", "tint": "#ffe3c9", "ink": "#b5530b"},
    "ela": {"icon": "menu_book", "name": "English Language Arts", "tint": "#ebe0ff", "ink": "#6a3fd2"},
    "spanish": {"icon": "translate", "name": "Spanish", "tint": "#cff0ec", "ink": "#00796b"}
  },
  "items": [
    {"id": "math-facts", "title": "Math Fact Practice", "subject": "math", "kind": "Practice", "tag": "× and ÷ facts", "date": "2026-12-18", "url": "pages/math-facts/", "scoreKey": "mf-tries", "score": {"tries": 0}},
    {"id": "long-division", "title": "Long Division Practice Test", "subject": "math", "kind": "Test", "tag": "Topic 5", "date": "2026-12-14", "testDate": "2026-12-18", "url": "pages/long-division/", "score": {"tries": 0}, "thumb": "thumbs/long-division.webp?v=2", "scoreKey": "t5-attempts"},
    {"hidden": true, "id": "map-skills", "title": "Map Skills Test", "subject": "social", "kind": "Test", "tag": "Lesson 1", "date": "2026-12-14", "url": "pages/map-skills/", "score": {"best": 27, "last": 27, "total": 27, "tries": 4, "lastDate": "2026-12-14"}, "thumb": "pages/map-skills/thumb.jpg", "scoreKey": "ss1-attempts"},
    {"hidden": true, "id": "earth-water-roots", "title": "Back to Earth Vocab Test", "subject": "ela", "kind": "Test", "tag": "geo · hydr · aqua", "date": "2026-12-10", "url": "pages/earth-water-roots/", "score": {"tries": 0}, "scoreKey": "v5-attempts"},
    {"hidden": true, "id": "bones-test", "title": "Bones & Muscles Practice Test", "subject": "science", "kind": "Test", "date": "2026-12-10", "url": "pages/bones-test/", "score": {"best": 12, "last": 12, "total": 18, "tries": 1, "lastDate": "2026-12-09"}, "scoreKey": "bm-attempts"},
    {"hidden": true, "id": "arbol", "title": "Árbol Family Tree Practice", "subject": "spanish", "kind": "Practice", "date": "2026-12-03", "url": "https://claude.ai/artifact/TuGdyCaA9aWYn8n2bKUXRQ"},
    {"hidden": true, "id": "multiply-2-digit", "title": "Multiplying 2-Digit Numbers Practice Test", "subject": "math", "kind": "Test", "tag": "Topic 4", "date": "2026-11-23", "url": "pages/multiply-2-digit/", "scoreKey": "t4-attempts", "score": {"tries": 0}},
    {"hidden": true, "id": "space-test", "title": "Space Roots Vocab Test", "subject": "ela", "kind": "Test", "tag": "astr · sol · luna", "date": "2026-11-17", "url": "pages/space-test/", "scoreKey": "space-attempts", "score": {"tries": 0}},
    {"hidden": true, "id": "lenape-test", "title": "Lenape Practice Test", "subject": "social", "kind": "Test", "tag": "Chapter 3", "date": "2026-10-18", "url": "pages/lenape-test/", "scoreKey": "lenape-attempts", "score": {"tries": 0}},
    {"hidden": true, "id": "capital-quest", "title": "Capital Letters Quiz", "subject": "ela", "kind": "Test", "tag": "Lesson 43", "date": "2026-10-17", "url": "pages/capital-quest/", "scoreKey": "cap43-attempts", "score": {"tries": 0}},
    {"hidden": true, "id": "adding-test", "title": "Adding Greater Numbers Practice Test", "subject": "math", "kind": "Test", "tag": "Topic 2", "date": "2026-10-15", "url": "pages/adding-test/", "scoreKey": "add-attempts", "score": {"tries": 0}},
    {"hidden": true, "id": "write-roots-test", "title": "Write & Draw Roots Vocab Test", "subject": "ela", "kind": "Test", "tag": "graph · scrib", "date": "2026-10-14", "url": "pages/write-roots-test/", "scoreKey": "writeroots-attempts", "score": {"tries": 0}},
    {"hidden": true, "id": "races-test", "title": "RACES Practice Test", "subject": "ela", "kind": "Test", "tag": "Written answers", "date": "2026-09-26", "url": "pages/races-test/", "scoreKey": "races-attempts", "score": {"tries": 0}}
  ]
};
