#!/bin/bash

# Add missing Spanish translations after specific lines

# Dashboard section - add after adminSubtitle in Spanish section
sed -i "/^    'dashboard\.adminSubtitle':.*plataforma',$/a\    'dashboard.browseAvailableSessions': 'Explorar Sesiones Disponibles',\n    'dashboard.newSessionRequest': 'Nueva Solicitud de Sesión',\n    'dashboard.parentSubtitle': '¿Listo para reservar sesiones de enriquecimiento para tu hijo?',\n    'dashboard.providerSubtitle': 'sesiones esperando tu experiencia',\n    'dashboard.recentSessionRequests': 'Solicitudes de Sesión Recientes'," translations.ts

# Add other missing keys before the closing brace of Spanish section
sed -i "/^    'common\.noData': 'No hay datos disponibles',$/i\\n    \/\/ ── Missing Translations ──\n    'login.verifiedProviders': 'Proveedores Verificados',\n    'login.popularSessions': 'Sesiones Populares',\n    'register.sessionsCompleted': 'Sesiones Completadas',\n    'registerForm.parent': 'Padre\/Madre',\n    'registerForm.provider': 'Proveedor de Enriquecimiento',\n    'registerForm.provideSessions': 'Ofrecer sesiones de enriquecimiento',\n    'registerForm.requestSessions': 'Solicitar sesiones de enriquecimiento',\n    'requestDetail.parent': 'Padre\/Madre',\n    'requestDetail.parentBudget': 'Presupuesto del Padre\/Madre',\n    'requestDetail.provider': 'Proveedor',\n    'availableJobs.parentBudget': 'Presupuesto del padre\/madre:',\n    'role.parent': 'Padre\/Madre',\n    'role.provider': 'Proveedor',\n    'demo.parent': 'Padre\/Madre',\n    'demo.provider': 'Proveedor',\n    'service.artTherapy': 'Arte y Expresión Creativa',\n    'service.cognitiveGames': 'Actividades Cognitivas',\n    'service.lifeSkills': 'Entrenamiento de Habilidades de Vida',\n    'service.musicRhythm': 'Música y Ritmo',\n    'service.outdoorExploration': 'Exploración al Aire Libre',\n    'service.sensoryPlay': 'Juego Sensorial',\n    'service.socialSkills': 'Grupo de Habilidades Sociales',\n    'stats.providers': 'Proveedores',\n    'table.parent': 'Padre\/Madre',\n    'users.parent': 'Padre\/Madre',\n    'users.provider': 'Proveedor'," translations.ts

echo "Translations added successfully"
