let currentUser = null;
let videos = [
    { id: 1, title: "Learn JavaScript in 1 Hour", channel: "CodeWithHarry", thumbnail: "https://picsum.photos/id/1015/320/180", views: "1.2M" },
    { id: 2, title: "Building a Full Stack App", channel: "Traversy Media", thumbnail: "https://picsum.photos/id/201/320/180", views: "892K" },
    { id: 3, title: "The Future of AI", channel: "TED", thumbnail: "https://picsum.photos/id/251/320/180", views: "3.4M" },
    { id: 4, title: "Cooking Masterclass", channel: "Tasty", thumbnail: "https://picsum.photos/id/133/320/180", views: "456K" }
];

function navigateTo(page) {
    document.getElementById('video-grid').innerHTML = videos.map(video => `
        <div onclick="playVideo(${video.id})" class="cursor-pointer group">
            <img src="${video.thumbnail}" class="w-full rounded-xl">
            <div class="mt-3">
                <p class="font-medium line-clamp-2 group-hover:text-blue-400">${video.title}</p>
                <p class="text-sm text-gray-400 mt-1">${video.channel}</p>
                <p class="text-sm text-gray-400">${video.views} views</p>
            </div>
        </div>
    `).join('');
}

function playVideo(id) {
    const video = videos.find(v => v.id === id);
    document.getElementById('modal-video-title').textContent = video.title;
    document.getElementById('modal-video-channel').textContent = video.channel;
    document.getElementById('video-modal').classList.remove('hidden');
    document.getElementById('video-modal').classList.add('flex');
}

function closeVideoModal() {
    const modal = document.getElementById('video-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function showUploadModal() {
    if (!currentUser) {
        alert("Please sign in to upload videos");
        showLoginModal();
        return;
    }
    document.getElementById('upload-modal').classList.remove('hidden');
    document.getElementById('upload-modal').classList.add('flex');
}

function uploadVideo() {
    const title = document.getElementById('video-title').value || "New Video";
    videos.unshift({
        id: Date.now(),
        title: title,
        channel: currentUser || "You",
        thumbnail: "https://picsum.photos/id/180/320/180",
        views: "1 view"
    });
    document.getElementById('upload-modal').classList.add('hidden');
    document.getElementById('upload-modal').classList.remove('flex');
    navigateTo('home');
    alert("✅ Video uploaded successfully!");
}

function showLoginModal() {
    document.getElementById('login-modal').classList.remove('hidden');
    document.getElementById('login-modal').classList.add('flex');
}

function closeLoginModal() {
    const modal = document.getElementById('login-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function login() {
    currentUser = "TechLover";
    document.getElementById('login-btn').innerHTML = `<span class="text-blue-400">TechLover</span>`;
    closeLoginModal();
    alert("✅ Signed in successfully!");
}

function searchVideos() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const filtered = videos.filter(v => v.title.toLowerCase().includes(query));
    const container = document.getElementById('video-grid');
    container.innerHTML = filtered.map(video => `
        <div onclick="playVideo(${video.id})" class="cursor-pointer group">
            <img src="${video.thumbnail}" class="w-full rounded-xl">
            <div class="mt-3">
                <p class="font-medium line-clamp-2 group-hover:text-blue-400">${video.title}</p>
                <p class="text-sm text-gray-400 mt-1">${video.channel}</p>
            </div>
        </div>
    `).join('');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    navigateTo('home');
});