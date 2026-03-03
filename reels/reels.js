const reelsData = [
  {
    username: "mathias.koch_",
    likeCount: 207345,
    isLiked: false,
    commentCount: 926,
    shareCount: 8558,
    caption: "Sonnenaufgang im Norden ✨ wie schön dieser Moment ist",
    video: "video1.mp4",
    userProfile: "model1.avif",
    isFollowed: false
  },
  {
    username: "travel.vibes",
    likeCount: 154892,
    isLiked: true,
    commentCount: 650,
    shareCount: 5230,
    caption: "Morning views that heal the soul 🌄",
    video: "video2.mp4",
    userProfile: "user2.avif",
    isFollowed: true
  },
  {
    username: "nature.daily",
    likeCount: 320110,
    isLiked: true,
    commentCount: 1120,
    shareCount: 12900,
    caption: "Nature therapy 🌿 nothing feels better",
    video: "video1.mp4",
    userProfile: "user3.avif",
    isFollowed: false
  },
  {
    username: "urban.frames",
    likeCount: 98420,
    isLiked: false,
    commentCount: 410,
    shareCount: 2310,
    caption: "City lights and late night walks 🌃",
    video: "video2.mp4",
    userProfile: "user4.avif",
    isFollowed: true
  },
  {
    username: "fit.with.sam",
    likeCount: 187560,
    isLiked: true,
    commentCount: 780,
    shareCount: 6140,
    caption: "Consistency beats motivation 💪",
    video: "video1.mp4",
    userProfile: "user5.avif",
    isFollowed: true
  },
  {
    username: "foodie.journal",
    likeCount: 246980,
    isLiked: false,
    commentCount: 1345,
    shareCount: 8920,
    caption: "Street food that hits different 😋🔥",
    video: "video2.mp4",
    userProfile: "user6.avif",
    isFollowed: false
  },
  {
    username: "wander.lust",
    likeCount: 175430,
    isLiked: true,
    commentCount: 589,
    shareCount: 4710,
    caption: "Lost somewhere between mountains and sky ⛰️",
    video: "video1.mp4",
    userProfile: "user7.avif",
    isFollowed: true
  },
  {
    username: "art.by.lena",
    likeCount: 68970,
    isLiked: false,
    commentCount: 260,
    shareCount: 980,
    caption: "Every stroke tells a story 🎨",
    video: "video2.mp4",
    userProfile: "user8.avif",
    isFollowed: false
  },
  {
    username: "tech.explained",
    likeCount: 132890,
    isLiked: true,
    commentCount: 720,
    shareCount: 3890,
    caption: "AI is changing everything faster than we think 🤖",
    video: "video1.mp4",
    userProfile: "user9.avif",
    isFollowed: true
  },
  {
    username: "sunset.diaries",
    likeCount: 298450,
    isLiked: false,
    commentCount: 1590,
    shareCount: 10340,
    caption: "Proof that endings can be beautiful too 🌅",
    video: "video2.mp4",
    userProfile: "user10.avif",
    isFollowed: false
  }
];

var sum = '';
reelsData.forEach(function(elem){
     sum = sum + `<div class="reel">
        <video class="bg-video" autoplay muted loop playsinline>
            <source src="${elem.video}" type="video/mp4">
        </video>

        <div class="top">
            <span>Reels</span>
            <i class="ri-camera-line"></i>
        </div>

        <div class="icons">
            <h4>${elem.isliked ? '<i class="ri-heart-2-fill"></i>' : '<i class="ri-heart-2-line"></i>'}</h4>
            <span>${elem.likeCount}</span>
            <i class="ri-chat-3-line"></i>
            <span>${elem.commentCount}</span>
            <i class="ri-send-plane-line"></i>
            <span>${elem.shareCount}</span>
            <i class="ri-bookmark-line"></i>
            <i class="ri-more-2-line"></i>
        </div>

        <div class="bottom">
            <div class="user">
                <img src="model1.avif">
                <span>${elem.username}</span>
                <button>${elem.isFollowed?'unfollow':'follow'}</button>
            </div>
            <p class="caption">${elem.caption}</p>
        </div>
    </div>`
})

var allreels = document.querySelector('.reels-container');
allreels.innerHTML = sum;
