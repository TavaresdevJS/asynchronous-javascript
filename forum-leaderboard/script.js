const forumLatest =
  "https://cdn.freecodecamp.org/curriculum/forum-latest/latest.json";
const forumTopicUrl = "https://forum.freecodecamp.org/t/";
const forumCategoryUrl = "https://forum.freecodecamp.org/c/";
const avatarUrl = "https://cdn.freecodecamp.org/curriculum/forum-latest";

const allCategories = {
  299: { category: "Career Advice", className: "career" },
  409: { category: "Project Feedback", className: "feedback" },
  417: { category: "freeCodeCamp Support", className: "support" },
  421: { category: "JavaScript", className: "javascript" },
  423: { category: "HTML - CSS", className: "html-css" },
  424: { category: "Python", className: "python" },
  432: { category: "You Can Do This!", className: "motivation" },
  560: { category: "Back-End Development", className: "backend" },
};

const postsContainer = document.getElementById("posts-container");

const timeAgo = (timeStr) => {
  const now = new Date();
  const timeObj = new Date(timeStr);

  const timeMinutes = (now - timeObj) / 60000;
  if (timeMinutes < 60) return `${Math.floor(timeMinutes)}m ago`;

  const timeHour = timeMinutes / 60;
  if (timeHour < 24) return `${Math.floor(timeHour)}h ago`;

  const timeDay = timeHour / 24;
  return `${Math.floor(timeDay)}d ago`;
};

console.log(timeAgo("2026-12-07T10:30:00Z"));

const viewCount = (numView) => {
  const roundedViews = Math.floor(numView / 1000);
  if (numView >= 1000) {
    return `${roundedViews}k`;
  } else {
    return numView;
  }
};

const forumCategory = (categoryId) => {
  let categoryClass;
  let categoryClassName;

  if (Object.hasOwn(allCategories, categoryId)) {
    const selectedCategory = allCategories[categoryId];
    categoryClass = selectedCategory.category;
    categoryClassName = selectedCategory.className;
    return `<a class="category ${categoryClassName}" href="${forumCategoryUrl}${categoryClassName}/${categoryId}">${categoryClass}</a>`;
  } else {
    categoryClass = "General";
    categoryClassName = "general";
    return `<a class="category ${categoryClassName}" href="${forumCategoryUrl}${categoryClassName}/${categoryId}">${categoryClass}</a>`;
  }
};

console.log(forumCategory(299));

const avatars = (posters, users) => {
  return posters
    .map((poster) => {
      const user = users.find((user) => user.id === poster.user_id);
      let avatarSrc = user.avatar_template.replace("{size}", 30);
      if (avatarSrc.startsWith("/")) {
        avatarSrc = avatarUrl + avatarSrc;
      }
      return `<img src="${avatarSrc}" alt="${user.name}">`;
    })
    .join("");
};

const showLatestPosts = (userObj) => {
  const { users, topic_list } = userObj;
  const { topics } = topic_list;

  postsContainer.innerHTML = topics
    .map((topic) => {
      const {
        id,
        title,
        views,
        posts_count,
        slug,
        posters,
        category_id,
        bumped_at,
      } = topic;
      return `<tr>
                <td>
                  <a class="post-title" href="${forumTopicUrl}${slug}/${id}">${title}</a>
                  ${forumCategory(category_id)}
                </td>
                <td>
                  <div class="avatar-container">
                    ${avatars(posters, users)}
                  </div>
                </td>
                <td>
                  ${posts_count - 1}
                </td>
                <td>
                  ${viewCount(views)}
                </td>
                <td>
                  ${timeAgo(bumped_at)}
                </td>
              </tr>`;
    })
    .join("");
};

async function fetchData() {
  try {
    const res = await fetch(forumLatest);
    showLatestPosts(await res.json());
  } catch (error) {
    console.log(error);
  }
}

fetchData();
