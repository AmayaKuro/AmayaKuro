import logging
import re
import subprocess
import tempfile
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

from flask import Flask, abort, request, send_file

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 4096
SITE_ORIGIN = 'https://amayakuro.com'


@app.after_request
def allow_site_download(response):
    if request.path == '/download':
        response.headers['Access-Control-Allow-Origin'] = SITE_ORIGIN
    return response


def video_id(url):
    try:
        parts = urlsplit(url)
    except ValueError:
        return None
    if parts.scheme != 'https':
        return None
    if parts.netloc in ('www.youtube.com', 'youtube.com', 'm.youtube.com') and parts.path == '/watch':
        candidate = parse_qs(parts.query).get('v', [''])[0]
    elif parts.netloc == 'youtu.be':
        candidate = parts.path.removeprefix('/')
    else:
        return None
    return candidate if re.fullmatch(r'[A-Za-z0-9_-]{11}', candidate) else None


@app.get('/healthz')
def health():
    return 'ok'


@app.post('/download')
def download():
    if request.headers.get('Origin') != SITE_ORIGIN:
        abort(403)
    identifier = video_id(request.form.get('url', ''))
    if identifier is None:
        abort(400, 'Enter a YouTube watch URL.')
    with tempfile.TemporaryDirectory() as directory:
        target = Path(directory) / 'video.mp4'
        try:
            subprocess.run([
                'yt-dlp', '--ignore-config', '--no-playlist', '--no-progress',
                '--socket-timeout', '10', '--retries', '1', '--fragment-retries', '1',
                '--max-filesize', '40M', '--match-filter', 'duration <= 900 & !is_live',
                '-f', 'bv*[ext=mp4][height<=720]+ba[ext=m4a]/b[ext=mp4][height<=720]',
                '--merge-output-format', 'mp4', '-o', str(target), '--',
                f'https://www.youtube.com/watch?v={identifier}',
            ], check=True, timeout=45)
        except (subprocess.CalledProcessError, subprocess.TimeoutExpired):
            logging.warning('Download failed for YouTube video %s', identifier)
            abort(502, 'YouTube download failed.')
        if not target.is_file() or not 0 < target.stat().st_size <= 80 * 1024 * 1024:
            abort(422, 'Video is unavailable or exceeds the download limits.')
        size = target.stat().st_size
        with target.open('rb') as video:
            # The response owns a duplicate descriptor; Linux can unlink the file now.
            import os
            stream = os.fdopen(os.dup(video.fileno()), 'rb')
        response = send_file(stream, mimetype='video/mp4', as_attachment=True,
                             download_name=f'{identifier}.mp4', conditional=False, max_age=0)
        response.content_length = size
        return response
