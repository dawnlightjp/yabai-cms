import React from 'react';

interface AudioPlayerProps {
  audioUrl: string;
  audioTitle?: string;
  audioDuration?: number;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ audioUrl, audioTitle, audioDuration }) => {
  if (!audioUrl) {
    return null;
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="audio-player my-6 p-4 bg-gray-50 rounded-lg border">
      <div className="flex items-center gap-4">
        <div className="flex-shrink-0">
          <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v6.114a4.369 4.369 0 00-1.045-.7 3.743 3.743 0 00-2.91 0 2.92 2.92 0 00-1.378 1.233A2.99 2.99 0 000 14.026a2.99 2.99 0 00.67 2.379A2.92 2.92 0 002.05 17.94a3.743 3.743 0 002.91 0A4.369 4.369 0 006 17.16V9.123l8-1.6v4.441a4.369 4.369 0 00-1.045-.7 3.743 3.743 0 00-2.91 0 2.92 2.92 0 00-1.378 1.233A2.99 2.99 0 008 14.926a2.99 2.99 0 00.67 2.379 2.92 2.92 0 001.382 1.281 3.743 3.743 0 002.91 0A4.369 4.369 0 0014 17.66V5a1 1 0 00-.804-.98z"/>
          </svg>
        </div>
        <div className="flex-grow">
          {audioTitle && (
            <h4 className="text-sm font-medium text-gray-900 mb-1">{audioTitle}</h4>
          )}
          <audio controls className="w-full h-8" src={audioUrl}>
            Your browser does not support the audio element.
          </audio>
          {audioDuration && (
            <p className="text-xs text-gray-500 mt-1">Duration: {formatDuration(audioDuration)}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AudioPlayer;
