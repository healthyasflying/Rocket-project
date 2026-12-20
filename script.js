
document.addEventListener("DOMContentLoaded", () => {

  // 共用：讓動畫可以在完成後重新播放
  function replayAnimation(button, animation, duration = 1600) {
    if (!button || button.disabled) return;

    button.disabled = true;
    animation();

    window.setTimeout(() => {
      button.disabled = false;
    }, duration);
  }


  // A：電磁鐵方案
  const aButton = document.getElementById("a-play");
  const aPackage = document.getElementById("a-package");
  const aCoil = document.querySelector("#a-coil .coil-winding");

  if (aButton && aPackage && aCoil) {
    aButton.addEventListener("click", () => {
      replayAnimation(aButton, () => {
        aPackage.style.transition = "none";
        aPackage.style.transform = "translateY(0)";

        aCoil.style.transition = "none";
        aCoil.style.filter = "none";
        aCoil.style.stroke = "#58baff";

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            aCoil.style.transition = "filter 1s, stroke 1s";
            aCoil.style.filter = "drop-shadow(0 0 9px #48aaff)";
            aCoil.style.stroke = "#a4dcff";

            aPackage.style.transition =
              "transform 1.2s cubic-bezier(0.2, 0.8, 0.2, 1)";
            aPackage.style.transform = "translateY(-75px)";
          });
        });
      }, 1600);
    });
  }


  // B：彈力網方案
  const bButton = document.getElementById("b-play");
  const bPackage = document.getElementById("b-package");
  const bLeftRope = document.getElementById("b-left-rope");
  const bRightRope = document.getElementById("b-right-rope");

  function resetBAnimation() {
    if (!bPackage || !bLeftRope || !bRightRope) return;

    bPackage.style.transition = "none";
    bPackage.style.transform = "translateY(0)";

    bLeftRope.style.transition = "none";
    bRightRope.style.transition = "none";

    bLeftRope.setAttribute("x2", "150");
    bLeftRope.setAttribute("y2", "250");

    bRightRope.setAttribute("x2", "210");
    bRightRope.setAttribute("y2", "250");
  }

  if (bButton && bPackage && bLeftRope && bRightRope) {
    bButton.addEventListener("click", () => {
      replayAnimation(bButton, () => {
        resetBAnimation();

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            bLeftRope.style.transition =
              "all 1.2s cubic-bezier(0.2, 0.8, 0.2, 1)";

            bRightRope.style.transition =
              "all 1.2s cubic-bezier(0.2, 0.8, 0.2, 1)";

            bPackage.style.transition =
              "transform 1.2s cubic-bezier(0.2, 0.8, 0.2, 1)";

            bLeftRope.setAttribute("x2", "150");
            bLeftRope.setAttribute("y2", "75");

            bRightRope.setAttribute("x2", "210");
            bRightRope.setAttribute("y2", "75");

            bPackage.style.transform = "translateY(-175px)";
          });
        });
      }, 1600);
    });
  }


  // C：彈簧與艙門方案
  const cButton = document.getElementById("c-play");
  const cHatch = document.getElementById("c-hatch");
  const cPackage = document.getElementById("c-package");
  const cSpring = document.getElementById("c-spring");

  const shortSpring =
    "M180 315 L165 307 L195 299 L165 291 L195 283 L165 275 L195 267 L180 259";

  const longSpring =
    "M180 315 L165 299 L195 283 L165 267 L195 251 L165 235 L195 219 L165 203 L195 187 L165 171 L195 155 L180 139";

  function resetCAnimation() {
    if (!cHatch || !cPackage || !cSpring) return;

    cHatch.style.transition = "none";
    cHatch.style.opacity = "1";

    cPackage.style.transition = "none";
    cPackage.style.transform = "translateY(0)";

    cSpring.style.transition = "none";
    cSpring.setAttribute("d", shortSpring);
  }

  if (cButton && cHatch && cPackage && cSpring) {
    cButton.addEventListener("click", () => {
      replayAnimation(cButton, () => {
        resetCAnimation();

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            cHatch.style.transition = "opacity 0.45s";
            cHatch.style.opacity = "0";

            cSpring.style.transition =
              "d 0.9s cubic-bezier(0.2, 0.8, 0.2, 1)";

            cSpring.setAttribute("d", longSpring);

            cPackage.style.transition =
              "transform 1s cubic-bezier(0.2, 0.8, 0.2, 1)";

            cPackage.style.transform = "translateY(-75px)";
          });
        });
      }, 1500);
    });
  }


  // 投票：允許複選，送出後在本頁顯示結果
  const voteForm = document.getElementById("vote-form");
  const voteResult = document.getElementById("vote-result");

  if (voteForm && voteResult) {
    voteForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const selected = Array.from(
        voteForm.querySelectorAll('input[name="vote"]:checked')
      ).map((input) => input.value);

      voteResult.hidden = false;

      if (selected.length === 0) {
        voteResult.innerHTML = `
          <h4>尚未選擇方案</h4>
          <p>請至少勾選一個方案，再送出選擇。</p>
        `;
        return;
      }

      const resultItems = selected
        .map((item) => `<li>${item}</li>`)
        .join("");

      voteResult.innerHTML = `
        <h4>你的選擇</h4>
        <ul>${resultItems}</ul>
        <p>已顯示你的選擇。</p>
      `;
    });
  }


  // 火箭分節：HTML 使用 .rocket-part 與 is-selected
  const structureContent = {
    nose: {
      title: "第一節｜鼻錐",
      description: "內部配置有一個配重塊。"
    },

    electronics: {
      title: "第二節｜電子設備艙",
      description: "目前已確認的配置：開傘用馬達、高度檢測、相機。"
    },

    mechanical: {
      title: "第三節｜機電系統",
      description: "目前已確認的配置：9 軸感測器、LoRa 通訊。"
    },

    fins: {
      title: "尾翼",
      description: "共三片梯形尾翼，材質為 PVC。"
    }
  };

  const structureParts = document.querySelectorAll(
    "#structure .rocket-part[data-part]"
  );

  const structureDescription = document.getElementById(
    "structure-description"
  );

  function showStructure(part) {
    const content = structureContent[part.dataset.part];

    if (!content || !structureDescription) return;

    // 同一區段可能有多個 SVG 圖形，例如左右尾翼
    structureParts.forEach((item) => {
      const selected = item.dataset.part === part.dataset.part;

      item.classList.toggle("is-selected", selected);

      item.setAttribute(
        "aria-pressed",
        selected ? "true" : "false"
      );
    });

    structureDescription.innerHTML = `
      <h3>${content.title}</h3>
      <p>${content.description}</p>
    `;
  }

  structureParts.forEach((part) => {

    // 滑鼠點擊
    part.addEventListener("click", () => {
      showStructure(part);
    });

    // 鍵盤 Enter 或 Space
    part.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showStructure(part);
      }
    });

  });

});
