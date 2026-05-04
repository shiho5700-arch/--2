const kuji = [
    { text: "<h1 style='color:green'>大吉</h1>", btnBg: "green", btnColor: "white" },
    { text: "<h2>中吉</h2>", btnBg: "white", btnColor: "black" },
    { text: "<h3>小吉</h3>", btnBg: "white", btnColor: "black" },
    { text: "<h4 style='color:red'>凶</h4>", btnBg: "red", btnColor: "white" }
];


const uranauBtn = document.getElementById("uranau");
const shBtn = document.getElementById("showBtn");
uranauBtn.onclick = () => {
    const myArea = document.getElementById("myArea");
          myArea.style.textAlign = "left";
          myArea.style.backgroundImage = "url(images/back.jpg)";
    const num = Math.floor(Math.random() * kuji.length);
    const result = kuji[num];
    myArea.innerHTML = result.text;
    // ★ 占うボタンの色を結果に合わせて変更
    uranauBtn.style.backgroundColor = result.btnBg;
    uranauBtn.style.color = result.btnColor;
};

const kakusuBtn = document.getElementById("kakusu");
kakusuBtn.onclick = () => {
    const myArea = document.getElementById("myArea");

    if(myArea.style.visibility === "hidden"){
        myArea.style.visibility = "visible";
        kakusuBtn.textContent = "隠す";
    } else {
        myArea.style.visibility = "hidden";
        kakusuBtn.textContent = "表示する";
    }
};
