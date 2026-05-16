
import React, { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";

const STORAGE_KEY = "routelog_mvp_trips_v3";

const warningTags = [
  "1인식사가능",
  "1인식사어려움",
  "카드가능",
  "카드불가",
  "현금필요",
  "웨이팅있음",
  "브레이크타임",
  "월요일휴무",
  "오르막많음",
  "사진맛집",
  "대중교통편함",
  "주차가능",
];

const sampleTrips = [
  {
    id: "trip_chuncheon_001",
    title: "춘천 당일치기 뚜벅이 코스",
    region: "춘천",
    date: "2026-05-17",
    description:
      "춘천역에서 시작해 소양강, 닭갈비골목, 공지천, 강대후문까지 이어지는 실제 이동형 코스",
    tags: ["춘천", "뚜벅이", "당일치기", "혼자여행"],
    likes: 128,
    saves: 42,
    views: 1240,
    completions: 17,
    comments: [
      {
        id: "c1",
        user: "local_traveler",
        text: "닭갈비골목은 점심 피크 시간 피하면 훨씬 편해요.",
        tag: "웨이팅있음",
      },
      {
        id: "c2",
        user: "solo_daytrip",
        text: "공지천 노을 시간대가 진짜 좋았습니다.",
        tag: "사진맛집",
      },
    ],
    logs: [
      {
        id: "log_001",
        placeName: "춘천역",
        time: "10:20",
        memo: "여행 시작. 역 앞에서 이동하기 편함.",
        tags: ["출발지", "교통"],
        warnings: ["대중교통편함"],
        mediaType: "photo",
        mediaEmoji: "🚉",
        mediaUrl: "",
        lat: 37.884,
        lng: 127.717,
      },
      {
        id: "log_002",
        placeName: "소양강 스카이워크",
        time: "11:05",
        memo: "바람이 강하지만 사진 찍기 좋음. 오전 방문 추천.",
        tags: ["사진", "산책"],
        warnings: ["사진맛집"],
        mediaType: "video",
        mediaEmoji: "🌉",
        mediaUrl: "",
        lat: 37.889,
        lng: 127.722,
      },
      {
        id: "log_003",
        placeName: "명동닭갈비골목",
        time: "12:35",
        memo: "점심 시간대 웨이팅 있음. 혼자 식사는 가게별로 차이 큼.",
        tags: ["맛집", "점심"],
        warnings: ["웨이팅있음", "1인식사가능"],
        mediaType: "video",
        mediaEmoji: "🍗",
        mediaUrl: "",
        lat: 37.88,
        lng: 127.727,
      },
      {
        id: "log_004",
        placeName: "육림고개",
        time: "14:10",
        memo: "골목 분위기 좋고 카페 들르기 좋음.",
        tags: ["카페", "골목"],
        warnings: ["오르막많음"],
        mediaType: "photo",
        mediaEmoji: "☕",
        mediaUrl: "",
        lat: 37.875,
        lng: 127.727,
      },
      {
        id: "log_005",
        placeName: "공지천",
        time: "16:20",
        memo: "산책하기 좋고 노을 시간대 추천.",
        tags: ["산책", "노을"],
        warnings: ["사진맛집"],
        mediaType: "video",
        mediaEmoji: "🌅",
        mediaUrl: "",
        lat: 37.872,
        lng: 127.71,
      },
      {
        id: "log_006",
        placeName: "강대후문",
        time: "18:40",
        memo: "저녁, 카페, 술집 선택지가 많음. 대학가 분위기.",
        tags: ["저녁", "대학가"],
        warnings: ["카드가능"],
        mediaType: "photo",
        mediaEmoji: "🍻",
        mediaUrl: "",
        lat: 37.868,
        lng: 127.744,
      },
    ],
  },
  {
    id: "trip_busan_001",
    title: "부산 시장+감천문화 코스",
    region: "부산",
    date: "2026-05-10",
    description:
      "자갈치시장, 국제시장, 감천문화마을, 송도, 깡통시장을 묶은 도보+대중교통 코스",
    tags: ["부산", "시장여행", "사진", "뚜벅이"],
    likes: 92,
    saves: 31,
    views: 820,
    completions: 9,
    comments: [
      {
        id: "c3",
        user: "marketlover",
        text: "감천문화마을은 편한 신발 필수입니다.",
        tag: "오르막많음",
      },
    ],
    logs: [
      {
        id: "b1",
        placeName: "자갈치시장",
        time: "10:00",
        memo: "아침에 활기 있음.",
        tags: ["시장", "먹거리"],
        warnings: ["카드가능"],
        mediaType: "video",
        mediaEmoji: "🐟",
        mediaUrl: "",
        lat: 35.097,
        lng: 129.03,
      },
      {
        id: "b2",
        placeName: "국제시장",
        time: "11:20",
        memo: "구경할 거리 많음.",
        tags: ["쇼핑", "시장"],
        warnings: ["현금필요"],
        mediaType: "photo",
        mediaEmoji: "🛍️",
        mediaUrl: "",
        lat: 35.101,
        lng: 129.028,
      },
      {
        id: "b3",
        placeName: "감천문화마을",
        time: "14:00",
        memo: "사진은 좋지만 오르막 많음.",
        tags: ["사진", "마을"],
        warnings: ["오르막많음", "사진맛집"],
        mediaType: "video",
        mediaEmoji: "🏘️",
        mediaUrl: "",
        lat: 35.097,
        lng: 129.01,
      },
      {
        id: "b4",
        placeName: "송도",
        time: "17:10",
        memo: "바다 보며 쉬기 좋음.",
        tags: ["바다", "산책"],
        warnings: ["사진맛집"],
        mediaType: "video",
        mediaEmoji: "🌊",
        mediaUrl: "",
        lat: 35.075,
        lng: 129.018,
      },
      {
        id: "b5",
        placeName: "부평깡통시장",
        time: "20:00",
        memo: "야시장 분위기 좋음.",
        tags: ["야시장", "먹거리"],
        warnings: ["웨이팅있음"],
        mediaType: "photo",
        mediaEmoji: "🍢",
        mediaUrl: "",
        lat: 35.1,
        lng: 129.026,
      },
    ],
  },
];

function nowTime() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function score(trip) {
  return trip.likes + trip.saves * 2 + trip.completions * 4 + trip.comments.length * 3;
}

function MediaThumb({ log, large = false }) {
  const cls = large ? "media-thumb large" : "media-thumb";
  if (log.mediaUrl && log.mediaType === "video") {
    return <video src={log.mediaUrl} className={cls} muted playsInline />;
  }
  if (log.mediaUrl && log.mediaType === "photo") {
    return <img src={log.mediaUrl} className={cls} alt={log.placeName} />;
  }
  return <div className={`${cls} emoji`}>{log.mediaEmoji || "📍"}</div>;
}

function Header({ setTab }) {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="logo">⌁</div>
        <div>
          <h1>루트로그</h1>
          <p>기록이 코스가 되는 여행 SNS</p>
        </div>
      </div>
      <button className="small-btn dark" onClick={() => setTab("record")}>
        기록
      </button>
    </header>
  );
}

