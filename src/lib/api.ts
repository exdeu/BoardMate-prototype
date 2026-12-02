export type User = {
  id: number
  email: string
  firstName: string
  lastName: string
  role: string
  phone?: string
  birthday?: string | null
  province?: string | null
  gender?: string | null
  avatarUrl?: string | null
  backgroundImageUrl?: string | null
  avatarFileId?: number | null
  backgroundFileId?: number | null
  createdAt?: string
  isVerified: boolean
}

export type AuthResponse = { token: string; user: User }
export type UserProfile = User & { phone: string | null; birthday: string | null; province: string | null; gender: string | null; createdAt: string; avatarFileId: number | null; backgroundFileId: number | null }
export type PublicUserProfile = Pick<User, "id" | "firstName" | "lastName" | "role" | "isVerified" | "avatarUrl" | "backgroundImageUrl">
export type ProfileResponse = { user: UserProfile; token: string }
export type UploadedProfileImage = { id: number; url: string }
export type UpdateProfilePayload = { firstName: string; lastName: string; email: string; phone: string | null; birthday: string | null; province: string | null; gender: string | null }
export type EmailAvailabilityResponse = { isAvailable: boolean }
export type OtpVerificationResponse = { verified: boolean; message?: string }

export type Listing = {
  id: number
  ownerId: number
  ownerName: string
  title: string
  description: string
  location: string
  latitude?: number | null
  longitude?: number | null
  category: string
  price: number
  currency: string
  period: string
  rating: number
  reviewsCount: number
  verified: number
  status: string
  availability?: string
  currentTenantName?: string | null
  statusDetail?: string | null
  reference?: string | null
  tags: string[]
  photos: string[]
  amenities?: string[]
  rules?: string[]
  safetyConfirmations?: string[]
  safetyProofs?: string[]
  createdAt?: string
}

export type Booking = {
  id: number
  reference: string
  listingId: number
  listingTitle: string
  renterId: number
  renterName: string
  ownerId: number
  ownerName: string
  moveInDate: string
  durationMonths: number
  monthlyRent: number
  deposit: number
  advanceRent: number
  totalDue: number
  status: string
  createdAt: string
}

export type MessageThread = { id: number; listingId: number; listingTitle: string; renterId: number; renterName: string; renterAvatarUrl: string | null; ownerId: number; ownerName: string; ownerAvatarUrl: string | null; type: string; lastMessageAt: string; lastMessagePreview: string; unreadCount: number }
export type Message = { id: number; threadId: number; senderId: number; senderName: string; text: string; type: string; bookingId?: number | null; listingId?: number | null; sentAt: string }
export type NotificationItem = { id: number; userId: number; title: string; body: string; type: string; isRead: boolean; link?: string | null; createdAt: string }
export type ListingReview = { id: number; listingId: number; listingTitle: string; reviewerId: number; reviewerName: string; bookingId: number; rating: number; comment: string | null; createdAt: string }
export type UserReview = { id: number; reviewedUserId: number; reviewedUserName: string; reviewerId: number; reviewerName: string; bookingId: number; rating: number; comment: string | null; createdAt: string }
export type DashboardSummary = { totalListings: number; activeListings: number; rentingListings: number; pendingBookings: number; unreadNotifications: number; monthlyRevenue: number }

const photo = (id: string) => `https://images.unsplash.com/${id}?w=900&h=700&fit=crop&auto=format`

