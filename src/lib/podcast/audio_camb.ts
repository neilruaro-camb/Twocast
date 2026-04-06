import { AudioResult, VoiceOption } from './types';

export async function genVoiceCambAI(text: string, voiceOption: VoiceOption): Promise<AudioResult> {
    const apiKey = process.env.CAMBAI_API_KEY;
    if (!apiKey) {
        throw new Error('CAMBAI_API_KEY environment variable is not set');
    }

    const speechModel = process.env.CAMBAI_SPEECH_MODEL || 'mars-flash';
    const language = process.env.CAMBAI_LANGUAGE || 'en-us';

    const response = await fetch('https://client.camb.ai/apis/tts-stream', {
        method: 'POST',
        headers: {
            'x-api-key': apiKey,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            text: text,
            voice_id: parseInt(voiceOption.id),
            language: language,
            speech_model: speechModel,
            output_configuration: { format: 'mp3' },
        }),
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`CAMB AI TTS error: ${response.status} - ${errorText}`);
    }

    const arrayBuffer = await response.arrayBuffer();
    return { audio: Buffer.from(arrayBuffer), format: 'mp3' };
}
