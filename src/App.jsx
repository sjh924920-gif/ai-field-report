import React from "react";

export default function AIFieldReportDemo() {
  const categories = [
    "포트홀",
    "불법현수막",
    "불법벽보",
    "쓰레기 무단투기",
    "배수로 막힘",
    "도로·보도 파손",
    "기타",
  ];

  const urgencyLevels = ["낮음", "보통", "높음", "긴급"];

  const [form, setForm] = React.useState({
    category: "포트홀",
    location: "",
    date: new Date().toISOString().slice(0, 10),
    reporter: "",
    department: "대야동 행정복지센터",
    status: "조치 완료",
    urgency: "보통",
    issueDetail: "",
    actionDetail: "",
    residentImpact: "보행 불편 및 안전사고 우려",
    beforeAfter: "조치 전·후 사진 첨부 예정",
  });

  const [report, setReport] = React.useState("");
  const [copied, setCopied] = React.useState(false);
  const [imageName, setImageName] = React.useState("");

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const categoryGuide = {
    "포트홀": {
      issue: "도로 일부가 파손되어 포트홀이 발생함.",
      action: "현장 확인 후 소관부서에 즉시 통보하고, 응급복구 또는 보수 요청 조치를 실시함.",
    },
    "불법현수막": {
      issue: "도로변 및 인도 구간에 불법현수막이 게시되어 도시미관 저해 및 보행 안전을 저해함.",
      action: "현장 정비반을 통해 안전조치 후 불법현수막을 철거하고 수거 내역을 관리함.",
    },
    "불법벽보": {
      issue: "전신주 및 구조물 등에 불법벽보가 부착되어 미관을 저해함.",
      action: "현장 정비를 실시하여 불법벽보를 제거하고 재부착 여부를 지속 점검함.",
    },
    "쓰레기 무단투기": {
      issue: "상습 무단투기 발생 구역으로 생활폐기물이 적치되어 악취 및 환경저해 우려가 있음.",
      action: "현장 정비 및 수거 조치를 실시하고, 계도 및 재발방지 안내를 병행함.",
    },
    "배수로 막힘": {
      issue: "배수로 내부 이물질 적치로 우천 시 배수불량이 우려됨.",
      action: "퇴적물 제거 및 배수상태를 확인하고 필요 시 추가 정비를 요청함.",
    },
    "도로·보도 파손": {
      issue: "도로 또는 보도블록 일부가 파손되어 통행 불편 및 안전사고 위험이 있음.",
      action: "위험구간을 확인하고 임시 안전조치 후 보수 요청을 실시함.",
    },
    "기타": {
      issue: "현장 이상 사항이 확인되어 점검이 필요한 상태임.",
      action: "현장 확인 후 관련 부서와 협의하여 필요한 조치를 진행함.",
    },
  };

  const fillSample = () => {
    const preset = categoryGuide[form.category];
    setForm((prev) => ({
      ...prev,
      location: prev.location || "시흥대야역 2번 출구 인근",
      reporter: prev.reporter || "홍길동",
      issueDetail: prev.issueDetail || preset.issue,
      actionDetail: prev.actionDetail || preset.action,
    }));
  };

  const generateReport = () => {
    const text =
      `□ 현장 점검 및 조치 결과 보고\n` +
      `  ○ 점검일시 : ${form.date}\n` +
      `  ○ 점검장소 : ${form.location || "[장소 입력 필요]"}\n` +
      `  ○ 점 검 자 : ${form.department}${form.reporter ? ` / ${form.reporter}` : ""}\n` +
      `  ○ 민원유형 : ${form.category}\n` +
      `  ○ 긴 급 도 : ${form.urgency}\n` +
      `  ○ 현장상황\n` +
      `    - ${form.issueDetail || "현장 상황 입력 필요"}\n` +
      `    - 주민 영향 : ${form.residentImpact || "주민 영향 입력 필요"}\n` +
      `  ○ 조치사항\n` +
      `    - ${form.actionDetail || "조치 내용 입력 필요"}\n` +
      `    - 현재 상태 : ${form.status}\n` +
      `  ○ 비고\n` +
      `    - ${form.beforeAfter || "조치 전·후 사진 첨부 예정"}\n\n` +
      `[활용 문구 예시]\n` +
      `해당 현장은 ${form.date} 기준 확인한 결과 ${form.category} 관련 사항이 발견되어 즉시 현장 확인 및 필요한 조치를 실시하였음. 향후 동일 사례 재발 방지를 위해 지속적인 예찰과 관리에 만전을 기하겠음.`;

    setReport(text);
  };

  const copyReport = async () => {
    if (!report) return;
    try {
      await navigator.clipboard.writeText(report);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {
      console.error(e);
    }
  };

  const card = "bg-white/85 backdrop-blur rounded-3xl shadow-lg border border-slate-100";
  const label = "text-sm font-semibold text-slate-700 mb-2 block";
  const input = "w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-sky-300 bg-white";

  return (
    <div style={{fontFamily: "Arial, sans-serif"}} className="min-h-screen bg-gradient-to-br from-sky-100 via-cyan-50 to-slate-100 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 shadow-sm border border-slate-100 text-sm text-slate-700">
            <span>🏛️</span>
            <span>공모전 시연용 프로토타입</span>
          </div>
          <h1 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight text-slate-900">
            AI 현장행정 도우미
          </h1>
          <p className="mt-3 text-slate-600 text-base md:text-lg max-w-3xl leading-relaxed">
            현장 사진과 기본 정보만 입력하면 점검·조치 결과 보고문을 자동 생성하는 데모입니다.
            반복적인 보고서 작성 시간을 줄이고, 문안 품질을 표준화하는 데 초점을 맞췄습니다.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 space-y-6">
            <div className={`${card} p-6 md:p-7`}>
              <div className="flex items-center justify-between gap-3 flex-wrap mb-5">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">입력 정보</h2>
                  <p className="text-sm text-slate-500 mt-1">민원 유형, 위치, 조치 내역 등을 입력하세요.</p>
                </div>
                <button
                  onClick={fillSample}
                  className="rounded-2xl px-4 py-2 bg-slate-900 text-white text-sm font-medium shadow hover:opacity-90"
                >
                  샘플 자동입력
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className={label}>민원 유형</label>
                  <select className={input} value={form.category} onChange={(e) => handleChange("category", e.target.value)}>
                    {categories.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={label}>긴급도</label>
                  <select className={input} value={form.urgency} onChange={(e) => handleChange("urgency", e.target.value)}>
                    {urgencyLevels.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={label}>점검일자</label>
                  <input className={input} type="date" value={form.date} onChange={(e) => handleChange("date", e.target.value)} />
                </div>
                <div>
                  <label className={label}>현재 상태</label>
                  <input className={input} value={form.status} onChange={(e) => handleChange("status", e.target.value)} placeholder="예: 조치 완료 / 조치 진행중" />
                </div>
                <div className="md:col-span-2">
                  <label className={label}>장소</label>
                  <input className={input} value={form.location} onChange={(e) => handleChange("location", e.target.value)} placeholder="예: 시흥대야역 2번 출구 인근" />
                </div>
                <div>
                  <label className={label}>부서명</label>
                  <input className={input} value={form.department} onChange={(e) => handleChange("department", e.target.value)} />
                </div>
                <div>
                  <label className={label}>점검자</label>
                  <input className={input} value={form.reporter} onChange={(e) => handleChange("reporter", e.target.value)} placeholder="성명 입력" />
                </div>
                <div className="md:col-span-2">
                  <label className={label}>현장 상황</label>
                  <textarea className={`${input} min-h-28`} value={form.issueDetail} onChange={(e) => handleChange("issueDetail", e.target.value)} placeholder="예: 도로 일부가 파손되어 보행 및 차량 통행에 위험이 있음" />
                </div>
                <div className="md:col-span-2">
                  <label className={label}>조치 내용</label>
                  <textarea className={`${input} min-h-28`} value={form.actionDetail} onChange={(e) => handleChange("actionDetail", e.target.value)} placeholder="예: 현장 안전조치 후 소관부서 통보 및 보수 요청" />
                </div>
                <div>
                  <label className={label}>주민 영향</label>
                  <input className={input} value={form.residentImpact} onChange={(e) => handleChange("residentImpact", e.target.value)} />
                </div>
                <div>
                  <label className={label}>비고</label>
                  <input className={input} value={form.beforeAfter} onChange={(e) => handleChange("beforeAfter", e.target.value)} />
                </div>
              </div>
            </div>

            <div className={`${card} p-6 md:p-7`}>
              <h2 className="text-xl font-bold text-slate-900 mb-4">현장 사진</h2>
              <div className="border-2 border-dashed border-slate-200 rounded-3xl p-6 bg-slate-50 text-center">
                <div className="text-5xl mb-3">📷</div>
                <p className="text-slate-700 font-medium">사진 업로드 시연 영역</p>
                <p className="text-sm text-slate-500 mt-1">실서비스에서는 사진 분석, 위치 추출, 전·후 비교 기능과 연계 가능</p>
                <label className="inline-flex mt-4 cursor-pointer items-center rounded-2xl bg-white border border-slate-200 px-4 py-2 shadow-sm text-sm font-medium text-slate-700 hover:bg-slate-100">
                  이미지 선택
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => setImageName(e.target.files?.[0]?.name || "")}
                  />
                </label>
                {imageName && <p className="mt-3 text-sm text-emerald-700 font-medium">선택 파일: {imageName}</p>}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className={`${card} p-6 md:p-7`}>
              <h2 className="text-xl font-bold text-slate-900">자동 생성 결과</h2>
              <p className="text-sm text-slate-500 mt-1">버튼 클릭 시 표준 보고문이 생성됩니다.</p>

              <div className="mt-5 flex gap-3">
                <button
                  onClick={generateReport}
                  className="flex-1 rounded-2xl px-4 py-3 bg-sky-500 text-white font-semibold shadow hover:opacity-90"
                >
                  보고문 생성
                </button>
                <button
                  onClick={copyReport}
                  className="rounded-2xl px-4 py-3 bg-white border border-slate-200 text-slate-700 font-semibold shadow-sm hover:bg-slate-50"
                >
                  복사
                </button>
              </div>
              {copied && <p className="text-sm text-emerald-600 mt-3">복사되었습니다.</p>}

              <textarea
                className="mt-5 w-full min-h-[420px] rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-800 outline-none"
                value={report}
                readOnly
                placeholder="생성된 보고문이 이곳에 표시됩니다."
              />
            </div>

            <div className={`${card} p-6 md:p-7`}>
              <h2 className="text-xl font-bold text-slate-900 mb-4">기대 효과</h2>
              <div className="grid gap-3">
                {[
                  ["작성시간 단축", "20분 → 3분"],
                  ["문안 표준화", "신규 직원도 동일 품질"],
                  ["행정 확산성", "포트홀·현수막·무단투기 공통 활용"],
                  ["기록 관리", "사진·위치·조치사항 통합"],
                ].map(([title, desc]) => (
                  <div key={title} className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
                    <div className="text-sm text-slate-500">{title}</div>
                    <div className="text-lg font-bold text-slate-900 mt-1">{desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-700 text-white p-6 shadow-xl">
              <div className="text-sm text-slate-200">발표용 한 줄</div>
              <div className="mt-2 text-2xl font-bold leading-tight">
                “현장에서 사진과 기본 정보만 입력하면 보고서가 3분 안에 완성됩니다.”
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}