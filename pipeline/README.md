# Shiv Leela episode pipeline

Every episode is made the same way. Higgsfield is never used. The only paid tool is ElevenLabs, for the Hindi voice.

1. **Story.** Pick the next episode from `../plan.md` and write a Hindi script of about 75–80 seconds:
   - a strong hook question,
   - a story with tension,
   - a teaser for the next episode,
   - "Har Har Mahadev" at the end.
2. **Voice.** Use ElevenLabs `creative_generate_speech`:
   - voice_id `HvtjkB4qXezhvD9lP84O` (Pavan M - Grand Hindu Mythology Narrator)
   - model `eleven_v4`, generations_count 1
   - flow `pmdK1OnJvEeXmlEtSFTa`
   
   Download the mp3 from `fallback_download_url` (storage.googleapis.com), because elevenlabsusercontent.com is blocked. Then get per-word timings with `creative_transcribe_audio` (eleven_scribe_v1, free). Connect it from the TTS node via `creative_add_flow_asset_node` with the generation_id.
3. **Captions.** Edit `mkwords.py`: paste the timings and the romanized Hinglish words. Mark red emphasis words with `*`. Run it to produce `words.js`.
4. **Animation.** Copy the latest `epNN-*/` folder and run `npm i gsap@3.12.5 @fontsource/yatra-one @fontsource/josefin-sans`. Then rewrite the scenes in `index.html`: SVG with a paused GSAP timeline, and `window.seek(t)` drives each frame.
   - Gotcha: x/y/scale tweens on a `<g>` that has a transform attribute wipe its translate. Add the id to the wrapper list after `svg.innerHTML = S`.
   - Run `node snap.js <times...>` to snapshot frames, and check them on a contact sheet.
5. **Render.**
   - Run `node render.js` (set DUR) to get `renders/video_noaudio.mp4`.
   - Mix the audio: voice plus a quiet 110/165 Hz sine drone, `loudnorm=I=-15`, padded to DUR.
   - Mux to `videos/epNN-name.mp4`.
   - Render `thumb.html` to `thumbnails/epNN-name.jpg`.
6. **Post.**
   - Write `posts/epNN-name.md`, then commit and push. Raw GitHub URLs serve as public media.
   - Create two Metricool posts (blogId 9099317, timezone Asia/Kolkata, autoPublish true):
     - Instagram REEL: showReelOnFeed true, isAiGenerated true, videoThumbnailUrl.
     - YouTube short: public, FILM_ANIMATION, madeForKids false, isAiGeneratedContent false, title, tags, videoThumbnailUrl.
   - Verify both with getScheduledPosts.
