 const text =
`Halo Otie, gimana kabar kamu?
Baik-baik aja?

Aku pun disini baik kok, aku harap kita bisa berjodoh
semoga allah bisa menemukan kita.

Dan aku harap kita ga lost contact yaaa
Jangan lupa untuk selalu senyum :)

Semoga kalo ada rezeki lebih aku bisa nyamperin kamu ke tanggerang`;

    const textEl = document.getElementById("text");
    const cursorEl = document.getElementById("cursor");

    let i = 0;

    function ketik() {
      if (i < text.length) {
        textEl.textContent += text.charAt(i);
        i++;
        setTimeout(ketik, 40);
      } else {
        cursorEl.classList.add("done");
      }
    }

    ketik();