function BottomNav({ tab, setTab }) {
  const items = [
    ["home", "홈", "⌂"],
    ["explore", "탐색", "⌕"],
    ["record", "기록", "+"],
    ["course", "코스", "⇢"],
    ["share", "공유", "↗"],
  ];
  return (
    <nav className="bottom-nav">
      {items.map(([id, label, icon]) => (
        <button key={id} onClick={() => setTab(id)} className={tab === id ? "active" : ""}>
          <span>{icon}</span>
          <b>{label}</b>
        </button>
      ))}
    </nav>
  );
}

function NewTripModal({ open, onClose, onCreate }) {
  const [title, setTitle] = useState("춘천 로컬 여행 코스");
  const [region, setRegion] = useState("춘천");
  const [date, setDate] = useState("2026-05-17");
  const [tags, setTags] = useState("춘천,뚜벅이,당일치기");

  if (!open) return null;

  function create() {
    const trip = {
      id: `trip_${Date.now()}`,
      title: title || "새 여행 코스",
      region: region || "지역 미정",
      date,
      description: "여행 중 남긴 짧은 기록으로 자동 완성되는 새 코스입니다.",
      tags: tags.split(",").map((v) => v.trim()).filter(Boolean),
      likes: 0,
      saves: 0,
      views: 0,
      completions: 0,
      comments: [],
      logs: [],
    };
    onCreate(trip);
    onClose();
  }

  return (
    <div className="modal-bg">
      <div className="modal">
        <div className="modal-head">
          <h2>새 여행 만들기</h2>
          <button onClick={onClose}>×</button>
        </div>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="여행 제목" />
        <input value={region} onChange={(e) => setRegion(e.target.value)} placeholder="지역" />
        <input value={date} onChange={(e) => setDate(e.target.value)} placeholder="날짜" />
        <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="태그, 쉼표로 구분" />
        <button className="primary-btn" onClick={create}>
          여행 시작하기
        </button>
      </div>
    </div>
  );
}

