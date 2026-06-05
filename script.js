import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const supabase = createClient(
  'https://hlmdpuhhmnbhxguydqkj.supabase.co', 
  ''      // ← remplace par ta clé anon
)

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = document.querySelector('form')
  const nom = document.querySelector('#nom').value;
  const email = document.querySelector('#email').value;
  const message = document.querySelector('#message').value;

  if (nom === "" || email === "" || message === "") {
    document.querySelector('#noconfirmation').style.display = "block";
    document.querySelector('#noconfirmation').textContent = "Veuillez remplir tous les champs.";
    return;
  }

  const { error } = await supabase
    .from('contacts') 
    .insert({ nom, email, message })

  if (error) {
    document.querySelector('#noconfirmation').style.display = "block";
    document.querySelector('#noconfirmation').textContent = "Erreur lors de l'envoi, réessayez.";
    console.error(error)
  } else {
    document.querySelector('#noconfirmation').style.display = "none";
    document.querySelector('#confirmation').textContent = "Merci pour votre message, nous vous répondrons dans les plus brefs délais.";
    document.querySelector('#confirmation').style.display = "block";
    form.reset(); 
  }
});