import { useState } from 'react'
import { guideLanes } from '../../data/repo001'
import SafeImage from '../SafeImage'

type GuideMode = 'full' | 'simplified' | 'mini'

const modes: { id: GuideMode; label: string }[] = [
  { id: 'full', label: 'Full' },
  { id: 'simplified', label: 'Simplified' },
  { id: 'mini', label: 'Mini' },
]

const roles = guideLanes.map((lane) => lane.name)

export default function GuideWidget() {
  const [mode, setMode] = useState<GuideMode>('full')
  const [selectedRole, setSelectedRole] = useState('Roam')

  return (
    <div className="guide-widget">
      <div className="guide-widget-toolbar">
        <label>
          Role
          <select value={selectedRole} onChange={(event) => setSelectedRole(event.target.value)}>
            {roles.map((role) => <option key={role}>{role}</option>)}
          </select>
        </label>
        <div className="guide-mode-controls" role="group" aria-label="Guide display mode">
          {modes.map((item) => (
            <button
              key={item.id}
              type="button"
              className={mode === item.id ? 'active' : ''}
              aria-pressed={mode === item.id}
              onClick={() => setMode(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      {mode === 'mini' ? (
        <MiniGuide role={selectedRole} />
      ) : (
        <div className={`guide-card ${mode}`}>
          <div className="guide-card-header">
            <div><span>{selectedRole} guide</span><strong>Initiator</strong></div>
            <span className="guide-objective">T 02:30</span>
          </div>
          {mode === 'full' && (
            <>
              <div className="guide-timer-row">
                <span>Turtle <strong>02:30</strong></span>
                <span>Lord <strong>04:00</strong></span>
              </div>
              <div className="guide-step">
                <span>02:00</span>
                <p>Clear the first wave and secure vision.</p>
              </div>
              <div className="guide-lane-list">
                {guideLanes.map((lane) => (
                  <div key={lane.id}>
                    <SafeImage src={lane.image} fallbackLabel={lane.name} alt="" />
                    <span>{lane.name}</span>
                    <strong>{lane.cooldown}</strong>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
      <p className="guide-widget-note">Illustrative overlay preview · Full, Simplified and Mini modes</p>
    </div>
  )
}

function MiniGuide({ role }: { role: string }) {
  return (
    <div className="mini-guide">
      <div className="mini-guide-bubble"><span aria-hidden="true">◆</span><small>{role}</small></div>
      <div className="mini-lane-cluster">
        {guideLanes.map((lane) => (
          <div key={lane.id}><SafeImage src={lane.image} fallbackLabel={lane.name} alt="" /><span>{lane.cooldown}</span></div>
        ))}
      </div>
    </div>
  )
}
