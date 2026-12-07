/* ==========================================================================
   CONECTA SALUD — LÓGICA DE INTERACCIÓN (script/script.js)
   ========================================================================== */

const estadoApp = {
  citaEnReprogramacion: null,
  perfilFamiliarActivo: null
};

document.addEventListener('DOMContentLoaded', () => {
  mostrarNotificacion('Bienvenido a Conecta Salud. Selecciona un perfil para interactuar.', 'info');
});

/* NOTIFICACIONES VISUALES DE ALTO CONTRASTE */
function mostrarNotificacion(mensaje, tipo = 'exito') {
  let toast = document.getElementById('conecta-toast');

  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'conecta-toast';
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      left: '20px',
      maxWidth: '400px',
      marginLeft: 'auto',
      padding: '14px 18px',
      borderRadius: '12px',
      fontWeight: '700',
      fontSize: '0.95rem',
      zIndex: '9999',
      boxShadow: '0 12px 28px rgba(10, 37, 64, 0.25)',
      transition: 'all 0.3s ease',
      border: '2px solid #00A8E8'
    });
    document.body.appendChild(toast);
  }

  if (tipo === 'exito') {
    toast.style.backgroundColor = '#0A2540';
    toast.style.color = '#F8F9FA';
    toast.style.borderColor = '#00A8E8';
  } else if (tipo === 'alerta') {
    toast.style.backgroundColor = '#E0F4FC';
    toast.style.color = '#0A2540';
    toast.style.borderColor = '#0A2540';
  } else {
    toast.style.backgroundColor = '#0A2540';
    toast.style.color = '#E0F4FC';
  }

  toast.textContent = mensaje;
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';

  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(12px)';
  }, 4200);
}

/* CAMBIO ENTRE LAS 3 PANTALLAS */
function cambiarPantalla(idPantalla, boton) {
  document.querySelectorAll('.screen-panel').forEach(panel => {
    panel.classList.remove('active');
  });

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });

  const pantallaSeleccionada = document.getElementById(idPantalla);
  if (pantallaSeleccionada) {
    pantallaSeleccionada.classList.add('active');
  }

  if (boton) {
    boton.classList.add('active');
  }
}

/* PANTALLA 1: RESERVA RÁPIDA Y REPROGRAMACIÓN (PABLO) */
function reservarCitaPablo(event) {
  event.preventDefault();

  const dia = document.getElementById('dia').value;
  const hora = document.getElementById('hora').value;
  const mes = document.getElementById('mes').value;
  const sede = document.getElementById('sede').value;
  const doctor = document.getElementById('doctor').value;
  const lista = document.getElementById('listaCitasPablo');

  if (estadoApp.citaEnReprogramacion) {
    const item = estadoApp.citaEnReprogramacion;
    item.innerHTML = `
      <div>
        <strong>Fecha:</strong> ${dia} de ${mes} &nbsp;|&nbsp; <strong>Hora:</strong> ${hora}
        <p class="small-detail">${sede} — ${doctor} <span style="color:#0077B6; font-weight:700;">(Reprogramada)</span></p>
      </div>
      <button type="button" class="btn-reprogramar" onclick="reprogramarDemo(this)">Reprogramar</button>
    `;
    item.classList.add('new-highlight');
    estadoApp.citaEnReprogramacion = null;

    const btnSubmit = document.querySelector('#formCitaRapida button[type="submit"]');
    if (btnSubmit) btnSubmit.textContent = 'Confirmar Reserva Rápida ✓';

    mostrarNotificacion(`✓ Cita reprogramada para el ${dia} de ${mes} a las ${hora}.`, 'exito');
    return;
  }

  const nuevaCita = document.createElement('div');
  nuevaCita.className = 'reserved-item new-highlight';
  nuevaCita.innerHTML = `
    <div>
      <strong>Fecha:</strong> ${dia} de ${mes} &nbsp;|&nbsp; <strong>Hora:</strong> ${hora}
      <p class="small-detail">${sede} — ${doctor}</p>
    </div>
    <button type="button" class="btn-reprogramar" onclick="reprogramarDemo(this)">Reprogramar</button>
  `;

  lista.prepend(nuevaCita);
  mostrarNotificacion(`✓ ¡Listo Pablo! Cita reservada para el ${dia} de ${mes} (${hora}).`, 'exito');
}

