import { useState } from 'react'
import './App.css'

const SAMPLE_ANALYSES = {
  '인간관계': {
    summary: '가까운 사람과의 갈등에서 비롯된 고민으로, 상호 간의 기대 차이와 소통 방식의 불일치가 핵심입니다.',
    userPerspective: '당신은 상대방이 자신의 감정이나 노력을 충분히 알아주지 않는다고 느끼고 있습니다. 더 많은 공감과 인정을 기대하지만 그것이 충족되지 않아 답답함을 느끼고 있습니다.',
    otherPerspective: '상대방은 자신 나름대로 최선을 다하고 있다고 생각할 수 있습니다. 표현 방식이 다를 뿐, 관계를 소중히 여기고 있을 가능성이 높습니다.',
    blindSpot: '우리는 종종 상대방이 우리와 같은 방식으로 배려를 표현해야 한다고 기대합니다. 사람마다 감정을 표현하는 방식은 다르며, 이 차이를 인식하지 못하면 불필요한 갈등이 생깁니다.',
    insight: '이 갈등의 본질은 서로의 "감정 표현 언어"가 다르다는 데 있습니다. 상대를 바꾸려 하기보다, 서로의 언어를 배우는 것이 장기적인 해결책입니다.',
    mission: '오늘 상대방에게 "나는 이런 방식으로 표현되면 더 잘 느낄 수 있어"라고 구체적으로, 비난 없이 전달해보세요. 그리고 상대방은 어떤 방식을 선호하는지 물어보세요.',
  },
  '직장': {
    summary: '직장 내 역할과 기대, 또는 인간관계에서 오는 스트레스와 갈등이 핵심입니다.',
    userPerspective: '당신은 자신의 노력이 충분히 인정받지 못하거나 불공정한 상황에 처해 있다고 느끼고 있습니다. 더 나은 환경과 공정한 평가를 원하고 있습니다.',
    otherPerspective: '조직은 개인보다 더 많은 변수와 압박 속에서 운영됩니다. 상사나 동료들도 자신만의 제약 속에서 최선을 다하고 있을 수 있습니다.',
    blindSpot: '직장 불만은 종종 "통제 가능한 것"과 "통제 불가능한 것"을 구분하지 못할 때 커집니다. 바꿀 수 없는 것에 에너지를 쏟는 패턴이 있지는 않은지 살펴보세요.',
    insight: '직장 문제의 핵심은 대부분 "기대 관리"와 "명확한 소통"에 있습니다. 내가 원하는 것을 명확히 하고 그것을 적절한 방식으로 표현할 때 상황이 달라집니다.',
    mission: '이번 주 안에 현재 상황에서 내가 바꿀 수 있는 한 가지를 찾아 실행해보세요. 바꿀 수 없는 것은 수용하거나, 더 나은 환경을 찾는 결정을 내려보세요.',
  },
  '진로': {
    summary: '미래의 방향성에 대한 불확실성과 자신의 진정한 가치와 역량에 대한 의문이 핵심입니다.',
    userPerspective: '당신은 지금 무엇을 해야 할지, 어느 방향으로 나아가야 할지 명확하지 않아 불안함을 느끼고 있습니다. 더 확실한 방향과 목표를 원하고 있습니다.',
    otherPerspective: '주변에서 보는 당신은 이미 많은 것을 해왔고 충분한 역량을 갖추고 있을 수 있습니다. 하지만 당신 스스로는 그것을 인식하기 어려울 때가 많습니다.',
    blindSpot: '진로 불안은 종종 "완벽한 답"을 찾으려는 완벽주의에서 옵니다. 진로는 한 번에 결정되는 것이 아니라 작은 실험과 경험을 통해 점진적으로 발견됩니다.',
    insight: '당신이 찾는 "확실한 길"은 먼저 행동하지 않으면 나타나지 않습니다. 방향은 생각하면서 찾는 것이 아니라, 움직이면서 찾는 것입니다.',
    mission: '지금 가장 관심 있는 분야에서 딱 한 가지 작은 행동을 해보세요. 책 한 권 읽기, 관련 일을 하는 사람과 대화하기, 또는 1시간 동안 해당 분야를 직접 경험해보기.',
  },
  '자기관리': {
    summary: '자신에 대한 기대와 현실 사이의 간극, 그리고 지속적인 자기 개선에 대한 압박이 핵심입니다.',
    userPerspective: '당신은 더 나은 자신이 되고 싶지만 의지력이나 일관성이 부족하다고 느끼며 자책하고 있습니다. 변화하고 싶지만 어디서부터 시작해야 할지 모르는 상태입니다.',
    otherPerspective: '외부에서 보면 당신은 이미 자기 자신에 대해 충분히 인식하고 성장하려는 의지가 있는 사람입니다. 많은 사람들이 이 단계조차 도달하지 못합니다.',
    blindSpot: '자기관리 실패의 가장 큰 원인은 목표를 너무 크게 잡는 것입니다. "작은 성공"의 연속이 지속 가능한 변화를 만드는데, 우리는 종종 이를 간과합니다.',
    insight: '지속 가능한 자기관리는 의지력이 아니라 환경 설계에서 옵니다. 원하는 행동을 "쉽게" 만들고, 원하지 않는 행동을 "어렵게" 만드는 것이 핵심입니다.',
    mission: '오늘 딱 한 가지 습관을 시작하되, 2분 안에 완료할 수 있는 것으로 선택하세요. 크기가 아니라 일관성이 중요합니다. 21일 동안 매일 이것만 지켜보세요.',
  },
}