function TripCard({ trip, setTab, setSelected }) {
  const route = trip.logs.length ? trip.logs.map((l) => l.placeName).join(" → ") : "아직 기록이 없습니다.";
  return (
    <section className="trip-card">
      <div className="trip-hero">
        <span>#{trip.region}</span>
        <em>{trip.date}</em>
        <h2>{trip.title}</h2>
        <p>{trip.description}</p>
      </div>
      <div className="trip-body">
        <p className="route-line">{route}</p>
        <div className="chips">{trip.tags.map((t) => <span key={t}>#{t}</span>)}</div>
        <div className="stats">
          <span>♥ {trip.likes}</span>
          <span>저장 {trip.saves}</span>
          <span>완주 {trip.completions}</span>
          <span>점수 {score(trip)}</span>
        </div>
        <button className="primary-btn" onClick={() => { setSelected(trip.id); setTab("course"); }}>
          코스 보기
        </button>
      </div>
    </section>
  );
}

function Home({ trips, setTab, setSelected, openNewTrip }) {
  const top = [...trips].sort((a, b) => score(b) - score(a))[0];
  return (
    <main className="screen">
      <section className="info-box">
        <div className="info-icon">✦</div>
        <div>
          <h2>짧게 찍으면 코스가 됩니다</h2>
          <p>여행 중 남긴 사진·영상·메모를 시간순으로 정리하고, 지도·태그·공유 카드로 보여줍니다.</p>
        </div>
      </section>

      {top && (
        <section className="black-box">
          <p>🏆 지자체 추천 후보 코스</p>
          <h2>{top.title}</h2>
          <span>좋아요·저장·완주·댓글 합산 권장점수 {score(top)}점</span>
        </section>
      )}

      <div className="section-head">
        <h3>내 여행</h3>
        <button className="small-btn" onClick={openNewTrip}>+ 새 여행</button>
      </div>

      {trips.map((trip) => (
        <TripCard key={trip.id} trip={trip} setTab={setTab} setSelected={setSelected} />
      ))}
    </main>
  );
}

function Explore({ trips, setTab, setSelected }) {
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("feed");
  const allTags = Array.from(new Set(trips.flatMap((t) => t.tags)));
  const filtered = trips
    .filter((trip) =>
      `${trip.title} ${trip.region} ${trip.tags.join(" ")} ${trip.logs.map((l) => l.placeName).join(" ")}`
        .includes(query)
    )
    .sort((a, b) => score(b) - score(a));

  return (
    <main className="screen">
      <section className="search-box">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="지역, 태그, 장소 검색" />
        <div className="chips">
          {allTags.map((tag) => <button key={tag} onClick={() => setQuery(tag)}>#{tag}</button>)}
        </div>
      </section>

      <div className="switch">
        <button className={mode === "feed" ? "on" : ""} onClick={() => setMode("feed")}>피드</button>
        <button className={mode === "map" ? "on" : ""} onClick={() => setMode("map")}>지도</button>
      </div>

      {mode === "map" ? (
        <section className="map-box">
          <h3>지도에서 코스 보기</h3>
          <div className="mock-map">
            {filtered.slice(0, 2).map((trip, tripIndex) =>
              trip.logs.slice(0, 6).map((log, i) => (
                <button
                  key={`${trip.id}_${log.id}`}
                  className="map-pin"
                  style={{ left: `${15 + i * 12 + tripIndex * 4}%`, top: `${18 + ((i * 14 + tripIndex * 20) % 62)}%` }}
                  onClick={() => { setSelected(trip.id); setTab("course"); }}
                >
                  {i + 1} {log.mediaEmoji}
                </button>
              ))
            )}
            <div className="map-caption">
              실제 개발에서는 카카오맵/네이버지도 API에 위치 좌표를 연결해 코스 핀과 이동선을 표시합니다.
            </div>
          </div>
        </section>
      ) : (
        <section className="feed-list">
          {filtered.map((trip) => (
            <button key={trip.id} className="feed-card" onClick={() => { setSelected(trip.id); setTab("course"); }}>
              <div className="feed-media">{trip.logs.slice(0, 4).map((l) => l.mediaEmoji).join(" ") || "📍"}</div>
              <small>📍 {trip.region} · {trip.logs.length}개 장소</small>
              <h3>{trip.title}</h3>
              <p>{trip.logs.map((l) => l.placeName).join(" → ") || "아직 기록 없음"}</p>
              <div className="feed-stats">
                <span>♥ {trip.likes}</span>
                <span>저장 {trip.saves}</span>
                <span>완주 {trip.completions}</span>
                <span>점수 {score(trip)}</span>
              </div>
            </button>
          ))}
        </section>
      )}
    </main>
  );
}

function Record({ trips, setTrips, selectedId }) {
  const trip = trips.find((t) => t.id === selectedId) || trips[0];

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);

  const [placeName, setPlaceName] = useState("");
  const [memo, setMemo] = useState("");
  const [tags, setTags] = useState(`${trip.region},뚜벅이`);
  const [selectedWarnings, setSelectedWarnings] = useState([]);
  const [mediaEmoji, setMediaEmoji] = useState("📍");
  const [captureMode, setCaptureMode] = useState("video");
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraStatus, setCameraStatus] = useState("촬영 전");
  const [locationStatus, setLocationStatus] = useState("위치 미저장");
  const [coords, setCoords] = useState(null);
  const [mediaUrl, setMediaUrl] = useState("");

  useEffect(() => {
    return () => {
      if (streamRef.current) streamRef.current.getTracks().forEach((track) => track.stop());
    };
  }, []);

  async function openCamera() {
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        setCameraStatus("이 브라우저에서는 카메라를 지원하지 않습니다");
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      streamRef.current = stream;
      setCameraOpen(true);
      setCameraStatus("카메라 준비됨");
      setTimeout(() => {
        if (videoRef.current) videoRef.current.srcObject = stream;
      }, 50);
    } catch {
      setCameraStatus("카메라 권한이 필요합니다");
    }
  }

  function capturePhoto() {
    try {
      const video = videoRef.current;
      if (!video) {
        setCameraStatus("카메라를 먼저 열어주세요");
        return;
      }
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth || 720;
      canvas.height = video.videoHeight || 1280;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      setMediaUrl(canvas.toDataURL("image/png"));
      setCameraStatus("사진 저장됨");
    } catch {
      setCameraStatus("사진 저장 실패");
    }
  }

  function recordShortVideo() {
    try {
      if (!streamRef.current) {
        setCameraStatus("카메라를 먼저 열어주세요");
        return;
      }
      chunksRef.current = [];
      const recorder = new MediaRecorder(streamRef.current);
      recorderRef.current = recorder;
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        setMediaUrl(url);
        setCameraStatus("3초 영상 저장됨");
      };
      recorder.start();
      setCameraStatus("3초 영상 녹화 중...");
      setTimeout(() => {
        if (recorder.state !== "inactive") recorder.stop();
      }, 3000);
    } catch {
      setCameraStatus("영상 녹화 실패");
    }
  }

  function captureMedia() {
    if (captureMode === "video") recordShortVideo();
    else capturePhoto();
  }

  function getLocation() {
    if (!navigator.geolocation) {
      setLocationStatus("이 브라우저에서는 위치 기능을 지원하지 않습니다");
      return;
    }
    setLocationStatus("현재 위치 확인 중...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next = {
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6)),
        };
        setCoords(next);
        setLocationStatus(`현재 위치 저장됨 · ${next.lat}, ${next.lng}`);
      },
      () => setLocationStatus("위치 권한이 필요합니다"),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  function toggleWarning(tag) {
    setSelectedWarnings((prev) =>
      prev.includes(tag) ? prev.filter((v) => v !== tag) : [...prev, tag]
    );
  }

  function addLog() {
    if (!placeName.trim()) return;

    const fallbackLat = 37.88 + Math.random() * 0.02;
    const log = {
      id: `log_${Date.now()}`,
      placeName: placeName.trim(),
      time: nowTime(),
      memo: memo.trim() || "현장에서 남긴 짧은 기록",
      tags: tags.split(",").map((v) => v.trim()).filter(Boolean),
      warnings: selectedWarnings,
      mediaType: captureMode,
      mediaEmoji,
      mediaUrl,
      lat: coords?.lat || Number(fallbackLat.toFixed(4)),
      lng: coords?.lng || Number((127.72 + Math.random() * 0.03).toFixed(4)),
    };

    setTrips((prev) =>
      prev.map((t) => (t.id === trip.id ? { ...t, logs: [...t.logs, log] } : t))
    );

    setPlaceName("");
    setMemo("");
    setSelectedWarnings([]);
    setMediaEmoji("📍");
    setCameraStatus("촬영 전");
    setLocationStatus("위치 미저장");
    setCoords(null);
    setMediaUrl("");
  }

  return (
    <main className="screen">
      <section className="black-box">
        <p>현재 여행</p>
        <h2>{trip.title}</h2>
        <span>카메라로 짧게 남기고, 시간·위치·메모를 코스로 정리합니다.</span>
      </section>

      <section className="record-card">
        <div className="mode-grid">
          <button className={captureMode === "video" ? "active" : ""} onClick={() => setCaptureMode("video")}>
            🎥 짧은 영상
          </button>
          <button className={captureMode === "photo" ? "active" : ""} onClick={() => setCaptureMode("photo")}>
            🖼️ 사진
          </button>
        </div>

        <div className="camera-box">
          {cameraOpen ? (
            <video ref={videoRef} autoPlay muted playsInline className="camera-preview" />
          ) : mediaUrl ? (
            captureMode === "video" ? (
              <video src={mediaUrl} controls className="camera-preview" />
            ) : (
              <img src={mediaUrl} alt="captured" className="camera-preview" />
            )
          ) : (
            <div className="camera-placeholder">
              <div>📷</div>
              <p>카메라를 열어 순간을 기록하세요</p>
            </div>
          )}
        </div>

        <div className="camera-actions">
          <button onClick={openCamera}>📷 카메라</button>
          <button onClick={captureMedia}>{captureMode === "video" ? "⏺️ 3초 촬영" : "📸 사진 촬영"}</button>
          <button onClick={getLocation}>📍 위치</button>
        </div>

        <div className="status">
          <p>촬영: {cameraStatus}</p>
          <p>위치: {locationStatus}</p>
        </div>

        <label>대표 장면 아이콘</label>
        <div className="emoji-grid">
          {["📍", "🚉", "🌉", "🍜", "☕", "🌅", "🍻", "🏛️", "🏖️", "🛍️", "🌲", "🎞️"].map((e) => (
            <button key={e} className={mediaEmoji === e ? "picked" : ""} onClick={() => setMediaEmoji(e)}>{e}</button>
          ))}
        </div>

        <input value={placeName} onChange={(e) => setPlaceName(e.target.value)} placeholder="장소명 예: 공지천" />
        <textarea value={memo} onChange={(e) => setMemo(e.target.value)} placeholder="한 줄 메모 예: 산책하기 좋고 노을 시간 추천" />
        <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="태그, 쉼표로 구분" />

        <label>주의사항 태그</label>
        <div className="chips warning-chips">
          {warningTags.map((tag) => (
            <button key={tag} className={selectedWarnings.includes(tag) ? "selected" : ""} onClick={() => toggleWarning(tag)}>
              {tag}
            </button>
          ))}
        </div>

        <button className="primary-btn wide" onClick={addLog}>+ 순간 기록 추가</button>
      </section>
    </main>
  );
}

