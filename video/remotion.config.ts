import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setCodec('h264');
Config.setCrf(22);
Config.setPixelFormat('yuv420p');
Config.setOverwriteOutput(true);
// Uncomment to use an already-installed Chrome instead of Remotion's download:
// Config.setBrowserExecutable('/path/to/chrome');
