import React, { useState } from 'react'
import './beer.css'

export default function App() {
  return (
    <main id="center">
      <div className="calculator-card">
        <h1 className="title">맥주 100ml 당 가격 계산기</h1>
        <p className="subtitle">캔당 용량, 캔 수, 총 가격을 입력하세요.</p>
        <BeerCalculator />
      </div>
    </main>
  )
}

function BeerCalculator() {
  const [mlPerCan, setMlPerCan] = useState<number | ''>(500)
  const [cans, setCans] = useState<number | ''>(1)
  const [price, setPrice] = useState<number | ''>(0)

  const totalVolume = () => {
    const m = Number(mlPerCan) || 0
    const c = Number(cans) || 0
    return m * c
  }

  const pricePer100ml = () => {
    const vol = totalVolume()
    const p = Number(price) || 0
    if (vol <= 0) return 0
    return (p / vol) * 100
  }

  const formatter = new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: 'KRW',
    maximumFractionDigits: 0,
  })

  const handleReset = () => {
    setMlPerCan(500)
    setCans(1)
    setPrice(0)
  }

  return (
    <section className="calculator">
      <div className="row">
        <label>
          캔당 용량 (ml)
          <input
            type="number"
            min={0}
            step={10}
            value={mlPerCan}
            onChange={(e) => setMlPerCan(e.target.value === '' ? '' : Number(e.target.value))}
          />
        </label>
        <label>
          캔 수
          <input
            type="number"
            min={0}
            step={1}
            value={cans}
            onChange={(e) => setCans(e.target.value === '' ? '' : Number(e.target.value))}
          />
        </label>
        <label>
          총 가격
          <input
            type="number"
            min={0}
            step={100}
            value={price}
            onChange={(e) => setPrice(e.target.value === '' ? '' : Number(e.target.value))}
          />
        </label>
      </div>

      <div className="result">
        <div className="result-left">
          <div className="result-label">총 용량</div>
          <div className="result-value">{totalVolume()} ml</div>
        </div>
        <div className="result-right">
          <div className="result-label">100ml 당 가격</div>
          <div className="result-value large">{formatter.format(Math.round(pricePer100ml()))} / 100ml</div>
        </div>
      </div>

      <div className="actions">
        <button className="btn ghost" onClick={handleReset}>리셋</button>
      </div>

      <p className="note">BearDang 맥주당!</p>
    </section>
  )
}
