function openRelated(cell) {

    // Find the issue number in the current row
    const issue = cell.parentElement.querySelector(".issue").textContent.trim();

    switch (issue) {

        case "#1":
            window.open("ClanDestine-v1-01.html", "_blank");
            break;

        case "#2":
            window.open("ClanDestine-v1-02.html", "_blank");
            break;

        case "#3":
            window.open("ClanDestine-v1-03.html", "_blank");
            break;

        case "#4":
            window.open("ClanDestine-v1-04.html", "_blank");
            break;

        case "#5":
            window.open("ClanDestine-v1-05.html", "_blank");
            break;

        case "#6":
            window.open("ClanDestine-v1-06.html", "_blank");
            break;

        case "#7":
            window.open("ClanDestine-v1-07.html", "_blank");
            break;

        case "#08":
            window.open("ClanDestine-v1-08.html", "_blank");
            break;

        case "#09":
            window.open("ClanDestine-v1-09.html", "_blank");
            break;

        case "#10":
            window.open("ClanDestine-v1-10.html", "_blank");
            break;

        case "#11":
            window.open("ClanDestine-v1-11.html", "_blank");
            break;

        case "#12":
            window.open("ClanDestine-v1-12.html", "_blank");
            break;

        case "X-Men ClanDestine #1":
            window.open("XM-CD1.html", "_blank");
            break;

        case "X-Men ClanDestine#2":
            window.open("XM-CD2.html", "_blank");
            break;

        case "v2 #1":
            window.open("ClanDestine-v2-1.html", "_blank");
            break;

        case "v2 #2":
            window.open("ClanDestine-v2-2.html", "_blank");
            break;

        case "v2 #3":
            window.open("ClanDestine-v2-3.html", "_blank");
            break;

        case "v2 #4":
            window.open("ClanDestine-v2-4.html", "_blank");
            break;

        case "v2 #5":
            window.open("ClanDestine-v2-5.html", "_blank");
            break;

        case "Fantastic Four Annual #33":
            window.open("FF-Annual33.html", "_blank");
            break;

        case "Daredevil Annual #1":
            window.open("DD-Annual1.html", "_blank");
            break;

        case "Wolverine Annual #1":
            window.open("Wolverine-Annual1.html", "_blank");
            break;

        default:
            alert("No page has been defined for " + issue + " yet.");
    }
}