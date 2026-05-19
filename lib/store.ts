import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Track {
  id: string
  title: string
  artist: string
  url: string
  duration: string
}

export interface Photo {
  id: string
  url: string
  caption: string
}

export interface LyricsMessage {
  id: string
  title: string
  content: string
}

export interface Milestone {
  id: string
  name: string
  targetDate: string // ISO string
  description: string
  completed: boolean
}

export interface Anniversary {
  id: string
  date: string // ISO string (relationship start date)
  name: string
}

interface LoveStore {
  // Basic info
  coupleName1: string
  coupleName2: string
  setCoupleName1: (name: string) => void
  setCoupleName2: (name: string) => void

  // Anniversary tracking
  anniversary: Anniversary | null
  setAnniversary: (anniversary: Anniversary) => void
  getTimeElapsed: () => {
    years: number
    months: number
    days: number
    hours: number
    minutes: number
    seconds: number
  }

  // Milestones/Collections
  milestones: Milestone[]
  addMilestone: (milestone: Milestone) => void
  removeMilestone: (id: string) => void
  updateMilestone: (id: string, milestone: Partial<Milestone>) => void

  // Tracks
  tracks: Track[]
  addTrack: (track: Track) => void
  removeTrack: (id: string) => void
  updateTrack: (id: string, track: Partial<Track>) => void

  // Photos
  photos: Photo[]
  addPhoto: (photo: Photo) => void
  removePhoto: (id: string) => void
  updatePhoto: (id: string, photo: Partial<Photo>) => void

  // Messages
  messages: LyricsMessage[]
  addMessage: (message: LyricsMessage) => void
  removeMessage: (id: string) => void
  updateMessage: (id: string, message: Partial<LyricsMessage>) => void
}

export const useLoveStore = create<LoveStore>()(
  persist(
    (set, get) => ({
      coupleName1: 'Você',
      coupleName2: 'Seu Amor',
      setCoupleName1: (name: string) => set({ coupleName1: name }),
      setCoupleName2: (name: string) => set({ coupleName2: name }),

      anniversary: null,
      setAnniversary: (anniversary: Anniversary) => set({ anniversary }),

      getTimeElapsed: () => {
        const { anniversary } = get()
        if (!anniversary) {
          return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 }
        }

        const startDate = new Date(anniversary.date)
        const now = new Date()

        let years = now.getFullYear() - startDate.getFullYear()
        let months = now.getMonth() - startDate.getMonth()
        let days = now.getDate() - startDate.getDate()

        if (days < 0) {
          months--
          const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0)
          days += lastMonth.getDate()
        }

        if (months < 0) {
          years--
          months += 12
        }

        const hours = now.getHours() - startDate.getHours()
        const minutes = now.getMinutes() - startDate.getMinutes()
        const seconds = now.getSeconds() - startDate.getSeconds()

        return {
          years: Math.max(0, years),
          months: Math.max(0, months),
          days: Math.max(0, days),
          hours: Math.max(0, hours),
          minutes: Math.max(0, minutes),
          seconds: Math.max(0, seconds),
        }
      },

      milestones: [],
      addMilestone: (milestone: Milestone) =>
        set((state) => ({
          milestones: [...state.milestones, milestone],
        })),
      removeMilestone: (id: string) =>
        set((state) => ({
          milestones: state.milestones.filter((m) => m.id !== id),
        })),
      updateMilestone: (id: string, updates: Partial<Milestone>) =>
        set((state) => ({
          milestones: state.milestones.map((m) =>
            m.id === id ? { ...m, ...updates } : m
          ),
        })),

      tracks: [],
      addTrack: (track: Track) =>
        set((state) => ({
          tracks: [...state.tracks, track],
        })),
      removeTrack: (id: string) =>
        set((state) => ({
          tracks: state.tracks.filter((t) => t.id !== id),
        })),
      updateTrack: (id: string, updates: Partial<Track>) =>
        set((state) => ({
          tracks: state.tracks.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),

      photos: [],
      addPhoto: (photo: Photo) =>
        set((state) => ({
          photos: [...state.photos, photo],
        })),
      removePhoto: (id: string) =>
        set((state) => ({
          photos: state.photos.filter((p) => p.id !== id),
        })),
      updatePhoto: (id: string, updates: Partial<Photo>) =>
        set((state) => ({
          photos: state.photos.map((p) =>
            p.id === id ? { ...p, ...updates } : p
          ),
        })),

      messages: [],
      addMessage: (message: LyricsMessage) =>
        set((state) => ({
          messages: [...state.messages, message],
        })),
      removeMessage: (id: string) =>
        set((state) => ({
          messages: state.messages.filter((m) => m.id !== id),
        })),
      updateMessage: (id: string, updates: Partial<LyricsMessage>) =>
        set((state) => ({
          messages: state.messages.map((m) =>
            m.id === id ? { ...m, ...updates } : m
          ),
        })),
    }),
    {
      name: 'love-store',
    }
  )
)
