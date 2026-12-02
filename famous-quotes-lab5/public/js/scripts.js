document.addEventListener("DOMContentLoaded", () => {
  const authorLinks = document.querySelectorAll(".author-link");
  const authorModalElement = document.getElementById("authorModal");
  const authorInfo = document.getElementById("authorInfo");

  if (!authorLinks.length || !authorModalElement || !authorInfo) return;

  const authorModal = new bootstrap.Modal(authorModalElement);

  authorLinks.forEach((link) => {
    link.addEventListener("click", () => getAuthorInfo(link.dataset.authorId));
  });

  async function getAuthorInfo(authorId) {
    authorInfo.innerHTML = '<p class="text-muted">Loading author information...</p>';
    authorModal.show();

    try {
      const response = await fetch(`/api/author/${authorId}`);
      if (!response.ok) throw new Error("Author request failed");
      const author = await response.json();
      const deathDate = author.dod || "Still living";

      authorInfo.innerHTML = `
        <div class="row g-4 align-items-start">
          <div class="col-md-4">
            <img class="img-fluid rounded author-portrait" src="${author.portrait}" alt="Portrait of ${author.firstName} ${author.lastName}">
          </div>
          <div class="col-md-8">
            <h3>${author.firstName} ${author.lastName}</h3>
            <p class="mb-1"><strong>Profession:</strong> ${author.profession}</p>
            <p class="mb-1"><strong>Country:</strong> ${author.country}</p>
            <p class="mb-1"><strong>Born:</strong> ${author.dob}</p>
            <p class="mb-3"><strong>Died:</strong> ${deathDate}</p>
            <p>${author.biography}</p>
          </div>
        </div>`;
    } catch (error) {
      console.error(error);
      authorInfo.innerHTML = '<div class="alert alert-danger">Unable to load author information.</div>';
    }
  }
});
