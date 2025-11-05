class Notificacion { enviar() { alert("Notificación genérica"); } }
class Email extends Notificacion { enviar() { alert("Enviando email"); } }
class SMS extends Notificacion { enviar() { alert("Enviando SMS"); } }
class Push extends Notificacion { enviar() { alert("Enviando push"); } }
function procesarNotif(lista) { lista.forEach(n=>n.enviar()); }
