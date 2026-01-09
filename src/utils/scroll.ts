export const scrollToElement = (elementId: string) => {
  if (typeof window === 'undefined') return
  
  const element = document.getElementById(elementId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

export const scrollToSelector = (selector: string) => {
  if (typeof window === 'undefined') return
  
  const element = document.querySelector(selector)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

export const setLocalStorageItem = (key: string, value: string) => {
  if (typeof window === 'undefined') return
  
  try {
    localStorage.setItem(key, value)
  } catch (error) {
    console.error('Error setting localStorage item:', error)
  }
}

export const getLocalStorageItem = (key: string): string | null => {
  if (typeof window === 'undefined') return null
  
  try {
    return localStorage.getItem(key)
  } catch (error) {
    console.error('Error getting localStorage item:', error)
    return null
  }
}

export const removeLocalStorageItem = (key: string) => {
  if (typeof window === 'undefined') return
  
  try {
    localStorage.removeItem(key)
  } catch (error) {
    console.error('Error removing localStorage item:', error)
  }
}