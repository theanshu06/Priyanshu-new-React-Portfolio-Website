// Paste this into Extensions > Apps Script on your Google Sheet, then deploy as a Web App.
// Setup instructions are in apps-script/README.md (contact form) and
// apps-script/README-live-widgets.md (Spotify "now playing" + Trakt "currently watching").

// ============ CONTACT FORM (unchanged) ============
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  var timestamp = new Date();

  sheet.appendRow([timestamp, data.firstName, data.lastName, data.email, data.message]);

  MailApp.sendEmail({
    to: 'theanshu415@gmail.com',
    subject: 'New website contact: ' + data.firstName + ' ' + data.lastName,
    body:
      'Name: ' + data.firstName + ' ' + data.lastName + '\n' +
      'Email: ' + data.email + '\n\n' +
      'Message:\n' + data.message,
  });

  return jsonOutput({ status: 'success' });
}

// ============ ROUTER FOR LIVE WIDGETS ============
function doGet(e) {
  var action = e.parameter.action;

  if (action === 'spotify_auth') return spotifyAuthRedirect();
  if (action === 'spotify_callback') return spotifyCallback(e);
  if (action === 'trakt_auth') return traktAuthRedirect();
  if (action === 'trakt_callback') return traktCallback(e);
  if (action === 'now_playing') return jsonOutput(getNowPlaying());
  if (action === 'watching') return jsonOutput(getWatching());

  return jsonOutput({ error: 'Unknown or missing action parameter' });
}

function jsonOutput(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function getWebAppUrl() {
  return ScriptApp.getService().getUrl();
}

// ============ SPOTIFY ============
// One-time setup: visit <your web app url>?action=spotify_auth and click through it.
function spotifyAuthRedirect() {
  var props = PropertiesService.getScriptProperties();
  var clientId = props.getProperty('SPOTIFY_CLIENT_ID');
  var redirectUri = getWebAppUrl() + '?action=spotify_callback';
  var scope = 'user-read-currently-playing user-read-playback-state';
  var url =
    'https://accounts.spotify.com/authorize?client_id=' + clientId +
    '&response_type=code&redirect_uri=' + encodeURIComponent(redirectUri) +
    '&scope=' + encodeURIComponent(scope);
  return HtmlService.createHtmlOutput('<a href="' + url + '">Click here to authorize Spotify</a>');
}

function spotifyCallback(e) {
  var code = e.parameter.code;
  var props = PropertiesService.getScriptProperties();
  var redirectUri = getWebAppUrl() + '?action=spotify_callback';

  var resp = UrlFetchApp.fetch('https://accounts.spotify.com/api/token', {
    method: 'post',
    payload: {
      grant_type: 'authorization_code',
      code: code,
      redirect_uri: redirectUri,
      client_id: props.getProperty('SPOTIFY_CLIENT_ID'),
      client_secret: props.getProperty('SPOTIFY_CLIENT_SECRET'),
    },
    muteHttpExceptions: true,
  });
  var data = JSON.parse(resp.getContentText());
  if (!data.refresh_token) {
    return HtmlService.createHtmlOutput('Spotify auth failed: ' + resp.getContentText());
  }
  props.setProperty('SPOTIFY_REFRESH_TOKEN', data.refresh_token);
  return HtmlService.createHtmlOutput('Spotify connected! You can close this tab.');
}

function getSpotifyAccessToken() {
  var props = PropertiesService.getScriptProperties();
  var resp = UrlFetchApp.fetch('https://accounts.spotify.com/api/token', {
    method: 'post',
    payload: {
      grant_type: 'refresh_token',
      refresh_token: props.getProperty('SPOTIFY_REFRESH_TOKEN'),
      client_id: props.getProperty('SPOTIFY_CLIENT_ID'),
      client_secret: props.getProperty('SPOTIFY_CLIENT_SECRET'),
    },
    muteHttpExceptions: true,
  });
  return JSON.parse(resp.getContentText()).access_token;
}

function getNowPlaying() {
  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty('SPOTIFY_REFRESH_TOKEN')) {
    return { isPlaying: false, notConnected: true };
  }
  var token = getSpotifyAccessToken();
  var resp = UrlFetchApp.fetch('https://api.spotify.com/v1/me/player/currently-playing', {
    headers: { Authorization: 'Bearer ' + token },
    muteHttpExceptions: true,
  });
  if (resp.getResponseCode() === 204 || resp.getResponseCode() >= 400) return { isPlaying: false };
  var data = JSON.parse(resp.getContentText());
  if (!data || !data.item) return { isPlaying: false };
  return {
    isPlaying: data.is_playing,
    track: data.item.name,
    artist: data.item.artists.map(function (a) { return a.name; }).join(', '),
    albumArt: data.item.album.images[0] ? data.item.album.images[0].url : null,
    url: data.item.external_urls.spotify,
  };
}

