require('dotenv').config()

const express = require('express')
const app = express()
const port = 3000

const githubData = {
  "login": "Aroraboy",
  "id": 141400127,
  "node_id": "U_kgDOCG2YPw",
  "avatar_url": "https://avatars.githubusercontent.com/u/141400127?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/Aroraboy",
  "html_url": "https://github.com/Aroraboy",
  "followers_url": "https://api.github.com/users/Aroraboy/followers",
  "following_url": "https://api.github.com/users/Aroraboy/following{/other_user}",
  "gists_url": "https://api.github.com/users/Aroraboy/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/Aroraboy/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/Aroraboy/subscriptions",
  "organizations_url": "https://api.github.com/users/Aroraboy/orgs",
  "repos_url": "https://api.github.com/users/Aroraboy/repos",
  "events_url": "https://api.github.com/users/Aroraboy/events{/privacy}",
  "received_events_url": "https://api.github.com/users/Aroraboy/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Divyansh Arora",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": "Smart Contract Developer\r\n",
  "twitter_username": null,
  "public_repos": 9,
  "public_gists": 0,
  "followers": 3,
  "following": 4,
  "created_at": "2023-08-04T07:42:09Z",
  "updated_at": "2025-09-26T03:34:30Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
  res.send('hiteshdotcom')
})

app.get('/login', (req, res) => {
  res.send('<h1>please login</h1>')
})

app.get('/github', (req, res) => {
    res.json(githubData)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
