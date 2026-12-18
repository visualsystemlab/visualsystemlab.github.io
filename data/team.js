/* Team members shown on the Team page, in this order.
   To add a member, copy one block and edit it.
   - name:  full name. It is also shown in bold in publication author lists, so spell it as it appears on papers.
   - photo: square photo in img/ (optional). Without one, the member's initials are shown instead.
   - url:   personal website (optional). A small globe icon after the name links to it.
   - roles: one or more lines under the name, for example "Ph.D. Student".
   - affil: grey line under the roles (optional).
   - bio:   one or two sentences (optional). */
const TEAM = [
  {
    "name": "Dongyeon Kim",
    "photo": "img/dongyeon-kim.jpg",
    "url": "https://dongyeon93.github.io/",
    "roles": ["PI · Group Leader", "Assistant Professor"],
    "affil": "Department of EECS, DGIST"
  }
];

/* Names shown in bold in author lists: everyone in TEAM. */
const LAB_MEMBERS = TEAM.map(m => m.name);
