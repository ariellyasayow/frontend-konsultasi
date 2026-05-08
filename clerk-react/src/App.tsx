import {
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from '@clerk/react'
import {
  Authenticated,
  AuthLoading,
  Unauthenticated,
  useQuery,
} from 'convex/react'
import { api } from '../../convex/_generated/api'

function App() {
  return (
    <main className="app-shell">
      <AuthLoading>
        <section className="panel compact">
          <p className="eyebrow">Konsultasi Akademik</p>
          <h1>Menghubungkan sesi...</h1>
        </section>
      </AuthLoading>

      <Unauthenticated>
        <section className="auth-layout">
          <div className="intro">
            <p className="eyebrow">Konsultasi Akademik</p>
            <h1>Masuk ke portal bimbingan</h1>
            <p>
              Sesi Clerk akan dikirim ke Convex agar backend dapat mengenali
              akun mahasiswa atau dosen yang sesuai.
            </p>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h2>Clerk Auth</h2>
              <span>Convex backend</span>
            </div>

            <div className="actions">
              <SignInButton mode="modal">
                <button type="button" className="primary">
                  Masuk
                </button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button type="button" className="secondary">
                  Daftar
                </button>
              </SignUpButton>
            </div>
          </div>
        </section>
      </Unauthenticated>

      <Authenticated>
        <Dashboard />
      </Authenticated>
    </main>
  )
}

function Dashboard() {
  const { user: clerkUser } = useUser()
  const viewer = useQuery(api.auth.currentClerkUser)

  if (viewer === undefined) {
    return (
      <section className="panel compact">
        <p className="eyebrow">Convex</p>
        <h1>Memuat identitas...</h1>
      </section>
    )
  }

  const displayName =
    viewer?.user?.name ?? viewer?.identity.name ?? clerkUser?.fullName ?? 'Pengguna'
  const email =
    viewer?.identity.email ??
    clerkUser?.primaryEmailAddress?.emailAddress ??
    'Email belum tersedia'
  const role = viewer?.user?.role ?? 'Belum cocok dengan data akademik'
  const profileName = viewer?.mahasiswa?.name ?? viewer?.dosen?.name ?? '-'

  return (
    <section className="dashboard">
      <header className="topbar">
        <div>
          <p className="eyebrow">Clerk + Convex</p>
          <h1>{displayName}</h1>
        </div>
        <UserButton />
      </header>

      <div className="status-grid">
        <article className="panel">
          <span className="label">Email</span>
          <strong>{email}</strong>
        </article>
        <article className="panel">
          <span className="label">Role aplikasi</span>
          <strong>{role}</strong>
        </article>
        <article className="panel">
          <span className="label">Profil akademik</span>
          <strong>{profileName}</strong>
        </article>
      </div>

      <article className="panel">
        <div className="panel-header">
          <h2>Token diterima backend</h2>
          <span>{viewer ? 'Aktif' : 'Tidak aktif'}</span>
        </div>
        <dl className="identity-list">
          <div>
            <dt>Issuer</dt>
            <dd>{viewer?.identity.issuer ?? '-'}</dd>
          </div>
          <div>
            <dt>Subject</dt>
            <dd>{viewer?.identity.subject ?? '-'}</dd>
          </div>
          <div>
            <dt>Verified</dt>
            <dd>{viewer?.identity.emailVerified ? 'Ya' : 'Belum'}</dd>
          </div>
        </dl>
      </article>
    </section>
  )
}

export default App
