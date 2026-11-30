from transformers import pipeline

pipe = pipeline("translation", model="Helsinki-NLP/opus-mt-en-es")