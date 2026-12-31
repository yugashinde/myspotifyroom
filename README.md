# minimum viable product 
next.js app that uses spotify api
- gets top artists and creates a digital room
- create a widget that is visible on laptop with the song currently playing
- room customization
        day/night mode
        wall colors customizations

# Setup and login
Create the app in Spotify's developer dashboard
add secrets to .env
Build /login and /callback routes, with token refresh

# Database 
login data saves top artist data to output trinkets

# Spotify endpoints
Fetch top artists 
Fetch the currently playing song Handle nothing playing, expired tokens and rate limits

# Room 
Design one 2D background with fixed spots Place artist images in those spots Save one theme or layout choice

# Now-playing view
Show cover art, song and artist Size it for a small browser window

# Testing and buffer
Test login, logout and token expiry Check that .env and the database file are in .gitignore Fix bugs and write a short README