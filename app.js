require('dotenv').config()
const express = require('express')
const app = express()

const port = process.env.PORT
const gitUserInfo = {
  "login": "shi538",
"id": 199048732,
"node_id": "U_kgDOC90-HA",
"avatar_url": "https://avatars.githubusercontent.com/u/199048732?v=4",
"gravatar_id": "",
"url": "https://api.github.com/users/shi538",
"html_url": "https://github.com/shi538",
"followers_url": "https://api.github.com/users/shi538/followers",
"following_url": "https://api.github.com/users/shi538/following{/other_user}",
"gists_url": "https://api.github.com/users/shi538/gists{/gist_id}",
"starred_url": "https://api.github.com/users/shi538/starred{/owner}{/repo}",
"subscriptions_url": "https://api.github.com/users/shi538/subscriptions",
"organizations_url": "https://api.github.com/users/shi538/orgs",
"repos_url": "https://api.github.com/users/shi538/repos",
"events_url": "https://api.github.com/users/shi538/events{/privacy}",
"received_events_url": "https://api.github.com/users/shi538/received_events",
"type": "User",
"user_view_type": "public",
"site_admin": false,
"name": "Shivam Gaur",
"company": null,
"blog": "",
"location": null,
"email": null,
"hireable": null,
"bio": null,
"twitter_username": null,
"public_repos": 7,
"public_gists": 0,
"followers": 0,
"following": 0,
"created_at": "2025-02-13T07:22:28Z",
"updated_at": "2025-09-30T09:56:07Z"

}

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/login', (req, res) => {
  res.send('This is a login page')
})
app.get('/youtube', (req, res) => {
  res.send('<h1>This is a youtube page </h1>')
})
app.get('/githubInfo', (req, res)=>{
  res.json(gitUserInfo)
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})