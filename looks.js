// 아래 예시를 실제 코디로 교체하세요. id는 중복 없이, 날짜는 YYYY-MM-DD 형식으로 작성합니다.
const looks = [
  {
    id: "261225-2",
    title: "2026 가요대전",
    type: "STAGE",
    date: "2026-12-25",
    styles: ["수트","제복"],
    photo: "images/261225-2.jpg",
    post: "https://x.com/ATEEZofficial/status/2136452733121257598?2N=aDFKdyNPHO0saUrg8Zc&s=20", 
    youtube: "https://youtu.be/SNQiqyL6Rew?si=jglNxipueZZr_y2_" 
  },
  {
    id: "261225-1",
    title: "2026 가요대전",
    type: "RED CARPET",
    date: "2026-12-25",
    styles: ["수트"],
    photo: "images/261225-1.jpg",
    post: "https://x.com/ATEEZofficial/status/2136452733121257598?2N=aDFKdyNPHO0saUrg8Zc&s=20", 
    youtube: "https://www.youtube.com/live/muZvPT0U-u8?si=7spHkIlr4QT9-mOx&t=5361" 
  },
  {
    id: "20261216",
    title: "Spotify WRAPPED 연말결산 FAN NIGHT",
    type: "STAGE",
    date: "2026-12-16",
    styles: ["스트릿","캐주얼"],
    photo: "images/261216-1.jpg",
    post: "https://x.com/ATEEZofficial/status/2133201961734541428?Yg=VEIWkeQsKy54An3quHA&s=20",
    youtube: ""
  },
  {
    id: "261205-2",
    title: "AAA 2026",
    type: "AWARDS",
    date: "2026-12-05",
    styles: ["테크웨어"],
    photo: "images/261205-2.jpg",
    post: "https://x.com/ATEEZofficial/status/2129242432768557295?AN=oTXdZCu_wcw99usJJh0&s=20",
    youtube: "https://youtu.be/FtsC3abhaKw?si=VGPYK9yB4whp9fp3"
  },
  {
    id: "261205-1",
    title: "AAA 2026",
    type: "RED CARPET",
    date: "2026-12-05",
    styles: ["수트"],
    photo: "images/261205-1.jpg",
    post: "https://x.com/ATEEZofficial/status/2129242432768557295?AN=oTXdZCu_wcw99usJJh0&s=20",
    youtube: "https://youtube.com/shorts/FI9v32qKUIw?si=gbbJb9bS-IF0Ff2W"
  },
  {
    id: "20261115",
    title: "인기가요 - UP",
    type: "MUSIC SHOW",
    date: "2026-11-15",
    styles: ["테크웨어"],
    photo: "images/261115-1.jpg",
    post: "https://x.com/ATEEZofficial/status/2121943804383232283?SJ=8ZbmrAgUXpSAaLZbtW4&s=20",
    youtube: "https://youtu.be/vvJZldznEPc?si=iUc7-qyfT0fCoB3u"
  },
  {
    id: "20261114-3",
    title: "2026 MMA",
    type: "AWARDS",
    date: "2026-11-14",
    styles: ["제복"],
    photo: "images/261114-3.jpg",
    post: "https://x.com/ATEEZofficial/status/2121625197111603425?Ki=d3KqE_XN3TGu3jqQJTs&s=20",
    youtube: "https://youtu.be/BrFOiHPH7mg?si=KFBQhABswdTatxGB"
  },
  {
    id: "20261114-2",
    title: "2026 MMA",
    type: "RED CARPET",
    date: "2026-11-14",
    styles: ["수트"],
    photo: "images/261114-2.jpg",
    post: "https://x.com/ATEEZofficial/status/2121625197111603425?Ki=d3KqE_XN3TGu3jqQJTs&s=20",
    youtube: "https://youtu.be/FdEeP_TFCBU?si=Q9Xvfg7jNnWbCDyj&t=2220"
  },
  {
    id: "20261114-1",
    title: "쇼! 음악중심 - UP",
    type: "MUSIC SHOW",
    date: "2026-11-14",
    styles: ["레더"],
    photo: "images/261114-1.jpg",
    post: "https://x.com/ATEEZofficial/status/2121625197111603425?Ki=d3KqE_XN3TGu3jqQJTs&s=20",
    youtube: "https://youtu.be/id9Yihm2MoY?si=XLK7juLdX5VuOerS"
  },
  {
    id: "20261113-3",
    title: "고막남친 - BAD, UP",
    type: "MUSIC SHOW",
    date: "2026-11-13",
    styles: ["캐주얼", "레더"],
    photo: "images/261113-3.jpg",
    post: "https://www.instagram.com/p/DfmHGIUo3Jq/?utm_source=ig_web_button_share_sheet",
    youtube: "https://youtu.be/OqfukDvzJvI?si=DOTJUNe-9G1zYBV6"
  },
  {
    id: "20261113-2",
    title: "불후의 명곡 - UP",
    type: "MUSIC SHOW",
    date: "2026-11-13",
    styles: ["한복"],
    photo: "images/261113-2.jpg",
    post: "https://x.com/ATEEZofficial/status/2121216515987177939?Ki=MSdq4LH_sEW8aHfMAZk&s=20",
    youtube: "https://youtu.be/i4ocdrfmHsY?si=R3yTzIg_9oAvygp5"
  },
  {
    id: "20261113-1",
    title: "뮤직뱅크 - UP",
    type: "MUSIC SHOW",
    date: "2026-11-13",
    styles: ["제복"],
    photo: "images/261113-1.jpg",
    post: "https://x.com/ATEEZofficial/status/2121176446517629127?wN=KzpsKFtatLDvkVWl82A&s=20",
    youtube: "https://youtu.be/TdIMd4AU_t4?si=JNK3Pj0EDdKzmnOG"
  },
  {
    id: "20261108-2",
    title: "2026 KGMA",
    type: "AWARDS",
    date: "2026-11-08",
    styles: ["수트"],
    photo: "images/261108-2.jpg",
    post: "https://x.com/ATEEZofficial/status/2119437283266810257?I9=3ya3c7ixbkT1dSlc9P4&s=20",
    youtube: "https://youtu.be/vMcqnMdV0hE?si=NI1IwltH6FaYEFM4"
  },
  {
    id: "20261108-1",
    title: "2026 KGMA",
    type: "RED CARPET",
    date: "2026-11-08",
    styles: ["수트"],
    photo: "images/261108-1.jpg",
    post: "https://x.com/ATEEZofficial/status/2119437283266810257?I9=3ya3c7ixbkT1dSlc9P4&s=20",
    youtube: ""
  },
  {
    id: "20261101-1",
    title: "인기가요 - Drip",
    type: "MUSIC SHOW",
    date: "2026-11-01",
    styles: ["스트릿"],
    photo: "images/261101-1.jpg",
    post: "https://x.com/ATEEZofficial/status/2116809971069526476?Ow=Mgqp3rIK340kxTtyLj0&s=20",
    youtube: "https://youtu.be/kmmyim553mA?si=SyM21qoFRcmrSWD9"
  },
  {
    id: "20261031-2",
    title: "불후의 명곡 - BAD, Drip",
    type: "MUSIC SHOW",
    date: "2026-10-31",
    styles: ["제복"],
    photo: "images/261031-2.jpg",
    post: "https://x.com/ATEEZofficial/status/2116520687041204732?Ob=GrTjfjE1BlCYjgScvUw&s=20",
    youtube: [
      "https://youtu.be/7CK_6HU3NDY?si=ot7WCdLzg47FBkQc",
      "https://youtu.be/5djnf2iJtY4?si=OWd0dbr2MEOIvkvC"
    ]
  },
  {
    id: "20261031-1",
    title: "쇼! 음악중심 - Drip",
    type: "MUSIC SHOW",
    date: "2026-10-31",
    styles: ["스트릿","캐주얼"],
    photo: "images/261031-1.jpg",
    post: "https://x.com/ATEEZofficial/status/2116440036153688246?I9=wzholqnAkM7XLZoJgDM&s=20",
    youtube: "https://youtu.be/SN5tdVtehno?si=S5A9zkw0wgaRyvf8"
  },
  {
    id: "20261030-1",
    title: "뮤직뱅크 - Drip",
    type: "MUSIC SHOW",
    date: "2026-10-30",
    styles: ["레더","스트릿"],
    photo: "images/261030-1.jpg",
    post: "https://x.com/ATEEZofficial/status/2116112877853778258?Dk=a9O2YADzuniJ21ucFD4&s=20",
    youtube: "https://youtu.be/xQqRuXfHSi4?si=g8H-hI6Lgo3Wpl0T"
  },
  {
    id: "20260920",
    title: "2026 Asia Top Artist Festival",
    type: "STAGE",
    date: "2026-09-20",
    styles: ["데님","캐주얼"],
    photo: "images/260920-1.jpg",
    post: "https://x.com/ATEEZofficial/status/2101665364749001055?9W=FLuH4DzOhQSCAfVFHDg&s=20",
    youtube: "https://youtu.be/4wVAMm9vFqU?si=DqGIUnd18DqeePDe"
  },
  {
    id: "20260919",
    title: "2026 TMA",
    type: "AWARDS",
    date: "2026-09-19",
    styles: ["수트"],
    photo: "images/260919-1.jpg",
    post: "https://x.com/ATEEZofficial/status/2101318179662528607?wN=wY67qF3dbx4YpLD4F7c&s=20",
    youtube: "https://youtu.be/Oac-l5J5Kcs?si=iiftwlEYLTRnnymU"
  },
  {
    id: "20260815",
    title: "İSTANBUL FESTİVALİ",
    type: "STAGE",
    date: "2026-08-15",
    styles: ["수트"],
    photo: "images/260815-1.jpg",
    post: "https://x.com/ATEEZofficial/status/2088362586693910631?M5=l3YuofsnS2WvJ08Qsxs&s=20",
    youtube: "https://youtu.be/ecsrxNNWEs8?si=ClxVobm0RMVRCTn6"
  }
];
