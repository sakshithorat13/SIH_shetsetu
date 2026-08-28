from groq import Groq

from app.config import GROQ_API_KEY


client = Groq(api_key=GROQ_API_KEY)


def transcribe_audio(audio_file):

    transcription = client.audio.transcriptions.create(
        file=audio_file,
        model="whisper-large-v3-turbo",
        response_format="text"
    )

    return transcription