function Course({ trips, setTrips, selectedId }) {
  const trip = trips.find((t) => t.id === selectedId) || trips[0];
  const logs = useMemo(() => [...trip.logs].sort((a, b) => a.time.localeCompare(b.time)), [trip.logs]);
  const [open, setOpen] = useState(true);
  const [comment, setComment] = useState("");
  const [commentTag, setCommentTag] = useState("사진맛집");

  function update(patch) {
    setTrips((prev) => prev.map((t) => (t.id === trip.id ? { ...t, ...patch } : t)));
  }

  function addComment() {
    if (!comment.trim()) return;
    update({
      comments: [
        ...trip.comments,
        { id: `c_${Date.now()}`, user: "visitor", text: comment.trim(), tag: commentTag },
      ],
    });
    setComment("");
  }

  return (
    <main className="screen">
      <section className="course-hero">
        <div className="highlight-row">
          {logs.slice(0, 5).map((log) => <MediaThumb key={log.id} log={log} large />)}
          {!logs.length && <div className="media-thumb large emoji">📍</div>}
        </div>
        <small>📍 {trip.region} · {logs[0]?.time || "--:--"} - {logs.at(-1)?.time || "--:--"}</small>
        <h2>{trip.title}</h2>
        <p>{trip.description}</p>
        <div className="chips">{trip.tags.map((t) => <span key={t}>#{t}</span>)}</div>
        <div className="action-grid">
          <button onClick={() => update({ likes: trip.likes + 1 })}>♥ {trip.likes}</button>
          <button onClick={() => update({ saves: trip.saves + 1 })}>저장 {trip.saves}</button>
          <button onClick={() => update({ completions: trip.completions + 1 })}>완주</button>
          <button>공유</button>
        </div>
      </section>

      <section className="mini-stats">
        <div><b>{trip.views}</b><span>조회</span></div>
        <div><b>{trip.completions}</b><span>완주</span></div>
        <div><b>{score(trip)}</b><span>권장점수</span></div>
      </section>

      <section className="white-card">
        <h3>지도형 코스 요약</h3>
        <p className="route-line">{logs.map((l, i) => `${i + 1}. ${l.placeName}`).join(" → ") || "기록 없음"}</p>
      </section>

      <section className="white-card">
        <button className="fold" onClick={() => setOpen(!open)}>
          <h3>시간순 여행 로그</h3>
          <span>{open ? "⌃" : "⌄"}</span>
        </button>

        {open && (
          <div className="timeline">
            {logs.map((log, i) => (
              <article className="log-card" key={log.id}>
                <div className="log-no">{i + 1}</div>
                <MediaThumb log={log} />
                <div className="log-content">
                  <small>{log.time} · {log.mediaType === "video" ? "영상" : "사진"}</small>
                  <h4>{log.placeName}</h4>
                  <p>{log.memo}</p>
                  <div className="chips">{log.tags.map((t) => <span key={t}>#{t}</span>)}</div>
                  <div className="chips warnings">{log.warnings.map((w) => <span key={w}>⚠ {w}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="white-card">
        <h3>후기·주의사항 보완</h3>
        {trip.comments.map((c) => (
          <div className="comment" key={c.id}>
            <div><b>@{c.user}</b><span>{c.tag}</span></div>
            <p>{c.text}</p>
          </div>
        ))}
        <div className="comment-form">
          <select value={commentTag} onChange={(e) => setCommentTag(e.target.value)}>
            {warningTags.map((tag) => <option key={tag}>{tag}</option>)}
          </select>
          <input value={comment} onChange={(e) => setComment(e.target.value)} placeholder="정보 추가" />
        </div>
        <button className="primary-btn wide" onClick={addComment}>코멘트 추가</button>
      </section>
    </main>
  );
}

function Share({ trips, selectedId }) {
  const trip = trips.find((t) => t.id === selectedId) || trips[0];
  const logs = [...trip.logs].sort((a, b) => a.time.localeCompare(b.time));

  return (
    <main className="screen">
      <section className="center-title">
        <h2>스토리 공유 카드</h2>
        <p>캡처해서 인스타 스토리나 카톡에 공유하는 1차 MVP 형태입니다.</p>
      </section>

      <section className="story-card">
        <div className="story-top"><span>ROUTELOG</span><span>#{trip.region}</span></div>
        <p>오늘의 여행 코스</p>
        <h2>{trip.title}</h2>
        <div className="story-grid">
          {logs.slice(0, 6).map((log) => <MediaThumb key={log.id} log={log} />)}
        </div>
        <div className="story-route">
          {logs.slice(0, 6).map((log, i) => (
            <div key={log.id}>
              <b>{i + 1}</b>
              <span>{log.placeName}</span>
              <em>{log.time}</em>
            </div>
          ))}
        </div>
        <div className="story-bottom">
          좋아요 {trip.likes} · 저장 {trip.saves} · 완주 {trip.completions} · 권장점수 {score(trip)}
          <br />
          {trip.tags.map((t) => `#${t}`).join(" ")}
        </div>
      </section>
    </main>
  );
}

export default function App() {
  const [trips, setTrips] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : sampleTrips;
    } catch {
      return sampleTrips;
    }
  });

  const [selectedId, setSelectedId] = useState(trips[0]?.id || sampleTrips[0].id);
  const [tab, setTab] = useState("home");
  const [newOpen, setNewOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
  }, [trips]);

  function createTrip(trip) {
    setTrips((prev) => [trip, ...prev]);
    setSelectedId(trip.id);
    setTab("record");
  }

  return (
    <div className="app">
      <Header setTab={setTab} />

      {tab === "home" && (
        <Home
          trips={trips}
          setTab={setTab}
          setSelected={setSelectedId}
          openNewTrip={() => setNewOpen(true)}
        />
      )}
      {tab === "explore" && <Explore trips={trips} setTab={setTab} setSelected={setSelectedId} />}
      {tab === "record" && <Record trips={trips} setTrips={setTrips} selectedId={selectedId} />}
      {tab === "course" && <Course trips={trips} setTrips={setTrips} selectedId={selectedId} />}
      {tab === "share" && <Share trips={trips} selectedId={selectedId} />}

      <BottomNav tab={tab} setTab={setTab} />
      <NewTripModal open={newOpen} onClose={() => setNewOpen(false)} onCreate={createTrip} />
    </div>
  );
}
