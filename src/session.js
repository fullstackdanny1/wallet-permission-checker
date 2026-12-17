import { ref } from "vue"
import { accounts } from "./data/sampleData.js"

// Who is signed in, shared by every screen. Kept in memory only: a reload
// signs the user out. Real accounts arrive with Status 4.
export const user = ref(null)

export const signIn = function (email) {
  const account = accounts.find((a) => a.email === email.trim().toLowerCase())
  user.value = account ? { ...account } : null
  return account !== undefined
}

export const signOut = function () {
  user.value = null
}

// An admin may open everything a member may.
export const canOpen = function (role) {
  if (!role) return true
  if (!user.value) return false
  return user.value.role === role || user.value.role === "admin"
}
