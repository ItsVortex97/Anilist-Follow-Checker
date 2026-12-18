// that is improtant. don't touch it.

    const CLIENT_ID = "58663";
    const API_URL = "https://graphql.anilist.co";


    const PAGE_SIZE = 50;
    const PAGE_DELAY_MS = 2200;

    const authorizeButton = document.getElementById("authorizeButton");

// oh no. MrAnimeVeteran mode (light mode) is here. i hate it

const MrAnimeVeteranMode = document.getElementById("MrAnimeVeteranMode");

// checking if the friend (or someone else who loves light mode) has invaded before

const savedTheme = localStorage.getItem("anilist_theme");

if (savedTheme === "light") {
    document.documentElement.classList.add("light-mode");
    MrAnimeVeteranMode.checked = true;
}


// switching themes and remembering the choice ;D

MrAnimeVeteranMode.addEventListener("change", () => {

    const lightModeEnabled = MrAnimeVeteranMode.checked;

    document.documentElement.classList.toggle("light-mode", lightModeEnabled);

    localStorage.setItem(
        "anilist_theme",
        lightModeEnabled ? "light" : "dark"
    );

});
    const logoutButton = document.getElementById("logoutButton");

    const statusElement = document.getElementById("status");

    // the hamster is doing its best. please be patient.

function setStatus(message) {
    statusElement.textContent = message;
}

const loadingMessages = [

    "please hold. the hamster powering this website is tired.",
    "the hamster is running on one raisin and determination.",
    "asking the hamster to find more people...",
    "the hamster has requested a snack break.",
    "loading... the hamster is doing its tiny best.",
    "please do not disturb. hamster at work.",
    "the hamster is currently buffering.",
    "the hamster has no idea what's going on either.",
    "someone get this hamster a tiny coffee.",
    "the hamster is working overtime again.",
    "we lost the hamster for a second. it's fine.",
    "the hamster is spinning the wheel as fast as it can.",
    "loading more people. hamster noises intensify.",
    "the hamster would like to file a complaint.",
    "almost there. probably. ask the hamster."

];

function setLoadingStatus(message) {
    const hamsterMessage = loadingMessages[
        Math.floor(Math.random() * loadingMessages.length)
    ];

    setStatus(`${message} ${hamsterMessage}`);
}

    const resultsSection = document.getElementById("results");

    const summaryElement = document.getElementById("summary");
    const userListElement = document.getElementById("userList");

    const emptyMessageElement = document.getElementById("emptyMessage");

    const allFollowersSummaryElement = document.getElementById("allFollowersSummary");
    const allFollowersListElement = document.getElementById("allFollowersList");
    const allFollowersEmptyMessageElement = document.getElementById("allFollowersEmptyMessage");

    const allFollowingSummaryElement = document.getElementById("allFollowingSummary");
    const allFollowingListElement = document.getElementById("allFollowingList");
    const allFollowingEmptyMessageElement = document.getElementById("allFollowingEmptyMessage");


// second list stuff

    const followingSummaryElement = document.getElementById("followingSummary");
    const followingListElement = document.getElementById("followingList");

    const followingEmptyMessageElement = document.getElementById("followingEmptyMessage");

// the search box

const userSearchInput = document.getElementById("userSearch");
const clearSearchButton = document.getElementById("clearSearchButton");
const searchHintElement = document.getElementById("searchHint");
const allFollowersSearchEmptyElement = document.getElementById("allFollowersSearchEmpty");
const allFollowingSearchEmptyElement = document.getElementById("allFollowingSearchEmpty");
const notFollowingBackSearchEmptyElement = document.getElementById("notFollowingBackSearchEmpty");
const notFollowingYouSearchEmptyElement = document.getElementById("notFollowingYouSearchEmpty");

// the lists remember things now, look at them being responsible (good boys)

const SORT_PREFERENCES_KEY = "anilist_sort_preferences";
const SCROLL_POSITIONS_KEY = "anilist_scroll_positions";
const COLLAPSED_COLUMNS_KEY = "anilist_collapsed_columns";

function readSavedSettings(key) {
    try {
        return JSON.parse(localStorage.getItem(key) || "{}");
    } catch {
        return {};
    }
}

let savedSortPreferences = readSavedSettings(SORT_PREFERENCES_KEY);
let savedScrollPositions = readSavedSettings(SCROLL_POSITIONS_KEY);
let savedCollapsedColumns = readSavedSettings(COLLAPSED_COLUMNS_KEY);
const listScrollAreas = Array.from(document.querySelectorAll(".listScroll"));

// saving every column separately

listScrollAreas.forEach(scrollArea => {
    const targetList = scrollArea.querySelector("ul");
    if (!targetList) return;

    scrollArea.addEventListener("scroll", () => {
        savedScrollPositions[targetList.id] = scrollArea.scrollTop;
        localStorage.setItem(SCROLL_POSITIONS_KEY, JSON.stringify(savedScrollPositions));
    }, { passive: true });
});

function restoreColumnScrollPositions() {
    listScrollAreas.forEach(scrollArea => {
        const targetList = scrollArea.querySelector("ul");
        if (!targetList) return;

        const savedPosition = Number(savedScrollPositions[targetList.id] || 0);
        if (Number.isFinite(savedPosition)) {
            scrollArea.scrollTop = Math.max(0, savedPosition);
        }
    });
}

    let accessToken = null;
