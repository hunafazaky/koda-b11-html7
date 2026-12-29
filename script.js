const buttons = $("button");
const result = $(".result");
let str = "";
let state = "";

buttons.on("click", function () {
  let currentId = this.id;
  let numId = Number(currentId);

  switch (currentId) {
    case "reset":
      str = "";
      state = "";
      result.text("");
      return;
    case "clear":
      str = str.slice(0, -1);
      state = str.at(-1);
      result.text(str);
      return;
    case "=":
      try {
        const total = eval(str);
        result.text(total);
        str = total;
        state = total;
        return;
      } catch (error) {
        return;
      }
  }

  if (str === "" && isNaN(numId) && currentId !== "-") return;
  if (str === "-" && isNaN(numId)) return;

  if (str === "0" && (numId || currentId === "0")) {
    str = currentId;
    state = currentId;
    result.text(str);
    return;
  }

  if (isNaN(Number(state)) && isNaN(numId)) {
    str = str.slice(0, -1) + currentId;
    state = currentId;
    result.text(str);
    return;
  }

  str += currentId;
  state = currentId;
  result.text(str);
  return;
});