const listings: Listing[] = [
  { id: 1, ownerId: 2, ownerName: "Maria Santos", title: "Modern Studio near BGC", description: "Bright, fully furnished studio with fast Wi-Fi and easy access to shops and transit.", location: "Bonifacio Global City, Taguig", latitude: 14.5505, longitude: 121.049, category: "studio", price: 18500, currency: "₱", period: "mo", rating: 4.9, reviewsCount: 28, verified: 1, status: "active", availability: "Available now", tags: ["Fully Furnished", "Near Transit", "Bills Included"], photos: [photo("photo-1633505765486-e404bbbec654")] },
  { id: 2, ownerId: 2, ownerName: "Maria Santos", title: "Cozy Bed Space — Sampaloc", description: "Secure and well-maintained bed space close to universities and public transport.", location: "Sampaloc, Manila", latitude: 14.6085, longitude: 120.989, category: "bedspace", price: 6500, currency: "₱", period: "mo", rating: 4.7, reviewsCount: 19, verified: 1, status: "active", availability: "Available Dec 1", tags: ["Female-only", "Wi-Fi", "Bills Included"], photos: [photo("photo-1721521906533-7d763cbcd0a4")] },
  { id: 3, ownerId: 2, ownerName: "Maria Santos", title: "2BR Condo in Ortigas", description: "Spacious two-bedroom condominium ideal for couples or small families.", location: "Ortigas Center, Pasig", latitude: 14.586, longitude: 121.061, category: "condo", price: 32000, currency: "₱", period: "mo", rating: 4.8, reviewsCount: 22, verified: 1, status: "active", availability: "Available now", tags: ["2 Bedrooms", "Pool", "Gym"], photos: [photo("photo-1702014862053-946a122b920d")] },
  { id: 4, ownerId: 2, ownerName: "Maria Santos", title: "Bright 1BR Apartment, QC", description: "Comfortable apartment in a quiet neighborhood with local shops nearby.", location: "Diliman, Quezon City", latitude: 14.6538, longitude: 121.053, category: "apartment", price: 14000, currency: "₱", period: "mo", rating: 4.6, reviewsCount: 14, verified: 1, status: "active", availability: "Available now", tags: ["Pet Friendly", "Laundry", "Near Campus"], photos: [photo("photo-1585412727339-54e4bae3bbf9")] },
  { id: 5, ownerId: 2, ownerName: "Maria Santos", title: "Private Room — Makati Boarding House", description: "Private furnished room in a friendly boarding house with common lounge.", location: "Makati City", latitude: 14.5547, longitude: 121.024, category: "boarding", price: 8500, currency: "₱", period: "mo", rating: 4.5, reviewsCount: 11, verified: 1, status: "active", availability: "Available now", tags: ["Private Room", "Furnished", "CCTV"], photos: [photo("photo-1585128792103-0b591f96512e")] },
]

const bookings: Booking[] = [
  { id: 1, reference: "BM-2026-001", listingId: 1, listingTitle: "Modern Studio near BGC", renterId: 1, renterName: "Juan Dela Cruz", ownerId: 2, ownerName: "Maria Santos", moveInDate: "2026-12-15", durationMonths: 6, monthlyRent: 18500, deposit: 18500, advanceRent: 18500, totalDue: 55500, status: "pending", createdAt: "2026-12-01T09:00:00Z" },
]

const notifications: NotificationItem[] = [
  { id: 1, userId: 1, title: "Booking received", body: "Your booking request for Modern Studio near BGC is pending.", type: "booking", isRead: false, link: "/booking/1", createdAt: "2026-12-01T09:00:00Z" },
  { id: 2, userId: 1, title: "Welcome to BoardMate", body: "Explore verified listings and find your next place.", type: "system", isRead: true, link: "/listings", createdAt: "2026-11-28T10:00:00Z" },
]

const demoUsers: User[] = [
  { id: 1, email: "customer@boardmate.demo", firstName: "Juan", lastName: "Dela Cruz", role: "customer", phone: "09171234567", province: "Metro Manila", isVerified: true, createdAt: "2026-01-10T10:00:00Z" },
  { id: 2, email: "owner@boardmate.demo", firstName: "Maria", lastName: "Santos", role: "owner", phone: "09181234567", province: "Metro Manila", isVerified: true, createdAt: "2026-01-10T10:00:00Z" },
  { id: 3, email: "admin@boardmate.demo", firstName: "Alex", lastName: "Admin", role: "admin", phone: "09191234567", province: "Metro Manila", isVerified: true, createdAt: "2026-01-10T10:00:00Z" },
]

function clone<T>(value: T): T { return JSON.parse(JSON.stringify(value)) as T }
function delayed<T>(value: T): Promise<T> { return Promise.resolve(clone(value)) }

export function getStoredUser(): User | null {
  try {
    const raw = localStorage.getItem("user")
    return raw ? JSON.parse(raw) as User : null
  } catch {
    return null
  }
}

export const API_BASE = ""

