let posts = JSON.parse(localStorage.getItem("posts")) || [];

function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}

function updateStatistics() {

    const totalPosts =
        document.getElementById("totalPosts");

    const totalLikes =
        document.getElementById("totalLikes");

    const totalComments =
        document.getElementById("totalComments");

    if (totalPosts)
        totalPosts.innerText = posts.length;

    if (totalLikes) {

        let likes = 0;

        posts.forEach(post => {
            likes += post.likes;
        });

        totalLikes.innerText = likes;
    }

    if (totalComments) {

        let comments = 0;

        posts.forEach(post => {
            comments += post.comments.length;
        });

        totalComments.innerText = comments;
    }
}

function addPost() {

    const title =
        document.getElementById("title").value.trim();

    const category =
        document.getElementById("category").value;

    const content =
        document.getElementById("content").value.trim();

    const imageFile =
        document.getElementById("postImage").files[0];

    const currentUser =
        JSON.parse(localStorage.getItem("loggedInUser"));

    if (!title || !category || !content) {
        alert("Please fill all fields");
        return;
    }

    if (imageFile) {

        const reader = new FileReader();

        reader.onload = function(e) {

            createPost(
                title,
                category,
                content,
                currentUser,
                e.target.result
            );

        };

        reader.readAsDataURL(imageFile);

    } else {

        createPost(
            title,
            category,
            content,
            currentUser,
            ""
        );

    }

}

function createPost(
    title,
    category,
    content,
    currentUser,
    image
) {

    const post = {

    id: Date.now(),

    title,

    author: currentUser.name,

    category,

    content,

    image,

    date: new Date().toLocaleString(),

    likes: 0,

    views: 0,

    comments: []

};
    posts.unshift(post);

    savePosts();

    displayPosts();

    document.getElementById("title").value = "";
    document.getElementById("category").value = "";
    document.getElementById("content").value = "";
    document.getElementById("postImage").value = "";
}

function likePost(index) {

    posts[index].likes++;

    savePosts();

    displayPosts();
}

function deletePost(index) {

    if (confirm("Delete this post?")) {

        posts.splice(index, 1);

        savePosts();

        displayPosts();
    }
}

function editPost(index) {

    const newTitle =
        prompt(
            "Edit Title",
            posts[index].title
        );

    if (newTitle === null) return;

    const newContent =
        prompt(
            "Edit Content",
            posts[index].content
        );

    if (newContent === null) return;

    posts[index].title = newTitle;

    posts[index].content = newContent;

    savePosts();

    displayPosts();
}

function addComment(index) {

    const commentInput =
        document.getElementById(
            `commentInput${index}`
        );

    const comment =
        commentInput.value.trim();

    if (!comment) {

        alert("Enter a comment");

        return;
    }

    posts[index].comments.push(comment);

    savePosts();

    displayPosts();
}

function displayPosts() {

    const container =
        document.getElementById("postsContainer");

    if (!container) return;

    container.innerHTML = "";

    posts.forEach((post, index) => {

        let commentsHTML = "";

        post.comments.forEach(comment => {

            commentsHTML += `
                <div class="comment">
                    ${comment}
                </div>
            `;

        });

        let imageHTML = "";

        if (post.image) {

            imageHTML = `
                <img
                    src="${post.image}"
                    class="post-image"
                    alt="Blog Image">
            `;
        }

        container.innerHTML += `

        <div class="post">

            <div class="category-badge">
                ${post.category}
            </div>

            <h3>${post.title}</h3>

            <div class="post-info">

                <strong>Author:</strong>
                ${post.author}

                <br>

                <strong>Date:</strong>
                ${post.date}

            </div>

            ${imageHTML}

            <div class="post-content">
                ${post.content}
            </div>
            <p>
    👁 Views: ${post.views}
</p>

            <button
                class="like-btn"
                onclick="likePost(${index})">

                ❤️ Like (${post.likes})

            </button>

            <button
                class="edit-btn"
                onclick="editPost(${index})">

                ✏ Edit

            </button>

            <button
                class="delete-btn"
                onclick="deletePost(${index})">

                🗑 Delete

            </button>

            <div class="comment-box">

                <h4>
                    Comments (${post.comments.length})
                </h4>

                ${commentsHTML}

                <input
                    type="text"
                    id="commentInput${index}"
                    placeholder="Write a comment">

                <button
                    class="add-comment-btn"
                    onclick="addComment(${index})">

                    Add Comment

                </button>

            </div>

        </div>

        `;
    });

    updateStatistics();
}

displayPosts();

updateStatistics();
function filterPosts() {

    const selected =
        document.getElementById(
            "filterCategory"
        ).value;

    const allPosts =
        document.querySelectorAll(
            ".post"
        );

    allPosts.forEach(post => {

        const category =
            post.querySelector(
                ".category-badge"
            ).innerText;

        if (
            selected === "All" ||
            selected === category
        ) {

            post.style.display =
                "block";

        } else {

            post.style.display =
                "none";

        }

    });

}