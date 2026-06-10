// 「Hello, World!」の見出し（h1タグ）を取得する
const heading = document.querySelector("h1");

// 「もう一度」ボタンを取得する
const button = document.querySelector("#replay-button");

// ボタンがクリックされたときの処理を登録する
button.addEventListener("click", () => {
  // いったん fade-in クラスを外す
  // → これでアニメーションが「適用されていない状態」に戻る
  heading.classList.remove("fade-in");

  // ブラウザに見た目の再計算をさせるためのおまじない
  // これを書かないと、クラスを外してすぐ付け直しても
  // ブラウザが「変化なし」と判断してアニメーションが再生されない
  void heading.offsetWidth;

  // fade-in クラスを再び付ける
  // → アニメーションが最初から再生される
  heading.classList.add("fade-in");
});
