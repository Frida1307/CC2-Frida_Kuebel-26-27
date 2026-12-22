# CC2-Frida_Kuebel-26-27
https://developer.mozilla.org/de/docs/Web/Media/Guides/Audio_and_video_delivery/Cross-browser_audio_basics <br>
<script src="https://unpkg.com/tone"></script> <br> <br>
Die Seite: https://frida1307.github.io/CC2-Frida_Kuebel-26-27/
<br> <br>

<script src="http://unpkg.com/tone"></script> <br>
const player = new Tone.Player( <br>
	"https://tonejs.github.io/audio/berklee/gong_1.mp3" <br>
).toDestination(); <br>
Tone.loaded().then(() => { <br>
	player.start(); <br>
});
