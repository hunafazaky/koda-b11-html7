const buttons = document.querySelector("#buttons");
const control = document.querySelector("#control");
const result = document.querySelector(".result");
let str = "";
let state = "";
buttons.addEventListener("click", (event) => {
  if (event.target.matches("button")) {
    let currentId = event.target.id;
    if (currentId === "=") {
      try {
        const total = eval(str);
        result.textContent = total;
        str = total;
        state = total;
        return;
      } catch (error) {
        return;
      }
    }

    if (str === "" && isNaN(Number(currentId)) && currentId !== "-") return;
    if (str === "-" && isNaN(Number(currentId))) return;
    if (str === "0" && (Number(currentId) || currentId === "0")) {
      str = currentId;
      state = currentId;
      result.textContent = str;
      return;
    }

    if (isNaN(Number(state)) && isNaN(Number(currentId))) {
      str = str.slice(0, -1) + currentId;
      state = currentId;
      result.textContent = str;
      return;
    }

    str += currentId;
    state = currentId;
    result.textContent = str;
    return;
  }
});

control.addEventListener("click", (event) => {
  if (event.target.matches("button")) {
    let currentId = event.target.id;
    if (currentId === "reset") {
      str = "";
      state = "";
      result.textContent = "";
      return;
    }

    if (currentId === "clear") {
      str = str.slice(0, -1);
      state = str.at(-1);
      result.textContent = str;
      return;
    }
  }
});

// if (currentId === "=") {
//   const total = eval(str);
//   str = total;
//   state = total;
//   result.textContent = total;
// } else {
//   if (str === "" && "+x:=.".includes(currentId)) {
//     currentId = "";
//     console.log(1);
//   }
//   if (str === "-" && "+x:=.".includes(currentId)) {
//     currentId = "";
//     console.log(2);
//   }
//   if (isNaN(Number(currentId))) {
//     if (Number(state) || state === "0") {
//       str += currentId;
//       state = currentId;
//     } else {
//       str = str.slice(0, -1);
//       str += currentId;
//       state = currentId;
//     }
//   } else {
//     if (str === "0" || str === "-0") {
//       str = str.slice(0, -1);
//       str += currentId;
//       state = currentId;
//     } else {
//       state = currentId;
//       str += currentId;
//     }
//   }
//   result.textContent = str;
// }
