import {spawn} from 'child_process';

const subprocess = spawn('ffmpeg', ['-i', ':99.0', '-video_size', '1024x768', '-framerate', '60', '-f', 'x11grab', '-t', '3s', 'output.mp4']);

subprocess.stderr.on('data', (error) => {
  console.log('Error:', error.toString())
})

subprocess.stdout.on('data', (data) => {
  console.log(`Received chunk ${data}`);
});