// ============ TRAKT ============
// One-time setup: visit <your web app url>?action=trakt_auth and click through it.
function traktAuthRedirect() {
  var props = PropertiesService.getScriptProperties();
  var clientId = props.getProperty('TRAKT_CLIENT_ID');
  var redirectUri = getWebAppUrl() + '?action=trakt_callback';
  var url =
    'https://trakt.tv/oauth/authorize?response_type=code&client_id=' + clientId +
    '&redirect_uri=' + encodeURIComponent(redirectUri);
  return HtmlService.createHtmlOutput('<a href="' + url + '">Click here to authorize Trakt</a>');
}

function traktCallback(e) {
  var code = e.parameter.code;
  var props = PropertiesService.getScriptProperties();
  var redirectUri = getWebAppUrl() + '?action=trakt_callback';

  var resp = UrlFetchApp.fetch('https://api.trakt.tv/oauth/token', {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify({
      code: code,
      client_id: props.getProperty('TRAKT_CLIENT_ID'),
      client_secret: props.getProperty('TRAKT_CLIENT_SECRET'),
      redirect_uri: redirectUri,
      grant_type: 'authorization_code',
    }),
    muteHttpExceptions: true,
  });
  var data = JSON.parse(resp.getContentText());
  if (!data.refresh_token) {
    return HtmlService.createHtmlOutput('Trakt auth failed: ' + resp.getContentText());
  }
  props.setProperty('TRAKT_REFRESH_TOKEN', data.refresh_token);
  props.setProperty('TRAKT_ACCESS_TOKEN', data.access_token);
  return HtmlService.createHtmlOutput('Trakt connected! You can close this tab.');
}

function getTraktAccessToken() {
  var props = PropertiesService.getScriptProperties();
  var resp = UrlFetchApp.fetch('https://api.trakt.tv/oauth/token', {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify({
      refresh_token: props.getProperty('TRAKT_REFRESH_TOKEN'),
      client_id: props.getProperty('TRAKT_CLIENT_ID'),
      client_secret: props.getProperty('TRAKT_CLIENT_SECRET'),
      redirect_uri: getWebAppUrl() + '?action=trakt_callback',
      grant_type: 'refresh_token',
    }),
    muteHttpExceptions: true,
  });
  var data = JSON.parse(resp.getContentText());
  if (data.access_token) {
    props.setProperty('TRAKT_ACCESS_TOKEN', data.access_token);
    props.setProperty('TRAKT_REFRESH_TOKEN', data.refresh_token);
  }
  return data.access_token;
}

function getWatching() {
  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty('TRAKT_ACCESS_TOKEN')) {
    return { isWatching: false, notConnected: true };
  }
  var token = props.getProperty('TRAKT_ACCESS_TOKEN');
  var clientId = props.getProperty('TRAKT_CLIENT_ID');

  var resp = UrlFetchApp.fetch('https://api.trakt.tv/users/me/watching', {
    headers: {
      Authorization: 'Bearer ' + token,
      'trakt-api-version': '2',
      'trakt-api-key': clientId,
    },
    muteHttpExceptions: true,
  });

  if (resp.getResponseCode() === 401) {
    token = getTraktAccessToken();
    resp = UrlFetchApp.fetch('https://api.trakt.tv/users/me/watching', {
      headers: {
        Authorization: 'Bearer ' + token,
        'trakt-api-version': '2',
        'trakt-api-key': clientId,
      },
      muteHttpExceptions: true,
    });
  }

  if (resp.getResponseCode() === 204 || resp.getResponseCode() >= 400) return { isWatching: false };
  var data = JSON.parse(resp.getContentText());
  if (!data || !data.type) return { isWatching: false };

  if (data.type === 'movie') {
    return { isWatching: true, type: 'movie', title: data.movie.title, year: data.movie.year };
  }
  return {
    isWatching: true,
    type: 'episode',
    title: data.show.title,
    episode: 'S' + data.episode.season + 'E' + data.episode.number + ' — ' + data.episode.title,
  };
}
