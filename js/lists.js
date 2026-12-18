// list rendering, searching, sorting and collapsing

    // putting users on the page

    function renderUsers(users, targetList = userListElement) {

      targetList.replaceChildren();

      // fresh AniList order, alphabetical chaos comes later
      const sortButton = document.querySelector(`.sortButton[data-sort-target="${targetList.id}"]`);
      if (sortButton) {
          sortButton.dataset.sorted = "false";
          sortButton.textContent = "A–Z";
          sortButton.setAttribute("aria-pressed", "false");
          sortButton.setAttribute("aria-label", `Sort ${sortButton.dataset.sortName} alphabetically`);
          sortButton.title = "Sort alphabetically";
      }

      for (const user of users) {
        const item = document.createElement("li");
        item.dataset.originalIndex = targetList.children.length;

        // avatar thing

        const avatar = document.createElement("img");
        avatar.alt = "";
        avatar.loading = "lazy";
        avatar.src = user.avatar?.large || "";

        // profile link

        const link = document.createElement("a");

        link.href = `https://anilist.co/user/${encodeURIComponent(user.name)}`;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = user.name;
        item.append(avatar, link);

        targetList.append(item);
      }
    }


// filtering all four lists

function filterUsers() {

    const searchTerm = userSearchInput.value.trim().toLocaleLowerCase();
    clearSearchButton.hidden = userSearchInput.value.length === 0;

    const lists = [
        { list: allFollowersListElement, empty: allFollowersSearchEmptyElement },
        { list: allFollowingListElement, empty: allFollowingSearchEmptyElement },
        { list: userListElement, empty: notFollowingBackSearchEmptyElement },
        { list: followingListElement, empty: notFollowingYouSearchEmptyElement }
    ];

    let totalMatches = 0;

    for (const entry of lists) {
        const users = Array.from(entry.list.children);
        let matches = 0;

        for (const userRow of users) {
            const username = userRow.querySelector("a")?.textContent.toLocaleLowerCase() || "";
            const isMatch = username.includes(searchTerm);

            userRow.hidden = !isMatch;

            if (isMatch) matches++;
        }

        entry.empty.hidden = !searchTerm || users.length === 0 || matches > 0;
        totalMatches += matches;
    }

    searchHintElement.textContent = searchTerm
        ? `${totalMatches} ${totalMatches === 1 ? "match" : "matches"}`
        : "";
}

userSearchInput.addEventListener("input", filterUsers);

// the tiny x
clearSearchButton.addEventListener("click", () => {
    userSearchInput.value = "";
    filterUsers();
    userSearchInput.focus();
});


// alphabetising each list separately
function sortUserList(targetList, button, shouldSort) {
    if (!targetList || !button) return;

    const users = Array.from(targetList.children);

    users.sort((a, b) => {
        if (!shouldSort) {
            return Number(a.dataset.originalIndex) - Number(b.dataset.originalIndex);
        }

        const nameA = a.querySelector("a")?.textContent || "";
        const nameB = b.querySelector("a")?.textContent || "";
        return nameA.localeCompare(nameB, undefined, { sensitivity: "base" });
    });

    // putting everybody back in the right order, behave yourselves
    const sortedUsers = document.createDocumentFragment();
    users.forEach(user => sortedUsers.append(user));
    targetList.append(sortedUsers);

    button.dataset.sorted = String(shouldSort);
    button.textContent = shouldSort ? "Original" : "A–Z";
    button.setAttribute("aria-pressed", String(shouldSort));
    button.setAttribute(
        "aria-label",
        shouldSort
            ? `Restore original ${button.dataset.sortName} order`
            : `Sort ${button.dataset.sortName} alphabetically`
    );
    button.title = shouldSort ? "Restore original order" : "Sort alphabetically";
}

// bring back the alphabetical chaos from last time
function restoreSortPreferences() {
    document.querySelectorAll(".sortButton").forEach(button => {
        const targetList = document.getElementById(button.dataset.sortTarget);
        const shouldSort = savedSortPreferences[button.dataset.sortTarget] === true;
        sortUserList(targetList, button, shouldSort);
    });
}

document.querySelectorAll(".sortButton").forEach(button => {

    button.addEventListener("click", () => {
        const targetList = document.getElementById(button.dataset.sortTarget);
        if (!targetList) return;

        const shouldSort = button.dataset.sorted !== "true";
        sortUserList(targetList, button, shouldSort);

        // saving the alphabet
        savedSortPreferences[targetList.id] = shouldSort;
        localStorage.setItem(SORT_PREFERENCES_KEY, JSON.stringify(savedSortPreferences));
    });

});

// collapsing columns because four lists can get a little crowded
function setColumnCollapsed(button, shouldCollapse) {
    const column = button.closest(".listColumn");
    if (!column) return;

    column.classList.toggle("is-collapsed", shouldCollapse);
    button.textContent = shouldCollapse ? "+" : "−";
    button.setAttribute("aria-expanded", String(!shouldCollapse));
    button.setAttribute(
        "aria-label",
        `${shouldCollapse ? "Expand" : "Collapse"} ${button.dataset.collapseName} column`
    );
    button.title = shouldCollapse ? "Expand column" : "Collapse column";
}

// put the columns back how they were
function restoreCollapsedColumns() {
    document.querySelectorAll(".collapseButton").forEach(button => {
        const shouldCollapse = savedCollapsedColumns[button.dataset.collapseTarget] === true;
        setColumnCollapsed(button, shouldCollapse);
    });
}

document.querySelectorAll(".collapseButton").forEach(button => {

    button.addEventListener("click", () => {
        const target = button.dataset.collapseTarget;
        const shouldCollapse = button.getAttribute("aria-expanded") === "true";

        setColumnCollapsed(button, shouldCollapse);

        // each column gets to decide whether it wants to be visible today
        savedCollapsedColumns[target] = shouldCollapse;
        localStorage.setItem(COLLAPSED_COLUMNS_KEY, JSON.stringify(savedCollapsedColumns));
    });

});

restoreCollapsedColumns();
