const frameBox = document.getElementById("frameBox");
const frameTitle = document.getElementById("frameTitle");
const frameBar = document.querySelector(".frame-bar");
const diamondStage = document.getElementById("diamondStage");
const iconDock = document.getElementById("iconDock");
const middleFrame = document.getElementById("middleFrame");
const spLink = document.getElementById("spLink");

function openFrame(title = "", sharePointUrl = "", hideTopBar = false) {
  frameTitle.textContent = title || "Module View";

  if (sharePointUrl) {
    spLink.href = sharePointUrl;
    spLink.hidden = false;
  } else {
    spLink.hidden = true;
  }

  frameBar.hidden = hideTopBar;
  diamondStage.style.padding = "0";
  frameBox.style.display = "flex";
  iconDock.style.display = "none";
}

function closeFrame() {
  frameBox.style.display = "none";
  frameBar.hidden = false;
  middleFrame.src = "about:blank";
  diamondStage.style.padding = "";
  iconDock.style.display = "block";
  spLink.hidden = true;
  frameTitle.textContent = "Module View";
}

document.querySelectorAll("[data-module-title]").forEach((link) => {
  link.addEventListener("click", () => {
    openFrame(
      link.dataset.moduleTitle,
      link.dataset.sharepointUrl || "",
      link.dataset.hideBar === "true"
    );
  });
});

document.getElementById("closeButton").addEventListener("click", closeFrame);
document.getElementById("brandButton").addEventListener("click", closeFrame);

window.addEventListener("message", (event) => {
  if (
    event.source === middleFrame.contentWindow &&
    event.data &&
    event.data.type === "CLOSE_TRAINING_MATRIX"
  ) {
    closeFrame();
  }
});