export const api = {
  getListings: (params?: { ownerId?: number; category?: string; location?: string; maxPrice?: number; search?: string }) => {
    let result = clone(listings)
    if (params?.ownerId) result = result.filter((item) => item.ownerId === params.ownerId)
    if (params?.category) result = result.filter((item) => item.category === params.category)
    if (params?.location) result = result.filter((item) => item.location.toLowerCase().includes(params.location!.toLowerCase()))
    if (params?.maxPrice) result = result.filter((item) => item.price <= params.maxPrice!)
    if (params?.search) {
      const search = params.search.toLowerCase()
      result = result.filter((item) => `${item.title} ${item.location} ${item.category}`.toLowerCase().includes(search))
    }
    return delayed(result)
  },
  getListing: (id: number | string) => {
    const item = listings.find((listing) => String(listing.id) === String(id))
    return item ? delayed(item) : Promise.reject(new Error("Listing not found"))
  },
  getAdminListings: () => delayed(listings),
  getOwnerListings: (ownerId: number) => delayed(listings.filter((item) => item.ownerId === ownerId)),
  createListing: (data: Partial<Listing> & { title: string; description: string; location: string; category: string; price: number }) => {
    const user = getStoredUser() ?? demoUsers[1]
    const item: Listing = { id: listings.length + 1, ownerId: user.id, ownerName: `${user.firstName} ${user.lastName}`, rating: 0, reviewsCount: 0, verified: 0, status: "active", currency: "₱", period: "mo", tags: [], photos: [], ...data }
    listings.unshift(item)
    return delayed(item)
  },
  updateListing: async (id: number, data: Partial<Listing>) => {
    const index = listings.findIndex((item) => item.id === id)
    if (index >= 0) listings[index] = { ...listings[index], ...data }
    return delayed(undefined as void)
  },
  setListingVerification: async (id: number, verified: number, note?: string) => {
    const item = listings.find((listing) => listing.id === id)
    if (!item) throw new Error("Listing not found")
    item.verified = verified
    item.statusDetail = note
    return delayed(item)
  },
  getBookings: (userId?: number, role?: string) => {
    const user = getStoredUser()
    let result = clone(bookings)
    if (role === "landlord" && user) result = result.filter((item) => item.ownerId === user.id)
    if (role === "renter" && user) result = result.filter((item) => item.renterId === user.id)
    return delayed(result)
  },
  getBooking: (id: number | string) => {
    const item = bookings.find((booking) => String(booking.id) === String(id))
    return item ? delayed(item) : Promise.reject(new Error("Booking not found"))
  },
  createBooking: (renterId: number, data: { listingId: number; moveInDate: string; durationMonths: number; note?: string }) => {
    const listing = listings.find((item) => item.id === data.listingId)!
    const renter = getStoredUser() ?? demoUsers[0]
    const booking: Booking = { id: bookings.length + 1, reference: `BM-2026-${String(bookings.length + 1).padStart(3, "0")}`, listingId: listing.id, listingTitle: listing.title, renterId: renterId, renterName: `${renter.firstName} ${renter.lastName}`, ownerId: listing.ownerId, ownerName: listing.ownerName, moveInDate: data.moveInDate, durationMonths: data.durationMonths, monthlyRent: listing.price, deposit: listing.price, advanceRent: listing.price, totalDue: listing.price * (data.durationMonths + 2), status: "pending", createdAt: new Date().toISOString() }
    bookings.push(booking)
    return delayed(booking)
  },
  updateBookingStatus: async (id: number, status: string) => {
    const item = bookings.find((booking) => booking.id === id)
    if (!item) throw new Error("Booking not found")
    item.status = status
    return delayed(item)
  },
  getThreads: (_userId: number) => delayed([] as MessageThread[]),
  getMessages: (_threadId: number) => delayed([] as Message[]),
  sendMessage: async (threadId: number, senderId: number, text: string, context?: { listingId?: number; bookingId?: number }) => delayed({ id: Date.now(), threadId, senderId, senderName: "You", text, type: "text", ...context, sentAt: new Date().toISOString() }),
  markThreadRead: async (_threadId: number, _userId: number) => delayed(undefined as void),
  createThread: (_userId: number, data: { listingId: number; recipientId?: number; initialMessage?: string }) => delayed({ id: 1, listingId: data.listingId, listingTitle: listings.find((item) => item.id === data.listingId)?.title ?? "Listing", renterId: _userId, renterName: "You", renterAvatarUrl: null, ownerId: data.recipientId ?? 2, ownerName: "Owner", ownerAvatarUrl: null, type: "direct", lastMessageAt: new Date().toISOString(), lastMessagePreview: data.initialMessage ?? "", unreadCount: 0 }),
  getListingReviews: () => delayed([] as ListingReview[]),
  createListingReview: (data: { listingId: number; bookingId: number; rating: number; comment: string | null }) => delayed({ id: Date.now(), listingId: data.listingId, listingTitle: listings.find((item) => item.id === data.listingId)?.title ?? "", reviewerId: 1, reviewerName: "Juan Dela Cruz", bookingId: data.bookingId, rating: data.rating, comment: data.comment, createdAt: new Date().toISOString() }),
  getUserReviews: () => delayed([] as UserReview[]),
  createUserReview: (data: { reviewedUserId: number; bookingId: number; rating: number; comment: string | null }) => delayed({ id: Date.now(), reviewedUserId: data.reviewedUserId, reviewedUserName: "User", reviewerId: 1, reviewerName: "Juan Dela Cruz", bookingId: data.bookingId, rating: data.rating, comment: data.comment, createdAt: new Date().toISOString() }),
  getNotifications: (userId: number) => delayed(notifications.filter((item) => item.userId === userId)),
  markNotificationRead: async (id: number) => { const item = notifications.find((notification) => notification.id === id); if (item) item.isRead = true; return delayed(undefined as void) },
  markAllNotificationsRead: async (userId: number) => { notifications.forEach((item) => { if (item.userId === userId) item.isRead = true }); return delayed(undefined as void) },
  getDashboardSummary: () => delayed({ totalListings: listings.length, activeListings: listings.length, rentingListings: 2, pendingBookings: 1, unreadNotifications: 1, monthlyRevenue: 196000 }),
  login: (email: string, _password: string, _otpCode?: string) => {
    const user = demoUsers.find((item) => item.email.toLowerCase() === email.toLowerCase()) ?? demoUsers[0]
    return delayed({ requiresOtp: false, expiresInSeconds: 0, token: "prototype-token", user })
  },
  register: (data: { email: string; firstName: string; lastName: string; role?: string }) => {
    const user: User = { id: 10, email: data.email, firstName: data.firstName, lastName: data.lastName, role: data.role ?? "customer", isVerified: true }
    return delayed({ token: "prototype-token", user })
  },
  checkEmail: (email: string) => delayed({ isAvailable: !demoUsers.some((item) => item.email.toLowerCase() === email.toLowerCase()) }),
  getProfile: () => {
    const user = getStoredUser() ?? demoUsers[0]
    return delayed({ ...user, phone: user.phone ?? null, birthday: user.birthday ?? null, province: user.province ?? null, gender: user.gender ?? null, createdAt: user.createdAt ?? "", avatarFileId: null, backgroundFileId: null } as UserProfile)
  },
  uploadProfileImage: (_file: File, purpose: "profile-picture" | "profile-background") => delayed({ id: Date.now(), url: purpose === "profile-picture" ? photo("photo-1494790108377-be9c29b29330") : photo("photo-1497366811353-6870744d04b2") }),
  uploadListingFile: (file: File, _purpose: "photo" | "document") => delayed({ id: Date.now(), url: URL.createObjectURL(file) }),
  getPublicProfile: (userId: number) => {
    const user = demoUsers.find((item) => item.id === userId) ?? demoUsers[0]
    return delayed({ id: user.id, firstName: user.firstName, lastName: user.lastName, role: user.role, isVerified: user.isVerified, avatarUrl: user.avatarUrl ?? null, backgroundImageUrl: user.backgroundImageUrl ?? null })
  },
  updateProfile: (data: UpdateProfilePayload) => {
    const current = getStoredUser() ?? demoUsers[0]
    const user: UserProfile = { ...current, ...data, phone: data.phone, birthday: data.birthday, province: data.province, gender: data.gender, createdAt: current.createdAt ?? "", avatarFileId: null, backgroundFileId: null }
    localStorage.setItem("user", JSON.stringify(user))
    return delayed({ user, token: "prototype-token" })
  },
  changePassword: () => delayed({ message: "Password updated in prototype mode." }),
  sendOtp: () => delayed({ message: "Prototype verification code sent", phone: "", expiresInSeconds: 300, devCode: "123456" }),
  verifyOtp: () => delayed({ verified: true, message: "Verified in prototype mode" }),
  sendEmailOtp: (_email: string, _purpose: "register" | "login") => delayed({ sent: true, expiresInSeconds: 300, devCode: "123456" }),
  verifyEmailOtp: (_email: string, code: string, _purpose: "register" | "login") => delayed({ verified: code.length === 6, message: code.length === 6 ? "Verified" : "Enter 6 digits" }),
  downloadAttachment: (_attachmentId: number) => Promise.resolve(),
}
