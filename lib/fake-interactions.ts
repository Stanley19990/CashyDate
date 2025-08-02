import { interactionService } from "./interactions"
import { notificationService } from "./notifications"

// List of 50 popular countries with major cities
const COUNTRIES = [
  { country: "Nigeria", cities: ["Lagos", "Abuja", "Port Harcourt"] },
  { country: "Ghana", cities: ["Accra", "Kumasi", "Tamale"] },
  { country: "South Africa", cities: ["Johannesburg", "Cape Town", "Durban"] },
  { country: "Kenya", cities: ["Nairobi", "Mombasa", "Kisumu"] },
  { country: "United States", cities: ["New York", "Los Angeles", "Chicago"] },
  { country: "United Kingdom", cities: ["London", "Manchester", "Birmingham"] },
  { country: "France", cities: ["Paris", "Marseille", "Lyon"] },
  { country: "Germany", cities: ["Berlin", "Munich", "Hamburg"] },
  // Add more countries as needed...
]

// Common first names by gender
const NAMES = {
  female: ["Amina", "Fatou", "Sophie", "Emma", "Priya", "Yuki", "Isabella", "Victoria", "Priscilla"],
  male: ["Kwame", "Idris", "Luca", "Giovanni", "Wei", "Ravi", "Michael", "Emmanuel", "James"]
}

// Generate 500+ fake profiles
const generateFakeUsers = () => {
  const users: Array<{
    id: string
    name: string
    age: number
    country: string
    role: "sugar" | "seeker" | "companion"
    image: string
  }> = []
  
  let idCounter = 1

  for (const countryData of COUNTRIES) {
    const userCount = 8 + Math.floor(Math.random() * 5) // 8-12 per country
    
    for (let i = 0; i < userCount; i++) {
      const city = countryData.cities[Math.floor(Math.random() * countryData.cities.length)]
      const gender = Math.random() > 0.5 ? "female" : "male"
      const name = NAMES[gender][Math.floor(Math.random() * NAMES[gender].length)]
      const age = 18 + Math.floor(Math.random() * 25) // 18-42
      
      // Role distribution (60% sugar, 30% seeker, 10% companion)
      const roleRand = Math.random()
      const role = roleRand < 0.6 ? "sugar" : roleRand < 0.9 ? "seeker" : "companion"

      users.push({
        id: `fake-user-${idCounter++}`,
        name,
        age,
        country: `${city}, ${countryData.country}`,
        role,
        image: `https://randomuser.me/api/portraits/${gender === "female" ? "women" : "men"}/${Math.floor(Math.random() * 99)}.jpg`
      })
    }
  }
  
  return users
}

const FAKE_USERS = generateFakeUsers()

const FAKE_MESSAGES = [
  "Hey there! I love your profile 😍",
  "You look amazing! Would love to get to know you better 💕",
  "Hi beautiful! Are you free for dinner tonight? 🌹",
  "Your smile is captivating! Let's chat 😘",
  "I'm very interested in spoiling someone special like you 💎",
  "Hello gorgeous! I'd love to take you shopping 🛍️",
  "You seem like exactly what I've been looking for ❤️",
  "Hi there! I'm a generous person looking for genuine connection 💝",
  "Your profile caught my eye! Let's talk 😊",
  "I'd love to treat you like the queen you are 👑"
]

export const fakeInteractionService = {
  async sendFakeLikes(targetUserId: string, count = 3) {
    try {
      const selectedUsers = FAKE_USERS.slice(0, count)

      for (const fakeUser of selectedUsers) {
        await new Promise((resolve) => setTimeout(resolve, Math.random() * 5000 + 1000))
        await interactionService.likeUser(fakeUser.id, targetUserId)

        await notificationService.createNotification(
          targetUserId,
          "like",
          "New Like! 💕",
          `${fakeUser.name} liked your profile!`,
          { fromUser: fakeUser }
        )

        await notificationService.sendPushNotification(
          targetUserId,
          "New Like! 💕", 
          `${fakeUser.name} liked your profile!`
        )
      }

      return { success: true, count }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  },

  async sendFakeMessages(targetUserId: string, count = 2) {
    try {
      const selectedUsers = FAKE_USERS.slice(0, count)

      for (const fakeUser of selectedUsers) {
        await new Promise((resolve) => setTimeout(resolve, Math.random() * 10000 + 2000))

        const randomMessage = FAKE_MESSAGES[Math.floor(Math.random() * FAKE_MESSAGES.length)]

        await interactionService.sendMessage(fakeUser.id, targetUserId, randomMessage)

        await notificationService.createNotification(
          targetUserId,
          "message",
          "New Message! 💌",
          `${fakeUser.name}: ${randomMessage.substring(0, 50)}...`,
          { fromUser: fakeUser }
        )

        await notificationService.sendPushNotification(
          targetUserId,
          "New Message! 💌",
          `${fakeUser.name} sent you a message!`
        )
      }

      return { success: true, count }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  },

  async sendFakeProfileViews(targetUserId: string, count = 5) {
    try {
      for (let i = 0; i < count; i++) {
        const fakeUser = FAKE_USERS[Math.floor(Math.random() * FAKE_USERS.length)]

        await notificationService.createNotification(
          targetUserId,
          "profile_view",
          "Profile View 👀",
          `${fakeUser.name} viewed your profile!`,
          { fromUser: fakeUser }
        )

        await new Promise((resolve) => setTimeout(resolve, Math.random() * 3000 + 500))
      }

      return { success: true, count }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  },

  async autoEngageNewUser(userId: string) {
    try {
      setTimeout(async () => {
        await this.sendFakeProfileViews(userId, 3)
      }, 30000)

      setTimeout(async () => {
        await this.sendFakeLikes(userId, 1)
      }, 120000)

      setTimeout(async () => {
        await this.sendFakeMessages(userId, 1)
      }, 300000)

      setTimeout(async () => {
        await this.sendFakeLikes(userId, 2)
      }, 3600000)

      return { success: true }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  },

  getFakeUser(fakeUserId: string) {
    return FAKE_USERS.find((user) => user.id === fakeUserId)
  },

  isFakeUser(userId: string) {
    return userId.startsWith("fake-user-")
  }
}