function reprogramarDemo(boton) {
  const item = boton.closest('.reserved-item');
  estadoApp.citaEnReprogramacion = item;

  document.querySelectorAll('.reserved-item').forEach(el => {
    el.style.borderColor = '#E0F4FC';
  });
  item.style.borderColor = '#00A8E8';

  const btnSubmit = document.querySelector('#formCitaRapida button[type="submit"]');
  if (btnSubmit) {
    btnSubmit.textContent = 'Guardar Nuevo Horario ✓';
  }

  document.getElementById('formCitaRapida').scrollIntoView({ behavior: 'smooth', block: 'center' });
  mostrarNotificacion('Elige el nuevo día, hora o sede arriba y presiona "Guardar Nuevo Horario".', 'alerta');
}

/* PANTALLA 2: USUARIOS NUEVOS (LUIS) */
function confirmarRegistroLuis(event) {
  event.preventDefault();

  const nombre = document.getElementById('nombreLuis').value.trim();
  const dni = document.getElementById('dniLuis').value.trim();
  const ubicacion = document.getElementById('ubicacionLuis').value.trim();
  const edad = document.getElementById('edadLuis').value.trim();
  const alergia = document.getElementById('alergiaLuis').value;

  if (!/^\d{8}$/.test(dni)) {
    mostrarNotificacion('⚠️ Por favor ingresa un DNI válido de 8 números.', 'alerta');
    document.getElementById('dniLuis').focus();
    return;
  }

  const lista = document.getElementById('listaResumenLuis');
  lista.innerHTML = `
    <li><strong>Paciente:</strong> ${nombre}</li>
    <li><strong>DNI:</strong> ${dni}</li>
    <li><strong>Distrito:</strong> ${ubicacion} (${edad} años)</li>
    <li><strong>Alergias:</strong> ${alergia}</li>
  `;

  document.getElementById('tarjetaBienvenidaLuis').classList.add('hidden');
  document.getElementById('resumenConfirmacionLuis').classList.remove('hidden');

  mostrarNotificacion('Revisa tu resumen antes de confirmar.', 'info');
}

function finalizarAltaLuis() {
  const nombre = document.getElementById('nombreLuis').value.trim() || 'Luis';
  mostrarNotificacion(`✓ ¡Bienvenido ${nombre}! Tu perfil está activo. Ya puedes agendar sin llenar más datos.`, 'exito');

  setTimeout(() => {
    const tab1 = document.querySelectorAll('.tab-btn')[0];
    cambiarPantalla('pantalla1', tab1);
  }, 1600);
}

/* PANTALLA 3: FAMILIAS MULTI-CUENTA (REGINA) */
function filtrarFamiliar(perfil, chip) {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  if (chip) chip.classList.add('active');

  document.querySelectorAll('.family-card').forEach(card => {
    if (perfil === 'todos' || card.dataset.perfil === perfil) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

function ingresarPerfilFamiliar(nombre, citaInfo) {
  estadoApp.perfilFamiliarActivo = nombre;

  const banner = document.getElementById('detalleFamiliarActivo');
  const titulo = document.getElementById('nombreFamiliarSeleccionado');
  const detalle = document.getElementById('citaFamiliarSeleccionada');

  titulo.textContent = `Perfil activo: ${nombre} (Administrado por Regina)`;
  detalle.textContent = `Próxima atención: ${citaInfo}`;
  banner.classList.remove('hidden');

  const btnReservarPerfil = banner.querySelector('button');
  if (btnReservarPerfil) {
    btnReservarPerfil.onclick = () => agendarCitaRapidaFamiliar(nombre);
  }

  mostrarNotificacion(`Cambiaste al perfil de ${nombre}.`, 'info');
}

function agendarCitaRapidaFamiliar(nombreFamiliar) {
  const clave = nombreFamiliar.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const tarjeta = document.querySelector(`.family-card[data-perfil="${clave}"] .family-schedule-table`);

  if (tarjeta) {
    const nuevaFila = document.createElement('div');
    nuevaFila.className = 'schedule-row';
    nuevaFila.style.backgroundColor = '#E0F4FC';
    nuevaFila.innerHTML = `
      <span><strong>Fecha:</strong> 28 Dic (Nueva)</span>
      <span><strong>Hora:</strong> 10:30 AM</span>
    `;
    tarjeta.appendChild(nuevaFila);
    mostrarNotificacion(`✓ Nueva cita agendada para ${nombreFamiliar} el 28 Dic a las 10:30 AM.`, 'exito');
  }
}
