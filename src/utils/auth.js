const USERS_STORAGE_KEY = 'medibookUsers'
const SESSION_STORAGE_KEY = 'medibookSession'

const adminCredentials = {
  email: 'admin@medibook.com',
  id: 'ADMIN001',
  password: 'admin123',
}

export function loadUsers() {
  try {
    const savedUsers = localStorage.getItem(USERS_STORAGE_KEY)
    return savedUsers ? JSON.parse(savedUsers) : []
  } catch {
    return []
  }
}

export function saveUsers(users) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
}

export function registerUser(user) {
  const normalizedEmail = user.email.trim().toLowerCase()
  const users = loadUsers()
  if (users.some((existing) => existing.email === normalizedEmail)) {
    return { success: false, message: 'Email is already registered.' }
  }

  const newUser = {
    id: crypto.randomUUID(),
    name: user.name.trim(),
    email: normalizedEmail,
    password: user.password,
  }

  saveUsers([newUser, ...users])
  return { success: true, user: newUser }
}

export function authenticatePatient(email, password) {
  const users = loadUsers()
  const normalizedEmail = email.trim().toLowerCase()
  const user = users.find(
    (stored) => stored.email === normalizedEmail && stored.password === password,
  )
  return user || null
}

export function authenticateAdmin(email, id, password) {
  const isValid =
    email.trim().toLowerCase() === adminCredentials.email &&
    id.trim().toUpperCase() === adminCredentials.id &&
    password === adminCredentials.password
  return isValid
}

export function loadSession() {
  try {
    const savedSession = localStorage.getItem(SESSION_STORAGE_KEY)
    return savedSession ? JSON.parse(savedSession) : null
  } catch {
    return null
  }
}

export function saveSession(session) {
  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session))
}

export function clearSession() {
  localStorage.removeItem(SESSION_STORAGE_KEY)
}

export function getAdminCredentials() {
  return { ...adminCredentials }
}
