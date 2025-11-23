flowchart TD
  Start --> A[Landing Page]
  A --> B{User Logged In?}
  B -->|No| C[Login Page]
  B -->|Yes| D[Browse Films]
  C --> E[Authenticate]
  E --> B
  D --> F[Film Details]
  F --> G[Submit Review]
  G --> H{AI Moderation}
  H -->|Approved| I[Store Review]
  H -->|Rejected| J[Show Rejection]
  I --> K[Update UI]
  J --> K
  K --> End[End]