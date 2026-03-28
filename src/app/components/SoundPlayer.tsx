import { useEffect, useRef, useCallback } from 'react';

export interface SoundType {
  attack: 'laser';
  defend: 'shield';
  recruit: 'beep';
  fight: 'fight-start';
  victory: 'victory';
  crack: 'crack';
  error: 'error';
  ui: 'ui-click';
}

const SOUND_MAP: Record<keyof SoundType, string> = {
  attack: 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGnK0+ZSEAY9mv1tGxXgfQV2/LMeSwFJHfH8N2QQAoUXrTp66hVFApGnK0+ZSEAY9mv1tGxXgfQV2/LMeSwFJHfH8N2QQAoUXrTp66hVFApGnK0+ZSEAY9mv1tGxXgfQV2/LMeSwFJ',
  defend: 'data:audio/wav;base64,UklGRl8GAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoCAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGnK0+ZSEAY9mv1tGxXgfQV2/LMeSwFJHfH8N2QQAoUXrTp66hVFApGnK0+ZSEAY9mv1tGxXgfQV2/LMeSwFJHfH8N2QQAoUXrTp66hVFApGnK0+ZS',
  recruit: 'data:audio/wav;base64,UklGRk4GAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIBAAgCBl4qFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGnK0+ZSEAY9mv1tGxXgfQV2/LMeSwFJHfH8N2QQAoUXrTp66hVFApGnK0+ZSEAY9mv1tGxXgfQV2/LMeSwFJHfH8N2QQAoUXrTp66hVFApGnK',
  fight: 'data:audio/wav;base64,UklGRocGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YRIAAgYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGnK0+ZSEAY9mv1tGxXgfQV2/LMeSwFJHfH8N2QQAoUXrTp66hVFApGnK0+ZSEAY9mv1tGxXgfQV2/LMeSwFJHfH8N2QQAoUXrTp66h',
  victory: 'data:audio/wav;base64,UklGRp4GAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YRIBAgYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGnK0+ZSEAY9mv1tGxXgfQV2/LMeSwFJHfH8N2QQAoUXrTp66hVFApGnK0+ZSEAY9mv1tGxXgfQV2/LMeSwFJHfH8N2QQAoUXrTp66hVFApG',
  crack: 'data:audio/wav;base64,UklGRlQGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIBAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGnK0+ZSEAY9mv1tGxXgfQV2/LMeSwFJHfH8N2QQAoUXrTp66hVFApGnK0+ZSEAY9mv1tGxXgfQV2/LMeSwFJHfH8N2QQAoUXrTp66h',
  error: 'data:audio/wav;base64,UklGRj4GAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIBAAgCBl4qFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGnK0+ZSEAY9mv1tGxXgfQV2/LMeSwFJHfH8N2QQAoUXrTp66hVFApGnK0+ZSEAY9mv1tGxXgfQV2/LMeSwFJHfH8N2QQAoUXrTp66hVFApGnK0+Z',
  ui: 'data:audio/wav;base64,UklGRl8GAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGnK0+ZSEAY9mv1tGxXgfQV2/LMeSwFJHfH8N2QQAoUXrTp66hVFApGnK0+ZSEAY9mv1tGxXgfQV2/LMeSwFJHfH8N2QQAoUXrTp66hVFApG',
};

export function useSounds(initialVolume = 0.5) {
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const buffersRef = useRef<Record<string, AudioBuffer>>({});

  const initAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      gainNodeRef.current = audioContextRef.current.createGain();
      gainNodeRef.current.connect(audioContextRef.current.destination);
      gainNodeRef.current.gain.setValueAtTime(initialVolume, audioContextRef.current.currentTime);
    }
  }, [initialVolume]);

  const preloadSound = useCallback(async (type: keyof SoundType) => {
    initAudioContext();
    if (buffersRef.current[type]) return;

    const response = await fetch(SOUND_MAP[type]);
    const arrayBuffer = await response.arrayBuffer();
    const audioBuffer = await audioContextRef.current!.decodeAudioData(arrayBuffer);
    buffersRef.current[type] = audioBuffer;
  }, []);

  const playSound = useCallback(async (type: keyof SoundType) => {
    if (!audioContextRef.current) return;

    await preloadSound(type);

    const source = audioContextRef.current.createBufferSource();
    source.buffer = buffersRef.current[type];
    source.connect(gainNodeRef.current!);
    source.start(0);
  }, [preloadSound]);

  const setVolume = useCallback((volume: number) => {
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.setValueAtTime(Math.max(0, Math.min(1, volume)), audioContextRef.current!.currentTime);
    }
  }, []);

  const preloadAll = useCallback(async () => {
  await Promise.all((Object.keys(SOUND_MAP) as Array<keyof SoundType>).map(preloadSound));
  }, [preloadSound]);

  useEffect(() => {
    preloadAll();
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [preloadAll]);

  return { playSound, setVolume, preloadAll };
}

// Standalone hook usage: const { playSound } = useSounds(0.7);
// playSound('attack');

