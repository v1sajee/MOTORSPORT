document.addEventListener("DOMContentLoaded", async () => {
  const { data, error } = await supabaseClient.auth.getSession();

  if (error) {
    console.error("Error de sesión:", error.message);
    return;
  }

  if (data.session) {
    console.log("Sesión iniciada:", data.session.user.email);
  } else {
    console.log("No hay una sesión activa.");
  }
});