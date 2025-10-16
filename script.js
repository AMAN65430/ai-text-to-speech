const textInput = document.getElementById("text");
const voiceSelect = document.getElementById("voices");
const rateInput = document.getElementById("rate");
const pitchInput = document.getElementById("pitch");
const speakBtn = document.getElementById("speakBtn");

let voices = [];

function loadVoices() {
  voices = window.speechSynthesis.getVoices();
  voiceSelect.innerHTML = '';
  voices.forEach((voice) => {
    const option = document.createElement("option");
    option.value = voice.name;
    option.textContent = `${voice.name} (${voice.lang})`;
    voiceSelect.appendChild(option);
  });
}

window.speechSynthesis.onvoiceschanged = loadVoices;

speakBtn.addEventListener("click", () => {
  const text = textInput.value;
  if (text.trim() === "") return alert("Please enter some text!");

  const utterance = new SpeechSynthesisUtterance(text);
  const selectedVoice = voices.find(v => v.name === voiceSelect.value);
  if (selectedVoice) utterance.voice = selectedVoice;
  utterance.rate = parseFloat(rateInput.value);
  utterance.pitch = parseFloat(pitchInput.value);

  window.speechSynthesis.speak(utterance);
});