const RESULT_SECTIONS = [
  { key: 'summary',          title: '상황 요약',      icon: '📋', color: 'blue' },
  { key: 'userPerspective',  title: '나의 관점',      icon: '🧠', color: 'purple' },
  { key: 'otherPerspective', title: '상대방 관점',    icon: '👥', color: 'green' },
  { key: 'blindSpot',        title: '사고의 맹점',    icon: '⚠️', color: 'orange' },
  { key: 'insight',          title: '핵심 인사이트',  icon: '💡', color: 'yellow' },
  { key: 'mission',          title: '행동 미션',      icon: '🎯', color: 'red' },
]

export default function App() {
  const [screen, setScreen] = useState('input')
  const [concern, setConcern] = useState('')
  const [category, setCategory] = useState('')
  const [analysis, setAnalysis] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleAnalyze = () => {
    if (!concern.trim()) return
    setIsLoading(true)
    setTimeout(() => {
      setAnalysis(SAMPLE_ANALYSES[category] ?? SAMPLE_ANALYSES['인간관계'])
      setIsLoading(false)
      setScreen('result')
    }, 1500)
  }

  const handleReset = () => {
    setScreen('input')
    setConcern('')
    setCategory('')
    setAnalysis(null)
  }

  if (screen === 'result' && analysis) {
    return (
      <ResultScreen
        analysis={analysis}
        concern={concern}
        category={category}
        onReset={handleReset}
      />
    )
  }

  return (
    <InputScreen
      concern={concern}
      setConcern={setConcern}
      category={category}
      setCategory={setCategory}
      onAnalyze={handleAnalyze}
      isLoading={isLoading}
    />
  )
}

function InputScreen({ concern, setConcern, category, setCategory, onAnalyze, isLoading }) {
  return (
    <div className="page">
      <header className="wc-header">
        <div className="wc-logo">
          <span className="wc-logo-icon">💡</span>
          <span className="wc-logo-text">Why Coach</span>
        </div>
        <p className="wc-tagline">반복되는 고민, 이제 다른 시각으로 바라보세요</p>
      </header>

      <main className="wc-main">
        <div className="wc-card">
          <label className="wc-label" htmlFor="concern">
            어떤 고민이 있으신가요?
          </label>
          <textarea
            id="concern"
            className="wc-textarea"
            placeholder="반복되는 고민이나 상황을 자유롭게 적어주세요. 구체적일수록 더 정확한 분석이 가능합니다."
            value={concern}
            onChange={(e) => setConcern(e.target.value)}
            rows={6}
          />

          <div className="wc-category-section">
            <p className="wc-category-label">카테고리 선택 (선택사항)</p>
            <div className="wc-category-buttons">
              {['인간관계', '직장', '진로', '자기관리'].map((cat) => (
                <button
                  key={cat}
                  className={`wc-category-btn${category === cat ? ' active' : ''}`}
                  onClick={() => setCategory(category === cat ? '' : cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <button
            className="wc-analyze-btn"
            onClick={onAnalyze}
            disabled={!concern.trim() || isLoading}
          >
            {isLoading ? (
              <span className="wc-loading">
                <span className="wc-spinner" />
                분석 중...
              </span>
            ) : '분석하기'}
          </button>
        </div>

        <div className="wc-features">
          {[
            { icon: '🔍', title: '다각도 분석', desc: '나와 상대방, 두 가지 시각에서 상황을 바라봅니다' },
            { icon: '💡', title: '핵심 인사이트', desc: '숨겨진 패턴과 진짜 문제를 발견합니다' },
            { icon: '🎯', title: '행동 미션', desc: '지금 당장 실행 가능한 구체적인 행동을 제안합니다' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="wc-feature">
              <span className="wc-feature-icon">{icon}</span>
              <div>
                <p className="wc-feature-title">{title}</p>
                <p className="wc-feature-desc">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

function ResultScreen({ analysis, concern, category, onReset }) {
  return (
    <div className="page">
      <header className="wc-header">
        <div className="wc-logo">
          <span className="wc-logo-icon">💡</span>
          <span className="wc-logo-text">Why Coach</span>
        </div>
        <p className="wc-tagline">분석이 완료되었습니다</p>
      </header>

      <main className="wc-main">
        <div className="wc-concern-summary">
          <p className="wc-concern-label">분석한 고민</p>
          <p className="wc-concern-text">"{concern}"</p>
          {category && <span className="wc-concern-tag">{category}</span>}
        </div>

        <div className="wc-result-grid">
          {RESULT_SECTIONS.map(({ key, title, icon, color }) => (
            <div key={key} className={`wc-result-card wc-result-card--${color}`}>
              <div className="wc-result-card-header">
                <span className="wc-result-icon">{icon}</span>
                <h3 className="wc-result-title">{title}</h3>
              </div>
              <p className="wc-result-text">{analysis[key]}</p>
            </div>
          ))}
        </div>

        <button className="wc-reset-btn" onClick={onReset}>
          다시 작성하기
        </button>
      </main>
    </div>
  )
}
