// Mock Data for Lessons and Vocabulary Words
const data = {
    lessons: [
        { id: 1, name: "Lesson -1" },
        { id: 2, name: "Lesson -2" },
        { id: 3, name: "Lesson -3" },
        { id: 4, name: "Lesson -4" },
        { id: 5, name: "Lesson -5" },
        { id: 6, name: "Lesson -6" },
        { id: 7, name: "Lesson -7" }
    ],
    words: {
        1: [
            { word: "Hello", meaning: "হ্যালো", pronunciation: "হ্যালো" }
        ],
        2: [
            { word: "Eager", meaning: "আগ্রহী", pronunciation: "ইগার" },
            { word: "Hesitate", meaning: "দ্বিধা করা", pronunciation: "হেজিটেট" },
            { word: "Linger", meaning: "থেমে থাকা / বিলম্ব করা", pronunciation: "লিঙ্গার" },
            { word: "Nourish", meaning: "পুষ্টি যোগানো", pronunciation: "নরিশ" },
            { word: "Reluctant", meaning: "অনিচ্ছুক", pronunciation: "রিল্যাকট্যান্ট" },
            { word: "Vague", meaning: "অস্পষ্ট", pronunciation: "ভেইগ" }
        ],
        3: [],
        4: [],
        5: [],
        6: [],
        7: []
    }
};

let activeLessonId = 2; // Default active lesson matching the image

// Dom Elements
const levelContainer = document.getElementById("level-container");
const wordContainer = document.getElementById("word-container");

// Render Lesson Tabs
function renderLessons() {
    levelContainer.innerHTML = "";
    
    data.lessons.forEach(lesson => {
        const button = document.createElement("button");
        
        // Font Awesome Book Icon styling
        button.innerHTML = `<i class="fa-solid fa-book-open text-xs mr-1"></i> ${lesson.name}`;
        
        // Base classes
        button.className = "btn btn-sm font-medium transition-all duration-200 border cursor-pointer rounded-sm px-4";
        
        // Active vs Inactive Styles matching DaisyUI / Design
        if (lesson.id === activeLessonId) {
            button.className += " bg-indigo-700 hover:bg-indigo-800 text-white border-indigo-700";
        } else {
            button.className += " bg-white hover:bg-gray-50 text-indigo-600 border-indigo-300";
        }

        // Add Click Event Listener
        button.addEventListener("click", () => {
            activeLessonId = lesson.id;
            renderLessons();
            renderWords();
        });

        levelContainer.appendChild(button);
    });
}

// Render Word Cards
function renderWords() {
    wordContainer.innerHTML = "";
    
    // Setup background styling & rounded edges for the container section
    wordContainer.className = "bg-gray-50 p-6 md:p-10 w-11/12 mx-auto my-10 rounded-2xl";

    const currentWords = data.words[activeLessonId] || [];

    if (currentWords.length === 0) {
        wordContainer.innerHTML = `<p class="text-center text-gray-500 py-10">No vocabulary items available for this lesson yet.</p>`;
        return;
    }

    // Grid Container wrapper
    const gridDiv = document.createElement("div");
    gridDiv.className = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6";

    currentWords.forEach(item => {
        const card = document.createElement("div");
        card.className = "bg-white p-6 rounded-xl shadow-xs flex flex-col justify-between items-center text-center relative min-h-[220px]";

        card.innerHTML = `
            <div class="mt-4">
                <h3 class="text-2xl font-bold text-gray-800 mb-1">${item.word}</h3>
                <p class="text-xs text-gray-400 font-medium tracking-wide mb-3">Meaning /Pronounsociation</p>
                <p class="font-bangla font-semibold text-lg text-gray-700">"${item.meaning} / ${item.pronunciation}"</p>
            </div>
            
            <div class="w-full flex justify-between items-center mt-6 px-2">
                <button class="btn btn-circle btn-sm bg-sky-100 hover:bg-sky-200 text-sky-700 border-none">
                    <i class="fa-solid fa-circle-info text-base"></i>
                </button>
                <button class="btn btn-circle btn-sm bg-sky-100 hover:bg-sky-200 text-sky-700 border-none">
                    <i class="fa-solid fa-volume-high text-sm"></i>
                </button>
            </div>
        `;
        
        gridDiv.appendChild(card);
    });

    wordContainer.appendChild(gridDiv);
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
    renderLessons();
    renderWords();
});