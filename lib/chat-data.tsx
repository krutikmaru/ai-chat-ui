export interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export interface Chat {
  id: string
  title: string
  timestamp: Date
  messages: Message[]
}

export const dummyChats: Chat[] = [
  {
    id: "1",
    title: "Help me write a React component",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    messages: [
      {
        id: "1-1",
        role: "user",
        content: "Can you help me write a React component for a user profile card?",
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
      },
      {
        id: "1-2",
        role: "assistant",
        content:
          'I\'d be happy to help you create a user profile card component! Here\'s a clean, reusable React component:\n\n```tsx\ninterface UserProfileProps {\n  name: string\n  email: string\n  avatar?: string\n  role?: string\n}\n\nexport function UserProfile({ name, email, avatar, role }: UserProfileProps) {\n  return (\n    <div className="bg-white rounded-lg shadow-md p-6 max-w-sm">\n      <div className="flex items-center space-x-4">\n        <img \n          src={avatar || \'/default-avatar.png\'} \n          alt={name}\n          className="w-16 h-16 rounded-full object-cover"\n        />\n        <div>\n          <h3 className="text-lg font-semibold text-gray-900">{name}</h3>\n          <p className="text-gray-600">{email}</p>\n          {role && <span className="text-sm text-blue-600">{role}</span>}\n        </div>\n      </div>\n    </div>\n  )\n}\n```\n\nThis component includes props for customization and handles optional fields gracefully. Would you like me to add any additional features?',
        timestamp: new Date(Date.now() - 1000 * 60 * 29),
      },
    ],
  },
  {
    id: "2",
    title: "Explain TypeScript generics",
    timestamp: new Date(Date.now() - 1000 * 60 * 45),
    messages: [
      {
        id: "2-1",
        role: "user",
        content: "I'm struggling to understand TypeScript generics. Can you explain them with examples?",
        timestamp: new Date(Date.now() - 1000 * 60 * 45),
      },
      {
        id: "2-2",
        role: "assistant",
        content:
          "TypeScript generics allow you to create reusable components that work with multiple types while maintaining type safety. Think of them as \"type variables\" that get filled in when you use the function or class.\n\nHere's a simple example:\n\n```typescript\n// Without generics - limited to one type\nfunction getFirstItem(items: string[]): string {\n  return items[0]\n}\n\n// With generics - works with any type\nfunction getFirstItem<T>(items: T[]): T {\n  return items[0]\n}\n\n// Usage\nconst firstString = getFirstItem(['a', 'b', 'c']) // Type: string\nconst firstNumber = getFirstItem([1, 2, 3]) // Type: number\n```\n\nThe `<T>` is a type parameter that gets replaced with the actual type when called. This gives you flexibility while keeping type safety!",
        timestamp: new Date(Date.now() - 1000 * 60 * 44),
      },
      {
        id: "2-3",
        role: "user",
        content: "That makes sense! Can you show me a more complex example with interfaces?",
        timestamp: new Date(Date.now() - 1000 * 60 * 43),
      },
      {
        id: "2-4",
        role: "assistant",
        content:
          "Here's a more advanced example using generics with interfaces:\n\n```typescript\n// Generic interface for API responses\ninterface ApiResponse<T> {\n  data: T\n  status: number\n  message: string\n}\n\n// Specific data types\ninterface User {\n  id: number\n  name: string\n  email: string\n}\n\ninterface Product {\n  id: number\n  title: string\n  price: number\n}\n\n// Generic function that works with any API response\nasync function fetchData<T>(url: string): Promise<ApiResponse<T>> {\n  const response = await fetch(url)\n  return response.json()\n}\n\n// Usage with type safety\nconst userResponse = await fetchData<User>('/api/users/1')\n// userResponse.data is typed as User\n\nconst productResponse = await fetchData<Product>('/api/products/1')\n// productResponse.data is typed as Product\n```\n\nThis pattern is incredibly useful for API clients, data structures, and any reusable code that needs to work with different types!",
        timestamp: new Date(Date.now() - 1000 * 60 * 42),
      },
    ],
  },
  {
    id: "3",
    title: "Build a landing page",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    messages: [
      {
        id: "3-1",
        role: "user",
        content: "I need to build a landing page for my SaaS product. What sections should I include?",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      },
      {
        id: "3-2",
        role: "assistant",
        content:
          "Great question! A effective SaaS landing page should include these key sections:\n\n**1. Hero Section**\n- Clear value proposition\n- Compelling headline\n- Call-to-action button\n- Hero image/video\n\n**2. Problem/Solution**\n- Identify the pain point\n- Show how your product solves it\n\n**3. Features & Benefits**\n- Key features with benefits\n- Use icons and visuals\n\n**4. Social Proof**\n- Customer testimonials\n- Logos of companies using your product\n- Usage statistics\n\n**5. Pricing**\n- Clear pricing tiers\n- Feature comparison\n\n**6. FAQ**\n- Address common concerns\n\n**7. Footer**\n- Contact info\n- Legal links\n- Social media\n\nWould you like me to help you create any specific section or the entire page structure?",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2 + 30),
      },
    ],
  },
  {
    id: "4",
    title: "Database schema design",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
    messages: [
      {
        id: "4-1",
        role: "user",
        content: "I'm designing a database schema for a blog platform. What tables should I create?",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
      },
      {
        id: "4-2",
        role: "assistant",
        content:
          "For a blog platform, here's a solid database schema structure:\n\n**Core Tables:**\n\n```sql\n-- Users table\nCREATE TABLE users (\n  id SERIAL PRIMARY KEY,\n  username VARCHAR(50) UNIQUE NOT NULL,\n  email VARCHAR(255) UNIQUE NOT NULL,\n  password_hash VARCHAR(255) NOT NULL,\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\n  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);\n\n-- Posts table\nCREATE TABLE posts (\n  id SERIAL PRIMARY KEY,\n  title VARCHAR(255) NOT NULL,\n  slug VARCHAR(255) UNIQUE NOT NULL,\n  content TEXT NOT NULL,\n  excerpt TEXT,\n  author_id INTEGER REFERENCES users(id),\n  status VARCHAR(20) DEFAULT 'draft',\n  published_at TIMESTAMP,\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\n  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);\n\n-- Categories table\nCREATE TABLE categories (\n  id SERIAL PRIMARY KEY,\n  name VARCHAR(100) NOT NULL,\n  slug VARCHAR(100) UNIQUE NOT NULL,\n  description TEXT\n);\n\n-- Tags table\nCREATE TABLE tags (\n  id SERIAL PRIMARY KEY,\n  name VARCHAR(50) NOT NULL,\n  slug VARCHAR(50) UNIQUE NOT NULL\n);\n```\n\nWould you like me to continue with the relationship tables and comments system?",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4 + 45),
      },
    ],
  },
  {
    id: "5",
    title: "API authentication best practices",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6),
    messages: [
      {
        id: "5-1",
        role: "user",
        content: "What are the best practices for API authentication in 2024?",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6),
      },
      {
        id: "5-2",
        role: "assistant",
        content:
          "Here are the current best practices for API authentication:\n\n**1. Use JWT with Short Expiration**\n- Access tokens: 15-30 minutes\n- Refresh tokens: 7-30 days\n- Store refresh tokens securely\n\n**2. Implement OAuth 2.0 / OpenID Connect**\n- Industry standard\n- Supports multiple grant types\n- Good for third-party integrations\n\n**3. API Keys for Service-to-Service**\n- Use for server-to-server communication\n- Rotate regularly\n- Store in environment variables\n\n**4. Rate Limiting**\n- Prevent abuse\n- Use sliding window or token bucket\n- Different limits per user tier\n\n**5. HTTPS Only**\n- Never send credentials over HTTP\n- Use TLS 1.2 or higher\n\n**6. Input Validation**\n- Validate all inputs\n- Sanitize data\n- Use parameterized queries\n\nWould you like me to show you implementation examples for any of these?",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6 + 60),
      },
    ],
  },
  {
    id: "6",
    title: "CSS Grid vs Flexbox",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
    messages: [
      {
        id: "6-1",
        role: "user",
        content: "When should I use CSS Grid vs Flexbox? I'm always confused about which one to choose.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
      },
      {
        id: "6-2",
        role: "assistant",
        content:
          'Great question! Here\'s a simple way to think about it:\n\n**Use Flexbox for:**\n- 1D layouts (row OR column)\n- Component-level layouts\n- Centering items\n- Distributing space between items\n- Navigation bars, button groups\n\n**Use CSS Grid for:**\n- 2D layouts (rows AND columns)\n- Page-level layouts\n- Complex positioning\n- Overlapping elements\n- Card grids, dashboards\n\n**Quick Examples:**\n\n```css\n/* Flexbox - Center a button */\n.button-container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n\n/* Grid - Page layout */\n.page-layout {\n  display: grid;\n  grid-template-areas: \n    "header header"\n    "sidebar main"\n    "footer footer";\n  grid-template-columns: 250px 1fr;\n}\n```\n\n**Rule of thumb:** Start with Flexbox for simpler layouts, use Grid when you need precise 2D control!',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 + 30),
      },
    ],
  },
]

export function getChatById(id: string): Chat | undefined {
  return dummyChats.find((chat) => chat.id === id)
}

export function getChatGroups() {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000)
  const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)

  const groups = [
    {
      label: "Recent",
      chats: dummyChats.filter((chat) => chat.timestamp > new Date(now.getTime() - 60 * 60 * 1000)),
    },
    {
      label: "Today",
      chats: dummyChats.filter(
        (chat) => chat.timestamp >= today && chat.timestamp < new Date(now.getTime() - 60 * 60 * 1000),
      ),
    },
    {
      label: "Yesterday",
      chats: dummyChats.filter((chat) => chat.timestamp >= yesterday && chat.timestamp < today),
    },
    {
      label: "Last 7 days",
      chats: dummyChats.filter((chat) => chat.timestamp >= lastWeek && chat.timestamp < yesterday),
    },
  ]

  return groups.filter((group) => group.chats.length > 0)
}
