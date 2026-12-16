FROM denoland/deno:bin-2.5.6 AS deno
FROM python:3.13-slim
COPY --from=deno /deno /usr/local/bin/deno
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg ca-certificates \
    && rm -rf /var/lib/apt/lists/* \
    && pip install --no-cache-dir 'yt-dlp[default]' 'Flask>=3.1,<4' 'gunicorn>=23,<24'
WORKDIR /app
COPY app.py .
USER 10001:10001
EXPOSE 8080
CMD ["gunicorn", "--bind=0.0.0.0:8080", "--workers=2", "--timeout=55", "app:app"]
