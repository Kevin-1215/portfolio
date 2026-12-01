import { sitePath } from "@/lib/client";

export default function FitnessArtwork() {
  return <div className="project-art fitness-art">
    <div className="fitness-art-copy"><span className="fitness-art-brand">FORM</span><strong>重訓紀錄<br />飲食追蹤</strong><span className="fitness-art-note">會員資料・3D 動作教學</span></div>
    <div className="fitness-art-screen"><img src={sitePath("/images/form-movement-guide.png")} alt="FORM 手機版的鳥狗式 3D 動作拆解畫面" width="390" height="844" loading="lazy" /></div>
  </div>;
}
