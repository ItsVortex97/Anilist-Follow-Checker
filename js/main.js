// the grand opening

    logoutButton.addEventListener("click", logout);

// checking if anilist just sent us back here or not idk

const tokenFromUrl = readAccessTokenFromUrl();


if (tokenFromUrl) {
    accessToken = tokenFromUrl;

// SAVE THE LOGIN!! YAY!

    localStorage.setItem("anilist_access_token", accessToken);

} else {

// maybe we already logged in before?

    accessToken = localStorage.getItem("anilist_access_token");
}


if (accessToken) {
    authorizeButton.hidden = true;

    loadAccount();
}
