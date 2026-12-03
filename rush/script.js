// ฟีเจอร์ที่ 1: ปุ่มซ่อน/แสดงเกร็ดความรู้ (Show/Hide Content)
function toggleFact(factId) {
    const factElement = document.getElementById(factId);
    // สลับคลาส 'hidden' ถ้ามีอยู่ให้เอาออก ถ้าไม่มีให้ใส่เพิ่ม
    factElement.classList.toggle("hidden");
}

// ฟีเจอร์ที่ 2: สุ่มเพลงคลาสสิกแนะนำ (Random Picker)
const songs = [
    {
        title: "Spring (Four Seasons) - Antonio Vivaldi",
        desc: "บทเพลงไวโอลินที่สดใส ฟังง่าย เหมือนเดินเล่นในสวนดอกไม้ช่วงฤดูใบไม้ผลิ"
    },
    {
        title: "The Swan (The Carnival of the Animals) - Camille Saint-Saëns",
        desc: "เสียงเชลโลที่นุ่มนวลและสง่างาม ถ่ายทอดภาพหงส์ที่กำลังลอยอยู่บนผิวน้ำอย่างช้า ๆ"
    },
    {
        title: "Clair de Lune - Claude Debussy",
        desc: "เพลงเปียโนบรรเลงสุดละมุน ชวนให้นึกถึงบรรยากาศแสงจันทร์ในค่ำคืนที่เงียบสงบ"
    },
    {
        title: "Symphony No. 5 (1st Movement) - Ludwig van Beethoven",
        desc: "ท่อนเปิดระดับตำนาน 'ตือ-ดือ-ดือ-ดื๊อ' ที่ทรงพลังและเร้าใจที่สุดเพลงหนึ่งของโลก"
    },
    {
        title: "Canon in D - Johann Pachelbel",
        desc: "ทำนองคลาสสิกยอดฮิตตลอดกาลที่ให้ความรู้สึกอบอุ่น ผ่อนคลาย และคุ้นหูทุกคน"
    }
];

const randomBtn = document.getElementById("random-btn");
const songTitle = document.getElementById("song-title");
const songDesc = document.getElementById("song-desc");

randomBtn.addEventListener("click", function() {
    // สุ่มตัวเลข index ตั้งแต่ 0 ถึง ความยาวของ array - 1
    const randomIndex = Math.floor(Math.random() * songs.length);
    const selectedSong = songs[randomIndex];

    // นำชื่อเพลงและคำอธิบายไปแสดงบนหน้าเว็บ
    songTitle.textContent = "🎵 " + selectedSong.title;
    songDesc.textContent = selectedSong.desc;
});
