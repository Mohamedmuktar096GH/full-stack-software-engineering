# Community Core - Design

## User Stories
- As a visitor, I want to browse public communities so that I can discover local estates, schools, or cooperatives.
- As a user, I want to search communities by name so that I can quickly find a specific group.
- As a user, I want to view a community's details by ID so that I can understand its purpose before joining.
- As a resident, I want to join my estate's community so that I can stay informed about neighborhood updates.
- As a community organizer, I want to create a new community so that members can gather and collaborate.
- As a community member, I want to create posts and comment on discussions so that I can engage with my peers.

## Roles

| Level | Role | Can do |
| :--- | :--- | :--- |
| Platform | Guest | View public communities and public posts |
| Platform | User | Create communities, join communities, create posts and comments |
| Platform | Admin | Manage all platform users, communities, and content |
| Community | Member | View community posts, create posts, and comment |
| Community | Moderator / Admin | Edit community details, manage members, and moderate posts |

## Entities

### User
- `id`, `email`, `passwordHash`, `displayName`, `role`, `profile { bio, location, skills[] }`, `createdAt`

### Community
- `id`, `name`, `description`, `type` (`estate` | `school` | `cooperative` | `other`), `createdAt`

### Membership
- `id`, `userId`, `communityId`, `role` (`member` | `moderator`), `joinedAt`

### Post
- `id`, `communityId`, `authorId`, `title`, `content`, `createdAt`

### Comment
- `id`, `postId`, `authorId`, `content`, `createdAt`

## API

| Method | URL | Purpose | Who can call it |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/communities` | List all communities (supports `?search=`) | Public / Guest |
| `GET` | `/api/communities/:id` | Get a single community by ID (404 if missing) | Public / Guest |
| `POST` | `/api/communities` | Create a new community | Authenticated User |
