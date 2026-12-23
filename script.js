const registerForm = document.getElementById("registerForm");
const regMessage = document.getElementById("regMessage");

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("fullName").value.trim();
  regMessage.textContent = `እንኳን ደህና መጡ ${name}! ምዝገባዎ በተሳካ ሁኔታ ተከናውኗል። (በቀጣይ ከዳታቤዝ ጋር እናገናኘዋለን)`;
  registerForm.reset();
});

const uploadBtn = document.getElementById("uploadBtn");
const mediaInput = document.getElementById("mediaInput");
const mediaCaption = document.getElementById("mediaCaption");
const gallery = document.getElementById("gallery");

uploadBtn.addEventListener("click", () => {
  const file = mediaInput.files[0];
  if (!file) {
    alert("እባክዎ መጀመሪያ ፎቶ ወይም ቪዲዮ ይምረጡ።");
    return;
  }

  const fileURL = URL.createObjectURL(file);
  const item = document.createElement("div");
  item.className = "media-item";

  let mediaElement;
  if (file.type.startsWith("video/")) {
    mediaElement = document.createElement("video");
    mediaElement.controls = true;
  } else {
    mediaElement = document.createElement("img");
  }
  mediaElement.src = fileURL;

  const caption = document.createElement("p");
  caption.textContent = mediaCaption.value.trim() || "አዲስ ሚዲያ";

  item.appendChild(mediaElement);
  item.appendChild(caption);
  gallery.prepend(item);

  mediaInput.value = "";
  mediaCaption.value = "";
});
