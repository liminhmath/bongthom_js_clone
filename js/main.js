import { createDataTable } from "./data_table.js";
import  { createSpecialSchedule} from "./special_schedule.js"
import { createOrganizationType } from "./organization_type.js";
import { createOtherAnnouncements } from "./other_announcements.js";
import { createOtherServices } from "./other_services.js";
import { createRSSFile } from "./rss_file.js";
import { createClickhere } from "./click_here.js";
import { createNote } from "./note.js";
import { createJob } from "./job.js";
import { createClassifieds } from "./classifieds.js";

// data Table
fetch("../data/data_table.json")
  .then(response => response.json())
  .then(data => {
    document.getElementById("data_table").innerHTML = createDataTable(data);
  });

// Special Schedule
fetch("../data/special_schedule.json")
  .then(response => response.json())
  .then(data => {
    document.getElementById("special_schedule").innerHTML = createSpecialSchedule(data);
  });

// Organization Type
fetch("../data/organization_type.json")
  .then(response => response.json())
  .then(data => {
    document.getElementById("organization_type").innerHTML = createSpecialSchedule(data);
  });

// Other Announcements
fetch("../data/organization_type.json")
  .then(response => response.json())
  .then(data => {
    document.getElementById("other_announcements").innerHTML = createOtherAnnouncements(data);
  });

// Other Services
fetch("../data/other_services.json")
  .then(response => response.json())
  .then(data => {
    document.getElementById("other_services").innerHTML = createOtherServices(data);
  });

// RSS File
fetch("../data/rss_file.json")
  .then(response => response.json())
  .then(data => {
    document.getElementById("rss_files").innerHTML = createRSSFile(data);
  });

// Click here
fetch("../data/click_here.json")
  .then(response => response.json())
  .then(data => {
    document.getElementById("click_here").innerHTML = createClickhere(data);
  });

// Note
fetch("../data/note.json")
  .then(response => response.json())
  .then(data => {
    const noteTableBody = document.getElementById("note");
noteTableBody.innerHTML = createNote(data);
  });

// Center
fetch("../data/jobs.json")
  .then(response => response.json())
  .then(data => {
    const list = document.getElementById("job-list").innerHTML = createJob(data);
  });

// Right bar
fetch("../data/classifieds.json")
  .then(response => response.json())
  .then(data => {
    const classifiedList = document.getElementById("classified-list");
    if (classifiedList) {
    classifiedList.innerHTML = createClassifieds(data);
}
  });
