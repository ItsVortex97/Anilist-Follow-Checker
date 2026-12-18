// AniList API stuff

// graphql things

    const VIEWER_QUERY = `
      query {
        Viewer {
          id
          name
        }
      }
    `;


    const FOLLOWERS_QUERY = `
      query ($userId: Int!, $page: Int!, $perPage: Int!) {
        Page(page: $page, perPage: $perPage) {
          pageInfo {
            hasNextPage
          }
          followers(userId: $userId) {
            id
            name
            avatar {
              large
            }
            isFollowing
          }
        }
      }
    `;


// people we follow

const FOLLOWING_QUERY = `
    query ($userId: Int!, $page: Int!, $perPage: Int!) {
        Page(page: $page, perPage: $perPage) {

            pageInfo {
                hasNextPage
            }

            following(userId: $userId) {
                id
                name

                avatar {
                    large
                }

            }

        }
    }
`;


// reading the token from the url :o

    function readAccessTokenFromUrl() {

      const hashParams = new URLSearchParams(window.location.hash.slice(1));
      const token = hashParams.get("access_token");
      const authError = hashParams.get("error_description") || hashParams.get("error");

      if (token || authError) {

        window.history.replaceState(
          null,
          document.title,
          window.location.pathname + window.location.search
        );
      }
      if (authError) {
        setStatus(`AniList authorization failed: ${authError}`);

      }
      return token;
    }



    // sending requests to aniList
    // pretty much everything goes through this function

    async function aniListRequest(query, variables = {}) {

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {

          "Content-Type": "application/json",
          "Accept": "application/json",
          "Authorization": `Bearer ${accessToken}`

        },
        body: JSON.stringify({ query, variables })
      });

      let result;
      try {

        result = await response.json();
      } catch {

        throw new Error(`AniList returned an unexpected response (${response.status}).`);
      }

      if (!response.ok || result.errors?.length) {
        const apiMessage = result.errors?.[0]?.message;
        throw new Error(apiMessage || `AniList request failed (${response.status}).`);
      }

      if (!result.data) {
        throw new Error("AniList did not return any data.");
      }
      return result.data;
    }

    
function delay(milliseconds) {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
}


// getting all users
// this is here because anilist doesn't give us everything at once smh

async function getAllUsers(userId, query, listName) {

    const allUsers = [];
    let page = 1;
    let hasNextPage = true;
    while (hasNextPage) {
        if (page > 1) {
            await delay(PAGE_DELAY_MS);
        }
        const data = await aniListRequest(query, {

            userId,
            page,
            perPage: PAGE_SIZE

        });
        const pageData = data.Page;

        if (!pageData) {
            throw new Error(`AniList returned an invalid ${listName} response.`);
        }
        allUsers.push(...(pageData[listName] || []));

        hasNextPage = Boolean(pageData.pageInfo?.hasNextPage);

        setStatus(`Checking ${listName}... ${allUsers.length} loaded.`);

        // 100 pages = 5000 users
        // just in case we hit the limit or something idk lol

        if (page >= 100 && hasNextPage) {
            throw new Error(`AniList's pagination limit was reached while loading ${listName}. The results may be incomplete.`);

        }
        page += 1;
    }
    return allUsers;
}
