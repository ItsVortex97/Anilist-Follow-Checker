// account actions

// main function that loads the account and all the followers/following lists. this is called after authorization, or if we already have a token in localStorage
// gets account info, followers, following, checks everything...

    async function loadAccount() {

      authorizeButton.disabled = true;

      logoutButton.hidden = false;

      resultsSection.hidden = true;

      setLoadingStatus("Connecting to AniList...");

      try {

// first, get the account we're logged into

const viewerData = await aniListRequest(VIEWER_QUERY);
const viewer = viewerData.Viewer;

        if (!viewer) {
          throw new Error("Could not identify the authorized AniList account.");
        }

setLoadingStatus(`Signed in as ${viewer.name}. Loading followers...`);

const followers = await getAllUsers(viewer.id, FOLLOWERS_QUERY, "followers");

const following = await getAllUsers(viewer.id, FOLLOWING_QUERY, "following");

// people who don't follow us back

const notFollowingBack = followers.filter(user => user.isFollowing !== true);

// people we follow who arent in our followers list

const followerIds = new Set(followers.map(user => user.id));

const notFollowingYou = following.filter(user => !followerIds.has(user.id));

// display EVERYTHING. yes all four lists

renderUsers(followers, allFollowersListElement);
renderUsers(following, allFollowingListElement);
renderUsers(notFollowingBack);
renderUsers(notFollowingYou, followingListElement);

// the lists are back. restore their alphabet-related decisions

restoreSortPreferences();
filterUsers();


// counts

allFollowersSummaryElement.textContent = `${followers.length} followers`;
allFollowingSummaryElement.textContent = `${following.length} following`;

summaryElement.textContent = `${notFollowingBack.length} people`;
followingSummaryElement.textContent = `${notFollowingYou.length} people`;


// empty messages for the normal lists

allFollowersEmptyMessageElement.hidden = followers.length !== 0;
allFollowersEmptyMessageElement.textContent = "Nobody follows you yet. very quiet in here.";

allFollowingEmptyMessageElement.hidden = following.length !== 0;
allFollowingEmptyMessageElement.textContent = "You're not following anyone yet. :(";


// empty message for followers you don't follow back

emptyMessageElement.hidden = notFollowingBack.length !== 0;

emptyMessageElement.textContent = followers.length === 0
    ? "No one to check here. You have no followers."
    : "You follow everyone who follows you.";


// empty message for people you follow who don't follow you back

if (following.length === 0) {

    followingEmptyMessageElement.textContent =
    "No one to check here. You're not following anyone.";

    followingEmptyMessageElement.hidden = false;

} else if (notFollowingYou.length === 0) {

    followingEmptyMessageElement.textContent =
        `Good news! All ${following.length} people you follow, follow you back. YAY!`;

    followingEmptyMessageElement.hidden = false;

} else {

    followingEmptyMessageElement.hidden = true;
    followingEmptyMessageElement.textContent = "";

}


      resultsSection.hidden = false;

      // put every column back

      restoreColumnScrollPositions();

      setStatus(`Finished checking ${followers.length} followers and ${following.length} following.`);

      } catch (error) {
        console.error(error);
        setStatus(error.message || "Something went wrong while contacting AniList.");

      } finally {

// make sure the button is usable again loll

        authorizeButton.disabled = false;
      }
    }



// login / authorization

    function authorize() {

    const authorizationUrl = new URL(
        "https://anilist.co/api/v2/oauth/authorize"
    );

    authorizationUrl.searchParams.set("client_id", CLIENT_ID);

    authorizationUrl.searchParams.set("response_type", "token");

    window.location.href = authorizationUrl.toString();
}



// logging out and clearing the current results

    function logout() {
      accessToken = null;

// goodbye token. you are no longer needed


      localStorage.removeItem("anilist_access_token");

      userSearchInput.value = "";
      filterUsers();

      resultsSection.hidden = true;
      logoutButton.hidden = true;

      authorizeButton.hidden = false;

      userListElement.replaceChildren();

      summaryElement.textContent = "";

      emptyMessageElement.hidden = true;

// clearing the other two lists as well

      allFollowersListElement.replaceChildren();
      allFollowingListElement.replaceChildren();

      allFollowersSummaryElement.textContent = "";
      allFollowingSummaryElement.textContent = "";

      allFollowersEmptyMessageElement.hidden = true;
      allFollowingEmptyMessageElement.hidden = true;


// clear the second list too okay?


      followingListElement.replaceChildren();

      followingSummaryElement.textContent = "";
      followingEmptyMessageElement.hidden = true;
      setStatus("Logged out. Authorize your AniList account to check your followers.");

    }



// button events

    authorizeButton.addEventListener("click", authorize);

// yes, there is an entire tiny biography for clicking one name

const authorDialog = document.getElementById("authorDialog");

 document.getElementById("authorButton").addEventListener("click", () => authorDialog.showModal());
 document.getElementById("authorClose").addEventListener("click", () => authorDialog.close());

 authorDialog.addEventListener("click", event => {
    if (event.target === authorDialog) authorDialog.close();
 });
