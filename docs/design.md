# System Design Document

## 1. User Stories
1. **Browse Communities:** As a visitor, I want to view a list of all available communities so I can discover groups that match my interests.
2. **Search Communities:** As a user, I want to filter communities by name so I can quickly find a specific group.
3. **View Community Details:** As a user, I want to view a single community's details by its ID so I can read its description and type before joining.
4. **Create Community:** As an authenticated user, I want to create a new community so I can gather people around a shared topic.
5. **Create Posts:** As a community member, I want to publish posts inside a community so I can share updates and start discussions.
6. **Comment on Posts:** As a community member, I want to reply to posts so I can engage in conversations with other members.

## 2. Roles
* **Platform Level:**
  * **Guest:** Can read public communities, posts, and comments.
  * **Registered User:** Can create communities, join communities, and create posts/comments.
  * **Platform Admin:** Full read/write/delete access across all resources and users.
* **Community Level:**
  * **Member:** Can view community content, create posts, and comment.
  * **Moderator / Owner:** Can edit community settings, pin/delete posts, and manage community members.

## 3. Entities
1. **User:** `id`, `username`, `email`, `passwordHash`, `role`, `createdAt`
2. **Community:** `id`, `name`, `description`, `type` (e.g., public, private), `createdAt`
3. **Membership:** `id`, `userId`, `communityId`, `role` (member, moderator), `joinedAt`
4. **Post:** `id`, `communityId`, `authorId`, `title`, `content`, `createdAt`
5. **Comment:** `id`, `postId`, `authorId`, `content`, `createdAt`

## 4. API Endpoints

| Method | Endpoint | Description | Query / Body | Response |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/communities` | List all communities | `?search=<string>` (optional) | `200 OK` (Array of Communities) |
| `GET` | `/api/communities/:id` | Get a single community | Path param: `id` | `200 OK` (Community) / `404 Not Found` |
| `POST` | `/api/communities` | Create a new community | `{ name, description, type }` | `201 Created` (Created Community) |
