# Community Core - Design

## User Stories

- As a resident, I want to join my estate's community, so that I can receive neighborhood announcements and collaborate with neighbors.
- As a visitor, I want to browse and search public communities, so that I can discover local estates, schools, or cooperatives.
- As a user, I want to view a community's details by ID, so that I can learn about its purpose before joining.
- As a community organizer, I want to create a new community, so that members have a dedicated space to connect.
- As a community member, I want to create posts and comment on discussions, so that I can participate in community conversations.

## Roles

| Level | Role | Can do |
| :--- | :--- | :--- |
| Platform | Guest | View public communities and public posts |
| Platform | User | Create communities, join communities, create posts and comments |
| Platform | Admin | Manage all users, communities, and platform settings |
| Community | Member | View community posts, create posts, and comment |
| Community | Moderator | Edit community details, manage members, and moderate posts |

## Entities

### User

- email, passwordHash, displayName, role, profile { bio, location, skills[] }

### Community

- id, name, description, type (estate, school, cooperative, other), createdAt

### Membership

- id, userId, communityId, role (member, moderator), joinedAt

### Post

- id, communityId, authorId, title, content, createdAt

### Comment

- id, postId, authorId, content, createdAt

## API

| Method | URL | Purpose | Who can call it |
| :--- | :--- | :--- | :--- |
| GET | /api/communities | List all communities or filter with ?search= | Public |
| GET | /api/communities/:id | Get a single community by ID (404 if not found) | Public |
| POST | /api/communities | Create a new community | Authenticated User |
