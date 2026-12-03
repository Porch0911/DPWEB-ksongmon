function switchTheme() {
    const html = document.documentElement;
    const btn = document.getElementById("theme-toggle");

    if (html.getAttribute("data-theme") === "dark") {
        html.removeAttribute("data-theme");
        btn.textContent = "🌙 โหมดมืด";
    } else {
        html.setAttribute("data-theme", "dark");
        btn.textContent = "☀️ โหมดสว่าง";
    }
}

function toggleFact(id) {
    document.getElementById(id).classList.toggle("hidden");
}

const songs = [
    {
        title: "Spring (Four Seasons) - Antonio Vivaldi",
        desc: "บทเพลงไวโอลินที่สดใส ฟังง่าย เหมือนเดินเล่นในสวนดอกไม้ช่วงฤดูใบไม้ผลิ"
    },
    {
        title: "The Swan from 'Carnival of the Animals' - Camille Saint-Saëns",
        desc: "เสียงเชลโลที่นุ่มนวลและสง่างาม ถ่ายทอดภาพหงส์ที่กำลังลอยอยู่บนผิวน้ำ"
    },
    {
        title: "Clair de Lune - Claude Debussy",
        desc: "เพลงเปียโนบรรเลงสุดละมุน ชวนให้นึกถึงบรรยากาศแสงจันทร์ในค่ำคืนที่เงียบสงบ"
    },
    {
        title: "Symphony No. 5 - Ludwig van Beethoven",
        desc: "ท่อนเปิดระดับตำนาน 'ตือ-ดือ-ดือ-ดื๊อ' ที่ทรงพลังและเร้าใจที่สุดเพลงหนึ่งของโลก"
    },
    {
        title: "Canon in D - Johann Pachelbel",
        desc: "ทำนองคลาสสิกยอดฮิตตลอดกาลที่ให้ความรู้สึกอบอุ่น ผ่อนคลาย และคุ้นหูทุกคน"
    },
    {
        title: "Symphony No. 9 (From the New World) - Antonín Dvořák",
        desc: "มีท่อนที่เป็นเเรงบันดาลใจของการเเต่งเพลงประกอบภาพยนต์ชื่อดังอย่าง 'JAWS'"
    },
    {
        title: "The Planets - Gustav Holst",
        desc: "บทเพลงที่เป็นตัวเเทนของดาวเคราะห์ต่างๆ ในระบบสุริยะจักรวาล"
    },
    {
        title: "Pomp and Circumstance March No. 1 - Edward Elgar",
        desc: "ทำนองช่วงกลางเพลงคือเพลงรับปริญญาสุดคลาสสิกที่ทุกคนทั่วโลกคุ้นเคย ให้ความรู้สึกภาคภูมิใจและสง่างาม"
    },
    {
        title: "Symphony No.9 - Ludwig van Beethoven",
        desc: "ทำนองท่อนสุดท้ายอย่าง 'Ode to Joy' ที่เราน่าจะคุ้นหูกันเป็นอย่างดี"
    },
    {
        title: "Finlandia, Op. 26 - Jean Sibelius",
        desc: "เป็นเพลงสั้นๆ ที่มีหลากหลายอารมณ์รวมอยู่ในเพลงๆเดียว คล้ายกับภาพยนต์สั้นหนึ่งเรื่องเลยนะ"
    },
];

function pickRandomSong() {
    const song = songs[Math.floor(Math.random() * songs.length)];
    document.getElementById("song-title").textContent = "🎵 " + song.title;
    document.getElementById("song-desc").textContent = song.desc;
}
