import { useLocation, useNavigate } from 'react-router-dom'

const tabs = [
  { path: '/garage',  icon: 'garage',          label: 'Garage' },
  { path: '/scanner', icon: 'qr_code_scanner', label: 'Scan' },
  { path: '/profile', icon: 'person',          label: 'Profile' },
]

export default function BottomNav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-outline-var/20 max-w-md mx-auto">
      <div className="flex">
        {tabs.map((tab) => {
          const active = pathname === tab.path || (tab.path === '/scanner' && pathname === '/scanner')
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className="flex-1 flex flex-col items-center py-4 gap-1 transition-colors"
            >
              {tab.path === '/scanner' ? (
                // Scan button — elevated
                <span
                  className="material-icons-round text-2xl w-12 h-12 flex items-center justify-center rounded-full btn-turbo -mt-5 shadow-red-glow"
                  style={{ fontSize: '24px' }}
                >
                  {tab.icon}
                </span>
              ) : (
                <span
                  className="material-icons-round text-2xl"
                  style={{ color: active ? '#FFB4A8' : '#E7BDB6', fontSize: '26px' }}
                >
                  {tab.icon}
                </span>
              )}
              <span
                className="font-label text-xs font-bold tracking-wide"
                style={{ color: active ? '#FFB4A8' : '#E7BDB6' }}
              >
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
      {/* iOS home indicator space */}
      <div className="h-safe-area-inset-bottom" />
    </nav>
  )
}
