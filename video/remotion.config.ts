import { Config } from "@remotion/cli/config";

// Reuse the site's images and logos (public/) instead of copying them.
Config.setPublicDir("../public");
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
