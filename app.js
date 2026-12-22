const DATA = window.DRIVER95_DATA || {de: [], ru: [], en: [], es: [], pl: [], it: [], tr: [], uk: []};
const BASE_STORAGE_KEY = 'driver95_mvp_v2';

const I18N = {
  de: {
    code: 'DE', subtitle: 'Code 95 Trainer', continue: 'Lernen', exam: 'Prüfung (40 Fragen)',
    mistakes: 'Fehler wiederholen', random: 'Zufällige Fragen', reset: 'Fortschritt zurücksetzen',
    learnTitle: 'Lernen', examTitle: 'Prüfung (40 Fragen)', mistakesTitle: 'Fehler wiederholen', randomTitle: 'Zufällige Fragen',
    correctWord: 'richtig', question: 'Frage', of: 'von', check: 'Prüfen', next: 'Weiter →',
    noMistakes: 'Noch keine Fehler vorhanden.', resetConfirm: 'Fortschritt zurücksetzen?',
    favoritesTitle: 'Favoriten', noFavorites: 'Du hast noch keine Favoriten. Tippe während des Tests auf ❤️, um schwierige Fragen zu speichern.', emptyFavorites: 'Du hast keine Favoriten mehr.',
    menuCorrectTitle: 'Richtig beantwortet', menuCorrectSub: 'Zuletzt richtig gelöste Fragen', menuIncorrectTitle: 'Falsch beantwortet', menuIncorrectSub: 'Zuletzt falsch gelöste Fragen', emptySection: 'Herzlichen Glückwunsch! In diesem Bereich sind derzeit keine Fragen vorhanden.',
    right: 'Richtig', wrong: 'Falsch. Richtige Antwort:', done: 'Fertig.', correct: 'Richtig', errors: 'Fehler',
    multi: 'Mehrere Antworten möglich.',
    welcomeTitle: 'Willkommen!', welcomeSubtitle: 'Trainiere weiter und verbessere dein Wissen.',
    menuRandomTitle: 'Zufällige Fragen', menuRandomSub: 'Training in zufälliger Reihenfolge',
    menuTopicsTitle: 'Training', menuTopicsSub: 'Lernen, Prüfung und Fortschritt',
    menuMistakesTitle: 'Fehler', menuMistakesSub: 'Deine falschen Antworten',
    menuStatsTitle: 'Statistik', menuStatsSub: 'Deine Ergebnisse und Fortschritt',
    statsTitle: 'Statistik', statsTotalLabel: 'Fragen insgesamt', statsSeenLabel: 'Gesehene Fragen', statsProgressLabel: 'Fortschritt', statsMistakesLabel: 'Fehler',
    settingsTitle: 'Einstellungen', settingsLangTitle: 'Sprache', settingsThemeTitle: 'Design', settingsReset: 'Fortschritt zurücksetzen',
    progLabel: 'Fortschritt:',
    resultTitle: 'Ergebnis', resultOf: 'von {total}', resultSuccess: 'Sehr gut!', resultFail: 'Wiederholen',
    resultSummary: 'Du hast {good} von {total} richtig beantwortet.', resultAgain: 'Wiederholen', resultHome: 'Hauptmenü',
    remaining: 'noch lernen', learned: 'gelernt',
    allLearnedToast: 'Herzlichen Glückwunsch! Alle Fragen sind gelernt. Wir empfehlen jetzt die Prüfung zu machen.',
    shareTitle: 'Kennst du jemanden, der Code 95 ablegen muss?', shareDesc: 'Wenn dir Driver95 geholfen hat, empfiehl die App deinen Kollegen. Vielleicht hilft sie auch ihnen.', shareBtnShare: 'App teilen', shareBtnDismiss: 'Nicht jetzt', shareCopied: 'Link kopiert!', shareError: 'Link konnte nicht kopiert werden',
    navHome: 'Training', navStats: 'Statistik', navFavorites: 'Favoriten', navSettings: 'Einstellungen',
    themeLight: 'Hell', themeDark: 'Dunkel',
    onboardingTitle: 'Sprache wählen', onboardingContinue: 'Weiter',
    seoLanguagesLabel: 'Tests nach Sprache:',
    resetDone: 'Fortschritt zurückgesetzt', timeLabel: 'Zeit', bestLabel: 'Bestergebnis'
  },
  en: {
    code: 'EN', subtitle: 'Code 95 Trainer', continue: 'Learn', exam: 'Exam (40 questions)',
    mistakes: 'Repeat mistakes', random: 'Random questions', reset: 'Reset progress',
    learnTitle: 'Learn', examTitle: 'Exam (40 questions)', mistakesTitle: 'Repeat mistakes', randomTitle: 'Random questions',
    correctWord: 'correct', question: 'Question', of: 'of', check: 'Check', next: 'Next →',
    noMistakes: 'No mistakes yet.', resetConfirm: 'Reset progress?',
    favoritesTitle: 'Favorites', noFavorites: 'You have no favorite questions yet. Tap ❤️ during the test to save difficult questions.', emptyFavorites: 'You have no more favorite questions.',
    menuCorrectTitle: 'Correct answers', menuCorrectSub: 'Questions answered correctly last time', menuIncorrectTitle: 'Incorrect answers', menuIncorrectSub: 'Questions answered incorrectly last time', emptySection: 'Congratulations! There are currently no questions in this section.',
    right: 'Correct', wrong: 'Incorrect. Correct answer:', done: 'Done.', correct: 'Correct', errors: 'Errors',
    multi: 'Multiple answers possible.',
    welcomeTitle: 'Welcome!', welcomeSubtitle: 'Keep training and improve your knowledge.',
    menuRandomTitle: 'Random questions', menuRandomSub: 'Training in random order',
    menuTopicsTitle: 'Training', menuTopicsSub: 'Learning, exam and progress',
    menuMistakesTitle: 'Mistakes', menuMistakesSub: 'Your incorrect answers',
    menuStatsTitle: 'Statistics', menuStatsSub: 'Your results and progress',
    statsTitle: 'Statistics', statsTotalLabel: 'Total Questions', statsSeenLabel: 'Seen Questions', statsProgressLabel: 'Progress', statsMistakesLabel: 'Mistakes',
    settingsTitle: 'Settings', settingsLangTitle: 'Language', settingsThemeTitle: 'Theme', settingsReset: 'Reset Progress',
    progLabel: 'Progress:',
    resultTitle: 'Result', resultOf: 'of {total}', resultSuccess: 'Excellent!', resultFail: 'Need to repeat',
    resultSummary: 'You answered {good} of {total} correctly.', resultAgain: 'Repeat', resultHome: 'Main Menu',
    remaining: 'remaining', learned: 'learned',
    allLearnedToast: 'Congratulations! All questions are learned. We now recommend taking the exam.',
    shareTitle: 'Know someone who needs to pass Code 95?', shareDesc: 'If Driver95 helped you, share it with your colleagues. It might help them too.', shareBtnShare: 'Share app', shareBtnDismiss: 'Not now', shareCopied: 'Link copied!', shareError: 'Failed to copy link',
    navHome: 'Training', navStats: 'Statistics', navFavorites: 'Favorites', navSettings: 'Settings',
    themeLight: 'Light', themeDark: 'Dark',
    onboardingTitle: 'Choose language', onboardingContinue: 'Continue',
    seoLanguagesLabel: 'Tests by language:',
    resetDone: 'Progress reset', timeLabel: 'Time', bestLabel: 'Best result'
  },
  ru: {
    code: 'RU', subtitle: 'Тренажёр Code 95', continue: 'Обучение', exam: 'Экзамен (40 вопросов)',
    mistakes: 'Повторить ошибки', random: 'Случайные вопросы', reset: 'Сбросить прогресс',
    learnTitle: 'Обучение', examTitle: 'Экзамен (40 вопросов)', mistakesTitle: 'Повтор ошибок', randomTitle: 'Случайные вопросы',
    correctWord: 'правильно', question: 'Вопрос', of: 'из', check: 'Проверить', next: 'Дальше →',
    noMistakes: 'Ошибок пока нет.', resetConfirm: 'Сбросить прогресс?',
    favoritesTitle: 'Избранное', noFavorites: 'У вас пока нет избранных вопросов. Нажимайте ❤️ во время прохождения тестов, чтобы сохранить сложные вопросы.', emptyFavorites: 'У вас больше нет избранных вопросов.',
    menuCorrectTitle: 'Правильные ответы', menuCorrectSub: 'Вопросы, решенные верно в последний раз', menuIncorrectTitle: 'Неправильные ответы', menuIncorrectSub: 'Вопросы, решенные неверно в последний раз', emptySection: 'Поздравляем! Сейчас в этом разделе больше нет вопросов.',
    right: 'Правильно', wrong: 'Неправильно. Правильный ответ:', done: 'Готово.', correct: 'Правильно', errors: 'Ошибок',
    multi: 'Возможны несколько правильных ответов.',
    welcomeTitle: 'Добро пожаловать!', welcomeSubtitle: 'Продолжайте обучение и повышайте свои знания.',
    menuRandomTitle: 'Случайные вопросы', menuRandomSub: 'Тренировка в случайном порядке',
    menuTopicsTitle: 'Тренировка', menuTopicsSub: 'Обучение, экзамен и прогресс',
    menuMistakesTitle: 'Ошибки', menuMistakesSub: 'Ваши неправильные ответы',
    menuStatsTitle: 'Статистика', menuStatsSub: 'Ваши результаты и прогресс',
    statsTitle: 'Статистика', statsTotalLabel: 'Всего вопросов', statsSeenLabel: 'Изучено вопросов', statsProgressLabel: 'Прогресс', statsMistakesLabel: 'Ошибки',
    settingsTitle: 'Настройки', settingsLangTitle: 'Язык', settingsThemeTitle: 'Тема', settingsReset: 'Сбросить прогресс',
    progLabel: 'Прогресс:',
    resultTitle: 'Результат', resultOf: 'из {total}', resultSuccess: 'Отлично!', resultFail: 'Нужно повторить',
    resultSummary: 'Вы ответили правильно на {good} из {total}.', resultAgain: 'Повторить', resultHome: 'Главное меню',
    remaining: 'осталось', learned: 'изучено',
    allLearnedToast: 'Поздравляем! Все вопросы изучены. Теперь рекомендуем пройти экзамен.',
    shareTitle: 'Есть знакомые, которым скоро сдавать Code 95?', shareDesc: 'Если Driver95 помог вам — поделитесь приложением с коллегами. Возможно, оно поможет и им.', shareBtnShare: 'Поделиться', shareBtnDismiss: 'Не сейчас', shareCopied: 'Ссылка скопирована!', shareError: 'Не удалось скопировать ссылку',
    navHome: 'Тренировка', navStats: 'Статистика', navFavorites: 'Избранное', navSettings: 'Настройки',
    themeLight: 'Светлая', themeDark: 'Тёмная',
    onboardingTitle: 'Выберите язык', onboardingContinue: 'Продолжить',
    seoLanguagesLabel: 'Тесты по языкам:',
    resetDone: 'Прогресс сброшен', timeLabel: 'Время', bestLabel: 'Лучший результат'
  },
  es: {
    code: 'ES', subtitle: 'Entrenador de Code 95', continue: 'Estudiar', exam: 'Examen (40 preguntas)',
    mistakes: 'Repetir errores', random: 'Preguntas aleatorias', reset: 'Restablecer progreso',
    learnTitle: 'Estudiar', examTitle: 'Examen (40 preguntas)', mistakesTitle: 'Repetir errores', randomTitle: 'Preguntas aleatorias',
    correctWord: 'correcto', question: 'Pregunta', of: 'de', check: 'Comprobar', next: 'Siguiente →',
    noMistakes: 'Aún no hay errores.', resetConfirm: '¿Restablecer progreso?',
    favoritesTitle: 'Favoritos', noFavorites: 'Aún no tienes preguntas favoritas. Toca ❤️ durante la prueba para guardar las preguntas difíciles.', emptyFavorites: 'No tienes más preguntas favoritas.',
    menuCorrectTitle: 'Respuestas correctas', menuCorrectSub: 'Preguntas respondidas correctamente la última vez', menuIncorrectTitle: 'Respuestas incorrectas', menuIncorrectSub: 'Preguntas respondidas incorrectamente la última vez', emptySection: '¡Felicidades! Actualmente no hay preguntas en esta sección.',
    right: 'Correcto', wrong: 'Incorrecto. Respuesta correcta:', done: 'Hecho.', correct: 'Correcto', errors: 'Errores',
    multi: 'Varias respuestas correctas posibles.',
    welcomeTitle: '¡Bienvenido!', welcomeSubtitle: 'Sigue entrenando y mejora tus conocimientos.',
    menuRandomTitle: 'Preguntas aleatorias', menuRandomSub: 'Entrenamiento en orden aleatorio',
    menuTopicsTitle: 'Entrenamiento', menuTopicsSub: 'Estudio, examen y progreso',
    menuMistakesTitle: 'Errores', menuMistakesSub: 'Tus respuestas incorrectas',
    menuStatsTitle: 'Estadísticas', menuStatsSub: 'Tus resultados y progreso',
    statsTitle: 'Estadísticas', statsTotalLabel: 'Total de preguntas', statsSeenLabel: 'Preguntas vistas', statsProgressLabel: 'Progreso', statsMistakesLabel: 'Errores',
    settingsTitle: 'Ajustes', settingsLangTitle: 'Idioma', settingsThemeTitle: 'Tema', settingsReset: 'Restablecer progreso',
    progLabel: 'Progreso:',
    resultTitle: 'Resultado', resultOf: 'de {total}', resultSuccess: '¡Excelente!', resultFail: 'Necesitas repetir',
    resultSummary: 'Respondiste correctamente {good} de {total}.', resultAgain: 'Repetir', resultHome: 'Menú principal',
    remaining: 'restantes', learned: 'aprendido',
    allLearnedToast: '¡Felicidades! Todas las preguntas han sido aprendidas. Ahora le recomendamos realizar el examen.',
    shareTitle: '¿Conoces a alguien que necesite el Code 95?', shareDesc: 'Si Driver95 te ayudó, comparte la app con tus colegas. Quizás les ayude también.', shareBtnShare: 'Compartir', shareBtnDismiss: 'Ahora no', shareCopied: '¡Enlace copiado!', shareError: 'No se pudo copiar el enlace',
    navHome: 'Entrenamiento', navStats: 'Estadísticas', navFavorites: 'Favoritos', navSettings: 'Ajustes',
    themeLight: 'Claro', themeDark: 'Oscuro',
    onboardingTitle: 'Elige idioma', onboardingContinue: 'Continuar',
    seoLanguagesLabel: 'Tests por idioma:',
    resetDone: 'Progreso restablecido', timeLabel: 'Tiempo', bestLabel: 'Mejor resultado'
  },
  pl: {
    code: 'PL', subtitle: 'Trener Code 95', continue: 'Nauka', exam: 'Egzamin (40 pytań)',
    mistakes: 'Powtórz błędy', random: 'Losowe pytania', reset: 'Resetuj postęp',
    learnTitle: 'Nauka', examTitle: 'Egzamin (40 pytań)', mistakesTitle: 'Powtórka błędów', randomTitle: 'Losowe pytania',
    correctWord: 'poprawnie', question: 'Pytanie', of: 'z', check: 'Sprawdź', next: 'Dalej →',
    noMistakes: 'Brak błędów.', resetConfirm: 'Resetować postęp?',
    favoritesTitle: 'Ulubione', noFavorites: 'Nie masz jeszcze ulubionych pytań. Stuknij ❤️ podczas testu, aby zapisać trudne pytania.', emptyFavorites: 'Nie masz już ulubionych pytań.',
    menuCorrectTitle: 'Prawidłowe odpowiedzi', menuCorrectSub: 'Pytania rozwiązane poprawnie ostatnim razem', menuIncorrectTitle: 'Nieprawidłowe odpowiedzi', menuIncorrectSub: 'Pytania rozwiązane niepoprawnie ostatnim razem', emptySection: 'Gratulacje! W tej sekcji nie ma obecnie żadnych pytań.',
    right: 'Prawidłowo', wrong: 'Nieprawidłowo. Prawidłowa odpowiedź:', done: 'Gotowe.', correct: 'Prawidłowo', errors: 'Błędy',
    multi: 'Możliwe jest kilka prawidłowych odpowiedzi.',
    welcomeTitle: 'Witaj!', welcomeSubtitle: 'Trenuj dalej i poszerzaj swoją wiedzę.',
    menuRandomTitle: 'Losowe pytania', menuRandomSub: 'Trening w losowej kolejności',
    menuTopicsTitle: 'Trening', menuTopicsSub: 'Nauka, egzamin i postęp',
    menuMistakesTitle: 'Błędy', menuMistakesSub: 'Twoje błędne odpowiedzi',
    menuStatsTitle: 'Statystyki', menuStatsSub: 'Twoje wyniki i postęp',
    statsTitle: 'Statystyki', statsTotalLabel: 'Wszystkie pytania', statsSeenLabel: 'Obejrzane pytania', statsProgressLabel: 'Postęp', statsMistakesLabel: 'Błędy',
    settingsTitle: 'Ustawienia', settingsLangTitle: 'Język', settingsThemeTitle: 'Motyw', settingsReset: 'Resetuj postęp',
    progLabel: 'Postęp:',
    resultTitle: 'Wynik', resultOf: 'z {total}', resultSuccess: 'Świetnie!', resultFail: 'Spróbuj ponownie',
    resultSummary: 'Odpowiedziałeś poprawnie na {good} z {total}.', resultAgain: 'Powtórz', resultHome: 'Menu główne',
    remaining: 'pozostało', learned: 'nauczone',
    allLearnedToast: 'Gratulacje! Wszystkie pytania zostały nauczone. Zalecamy teraz przystąpienie do egzaminu.',
    shareTitle: 'Znasz kogoś, kto musi zdać Code 95?', shareDesc: 'Jeśli Driver95 ci pomógł, podziel się aplikacją ze współpracownikami. Może im też pomoże.', shareBtnShare: 'Udostępnij', shareBtnDismiss: 'Nie teraz', shareCopied: 'Link skopiowany!', shareError: 'Nie udało się skopiować linku',
    navHome: 'Trening', navStats: 'Statystyki', navFavorites: 'Ulubione', navSettings: 'Ustawienia',
    themeLight: 'Jasny', themeDark: 'Ciemny',
    onboardingTitle: 'Wybierz język', onboardingContinue: 'Dalej',
    seoLanguagesLabel: 'Testy według języka:',
    resetDone: 'Postęp zresetowany', timeLabel: 'Czas', bestLabel: 'Najlepszy wynik'
  },
  it: {
    code: 'IT', subtitle: 'Simulatore Code 95', continue: 'Studio', exam: 'Esame (40 domande)',
    mistakes: 'Ripeti errori', random: 'Domande casuali', reset: 'Ripristina progressi',
    learnTitle: 'Studio', examTitle: 'Esame (40 domande)', mistakesTitle: 'Ripeti errori', randomTitle: 'Domande casuali',
    correctWord: 'corretto', question: 'Domanda', of: 'di', check: 'Verifica', next: 'Avanti →',
    noMistakes: 'Ancora nessun errore.', resetConfirm: 'Ripristinare i progressi?',
    favoritesTitle: 'Preferiti', noFavorites: 'Non hai ancora domande preferite. Tocca ❤️ durante il test per salvare le domande difficili.', emptyFavorites: 'Non hai più domande preferite.',
    menuCorrectTitle: 'Risposte corrette', menuCorrectSub: 'Domande risposte correttamente l\'ultima volta', menuIncorrectTitle: 'Risposte incorrette', menuIncorrectSub: 'Domande risposte in modo errato l\'ultima volta', emptySection: 'Congratulazioni! Al momento non ci sono domande in questa sezione.',
    right: 'Corretto', wrong: 'Errato. Risposta corretta:', done: 'Fatto.', correct: 'Corretto', errors: 'Errori',
    multi: 'Sono possibili più risposte corrette.',
    welcomeTitle: 'Benvenuto!', welcomeSubtitle: 'Continua ad allenarti e migliora le tue conoscenze.',
    menuRandomTitle: 'Domande casuali', menuRandomSub: 'Allenamento in ordine casuale',
    menuTopicsTitle: 'Allenamento', menuTopicsSub: 'Studio, esame e progressi',
    menuMistakesTitle: 'Errori', menuMistakesSub: 'Le tue risposte errate',
    menuStatsTitle: 'Statistiche', menuStatsSub: 'I tuoi risultati e progressi',
    statsTitle: 'Statistiche', statsTotalLabel: 'Domande totali', statsSeenLabel: 'Domande visualizzate', statsProgressLabel: 'Progresso', statsMistakesLabel: 'Errori',
    settingsTitle: 'Impostazioni', settingsLangTitle: 'Lingua', settingsThemeTitle: 'Tema', settingsReset: 'Ripristina i progressi',
    progLabel: 'Progresso:',
    resultTitle: 'Risultato', resultOf: 'di {total}', resultSuccess: 'Eccellente!', resultFail: 'Da ripetere',
    resultSummary: 'Hai risposto correttamente a {good} su {total}.', resultAgain: 'Ripeti', resultHome: 'Menu principale',
    remaining: 'rimanenti', learned: 'imparate',
    allLearnedToast: 'Congratulazioni! Tutte le domande sono state imparate. Ti consigliamo ora di fare l\'esame.',
    shareTitle: 'Conosci qualcuno che deve sostenere il Code 95?', shareDesc: 'Se Driver95 ti è stato utile, condividilo con i colleghi. Potrebbe essere utile anche a loro.', shareBtnShare: 'Condividi', shareBtnDismiss: 'Non ora', shareCopied: 'Link copiato!', shareError: 'Impossibile copiare il link',
    navHome: 'Allenamento', navStats: 'Statistiche', navFavorites: 'Preferiti', navSettings: 'Impostazioni',
    themeLight: 'Chiaro', themeDark: 'Scuro',
    onboardingTitle: 'Scegli la lingua', onboardingContinue: 'Continua',
    seoLanguagesLabel: 'Test per lingua:',
    resetDone: 'Progressi ripristinati', timeLabel: 'Tempo', bestLabel: 'Miglior risultato'
  },
  tr: {
    code: 'TR', subtitle: 'Code 95 Eğitmeni', continue: 'Çalışma', exam: 'Sınav (40 soru)',
    mistakes: 'Hataları tekrar et', random: 'Rastgele sorular', reset: 'İlerlemeyi sıfırla',
    learnTitle: 'Çalışma', examTitle: 'Sınav (40 Soru)', mistakesTitle: 'Hata Tekrarı', randomTitle: 'Rastgele Sorular',
    correctWord: 'doğru', question: 'Soru', of: '/', check: 'Kontrol Et', next: 'Sonraki →',
    noMistakes: 'Henüz hata yok.', resetConfirm: 'İlerlemeyi sıfırlamak istiyor musunuz?',
    favoritesTitle: 'Favoriler', noFavorites: 'Henüz favori sorunuz yok. Zor soruları kaydetmek için test sırasında ❤️ simgesine dokunun.', emptyFavorites: 'Başka favori sorunuz kalmadı.',
    menuCorrectTitle: 'Doğru cevaplar', menuCorrectSub: 'Son seferde doğru cevaplanan sorular', menuIncorrectTitle: 'Yanlış cevaplar', menuIncorrectSub: 'Son seferde yanlış cevaplanan sorular', emptySection: 'Tebrikler! Bu bölümde şu anda soru bulunmamaktadır.',
    right: 'Doğru', wrong: 'Yanlış. Doğru cevap:', done: 'Tamamlandı.', correct: 'Doğru', errors: 'Hatalar',
    multi: 'Birden fazla doğru cevap olabilir.',
    welcomeTitle: 'Hoş Geldiniz!', welcomeSubtitle: 'Çalışmaya devam edin ve bilginizi geliştirin.',
    menuRandomTitle: 'Rastgele Sorular', menuRandomSub: 'Rastgele sırada çalışma',
    menuTopicsTitle: 'Çalışma', menuTopicsSub: 'Öğrenme, sınav ve ilerleme',
    menuMistakesTitle: 'Hatalar', menuMistakesSub: 'Yanlış cevaplarınız',
    menuStatsTitle: 'İstatistikler', menuStatsSub: 'Sonuçlarınız ve ilerlemeniz',
    statsTitle: 'İstatistikler', statsTotalLabel: 'Toplam Soru', statsSeenLabel: 'Görülen Sorular', statsProgressLabel: 'İlerleme', statsMistakesLabel: 'Hatalar',
    settingsTitle: 'Ayarlar', settingsLangTitle: 'Dil', settingsThemeTitle: 'Tema', settingsReset: 'İlerlemeyi Sıfırla',
    progLabel: 'İlerleme:',
    resultTitle: 'Sonuç', resultOf: '/ {total}', resultSuccess: 'Harika!', resultFail: 'Tekrar edilmeli',
    resultSummary: '{total} sorudan {good} tanesini doğru cevapladınız.', resultAgain: 'Tekrar et', resultHome: 'Ana menü',
    remaining: 'kalan', learned: 'öğrenilen',
    allLearnedToast: 'Tebrikler! Tüm sorular öğrenildi. Şimdi sınavı geçmenizi öneririz.',
    shareTitle: 'Code 95\'e hazırlanan biri var mı çevrenizde?', shareDesc: 'Driver95 size yardımcı olduysa uygulamayı meslektaşlarınızla paylaşın. Belki onlara da yardımcı olur.', shareBtnShare: 'Paylaş', shareBtnDismiss: 'Şimdi değil', shareCopied: 'Bağlantı kopyalandı!', shareError: 'Bağlantı kopyalanamadı',
    navHome: 'Çalışma', navStats: 'İstatistikler', navFavorites: 'Favoriler', navSettings: 'Ayarlar',
    themeLight: 'Açık', themeDark: 'Koyu',
    onboardingTitle: 'Dil seçin', onboardingContinue: 'Devam et',
    seoLanguagesLabel: 'Dile göre testler:',
    resetDone: 'İlerleme sıfırlandı', timeLabel: 'Süre', bestLabel: 'En iyi sonuç'
  },
  uk: {
    code: 'UK', subtitle: 'Тренажер Code 95', continue: 'Навчання', exam: 'Іспит (40 питань)',
    mistakes: 'Повторити помилки', random: 'Випадкові питання', reset: 'Скинути прогрес',
    learnTitle: 'Навчання', examTitle: 'Іспит (40 питань)', mistakesTitle: 'Повторення помилок', randomTitle: 'Випадкові питання',
    correctWord: 'правильно', question: 'Питання', of: 'з', check: 'Перевірити', next: 'Далі →',
    noMistakes: 'Помилок поки немає.', resetConfirm: 'Скинути прогрес?',
    favoritesTitle: 'Обране', noFavorites: 'У вас поки немає обраних питань. Натискайте ❤️ під час проходження тестів, щоб зберегти складні питання.', emptyFavorites: 'У вас більше немає обраних питань.',
    menuCorrectTitle: 'Правильні відповіді', menuCorrectSub: 'Питання, вирішені вірно в останній раз', menuIncorrectTitle: 'Неправильні відповіді', menuIncorrectSub: 'Питання, вирішені невірно в останній раз', emptySection: 'Вітаємо! Зараз у цьому розділі більше немає питань.',
    right: 'Правильно', wrong: 'Неправильно. Правильна відповідь:', done: 'Готово.', correct: 'Правильно', errors: 'Помилок',
    multi: 'Можливі кілька правильних відповідей.',
    welcomeTitle: 'Ласкаво просимо!', welcomeSubtitle: 'Продовжуйте навчання та вдосконалюйте свої знання.',
    menuRandomTitle: 'Випадкові питання', menuRandomSub: 'Тренування у випадковому порядку',
    menuTopicsTitle: 'Тренування', menuTopicsSub: 'Навчання, іспит та прогрес',
    menuMistakesTitle: 'Помилки', menuMistakesSub: 'Ваші неправильні відповіді',
    menuStatsTitle: 'Статистика', menuStatsSub: 'Ваші результати та прогрес',
    statsTitle: 'Статистика', statsTotalLabel: 'Всього питань', statsSeenLabel: 'Переглянуто питань', statsProgressLabel: 'Прогрес', statsMistakesLabel: 'Помилки',
    settingsTitle: 'Налаштування', settingsLangTitle: 'Мова', settingsThemeTitle: 'Тема', settingsReset: 'Скинути прогрес',
    progLabel: 'Прогрес:',
    resultTitle: 'Результат', resultOf: 'з {total}', resultSuccess: 'Відмінно!', resultFail: 'Потрібно повторити',
    resultSummary: 'Ви відповіли правильно на {good} з {total}.', resultAgain: 'Повторити', resultHome: 'Головне меню',
    remaining: 'залишилося', learned: 'вивчено',
    allLearnedToast: 'Вітаємо! Всі питання вивчені. Тепер рекомендуємо пройти іспит.',
    shareTitle: 'Є знайомі, яким незабаром складати Code 95?', shareDesc: 'Якщо Driver95 допоміг вам — поділіться застосунком з колегами. Можливо, він допоможе і їм.', shareBtnShare: 'Поділитися', shareBtnDismiss: 'Не зараз', shareCopied: 'Посилання скопійовано!', shareError: 'Не вдалося скопіювати посилання',
    navHome: 'Тренування', navStats: 'Статистика', navFavorites: 'Обране', navSettings: 'Налаштування',
    themeLight: 'Світла', themeDark: 'Темна',
    onboardingTitle: 'Оберіть мову', onboardingContinue: 'Продовжити',
    seoLanguagesLabel: 'Тести за мовами:',
    resetDone: 'Прогрес скинуто', timeLabel: 'Час', bestLabel: 'Кращий результат'
  }
};

const ENTRY_COPY = {"de": ["Driver95 — Code 95 online üben", "Kostenlos und ohne Anmeldung. Lernen, Fehler wiederholen und eine Prüfung üben.", "Unabhängiger Trainer. Sprache und Prüfungsland sind nicht dasselbe; Anforderungen und Prüfungsformat beim zuständigen Anbieter prüfen.", "Suchst du eine Fahrschule für Code 95?", "Ja, ich interessiere mich", "Danke! Dein Interesse wurde anonym erfasst. Es wurde keine Anfrage verschickt."], "pl": ["Driver95 — testy Kod 95 online", "Bezpłatnie i bez rejestracji. Ucz się, powtarzaj błędy i rozwiązuj test próbny.", "Niezależny trener. Język pytań nie oznacza oficjalnej bazy egzaminacyjnej danego kraju. Wymagania i format sprawdź w swoim ośrodku.", "Szukasz ośrodka szkolenia Kod 95?", "Tak, interesuje mnie szkolenie", "Dziękujemy! Zapisano anonimowe zainteresowanie. Nie wysłano zgłoszenia."], "uk": ["Driver95 — тести Код 95 онлайн", "Безплатно й без реєстрації. Навчайтеся, повторюйте помилки та проходьте пробний тест.", "Незалежний тренажер. Мова запитань не означає офіційну базу іспиту конкретної країни. Уточнюйте вимоги й формат у своєму навчальному центрі.", "Шукаєте навчальний центр Код 95?", "Так, цікавить навчання", "Дякуємо! Зафіксовано анонімний інтерес. Заявку нікуди не надіслано."], "ru": ["Driver95 — тесты Код 95 онлайн", "Бесплатно и без регистрации. Учитесь, повторяйте ошибки и проходите пробный тест.", "Независимый тренажёр. Язык вопросов не означает официальную базу экзамена конкретной страны. Уточняйте требования и формат в своём учебном центре.", "Ищете учебный центр Код 95?", "Да, интересует обучение", "Спасибо! Учтён анонимный интерес. Заявка никуда не отправлена."], "en": ["Driver95 — Code 95 online practice", "Free, no registration. Learn, review mistakes and take a practice test.", "Independent practice tool. A question language does not imply an official exam bank for that country. Check requirements and exam format with your training provider.", "Looking for a Code 95 training provider?", "Yes, I am interested", "Thanks! Your anonymous interest was recorded. No enquiry was sent."], "es": ["Driver95 — práctica Código 95 online", "Gratis y sin registro. Aprende, repasa errores y realiza un test de práctica.", "Entrenador independiente. El idioma no implica un banco oficial de examen de ese país. Consulta los requisitos y el formato con tu centro.", "¿Buscas un centro de formación Código 95?", "Sí, me interesa", "Gracias. Se ha registrado tu interés anónimo. No se ha enviado ninguna solicitud."], "it": ["Driver95 — esercizi Codice 95 online", "Gratis, senza registrazione. Studia, ripassa gli errori e svolgi un test di prova.", "Strumento indipendente. La lingua non indica una banca ufficiale di esame per quel paese. Verifica requisiti e formato con il tuo centro.", "Cerchi un centro di formazione Codice 95?", "Sì, mi interessa", "Grazie! Interesse anonimo registrato. Nessuna richiesta è stata inviata."], "tr": ["Driver95 — çevrimiçi Kod 95 alıştırmaları", "Ücretsiz, kayıt gerekmez. Öğrenin, hataları tekrarlayın ve deneme testi çözün.", "Bağımsız alıştırma aracı. Soru dili, o ülkenin resmî sınav soru bankası anlamına gelmez. Koşulları ve sınav biçimini eğitim merkezinizden doğrulayın.", "Kod 95 eğitim merkezi mi arıyorsunuz?", "Evet, ilgileniyorum", "Teşekkürler! Anonim ilginiz kaydedildi. Hiçbir başvuru gönderilmedi."]};
const $ = (id) => document.getElementById(id);
const requestedLanguage = new URLSearchParams(window.location.search).get('start');
const launchLanguage = Object.prototype.hasOwnProperty.call(I18N, requestedLanguage) ? requestedLanguage : null;
let lang = launchLanguage || localStorage.getItem('driver95_lang') || null;
let onboardingLang = lang || 'de';
let theme = localStorage.getItem('driver95_theme') || 'light';
let QUESTIONS = [];
let state = null;
let session = null;
let selected = new Set();

// ── Share prompt ─────────────────────────────────────────────────────────────
// Show a share card after a successful result when the user has answered
// enough questions. Adjust the threshold here — no other code to change.
const SHARE_PROMPT_THRESHOLD = 20;

const Analytics = window.Analytics || {
  track: () => {}, testStarted: () => {}, testFinished: () => {},
  testAbandoned: () => {}, questionViewed: () => {}, answerSelected: () => {},
  questionPassed: () => {}, questionFailed: () => {}, favoriteAdded: () => {},
  favoriteRemoved: () => {}, learningProgress: () => {},
  sharePromptShown: () => {}, shareClicked: () => {},
  shareDismissed: () => {}, shareLinkCopied: () => {},
  maybeTrackDailyProgress: () => {}, generateSessionId: () => Math.random().toString(36).slice(2)
};

function storageKey(){ return `${BASE_STORAGE_KEY}_${lang}`; }
function t(key){ return I18N[lang][key]; }

function loadState(){
  const fallback = {seen:{}, correct:{}, wrong:{}, mistakes:[], lastIndex:0};
  try { return Object.assign(fallback, JSON.parse(localStorage.getItem(storageKey()) || '{}')); }
  catch { return fallback; }
}
function saveState(){ localStorage.setItem(storageKey(), JSON.stringify(state)); }
function shuffle(arr){ return [...arr].sort(() => Math.random() - 0.5); }
function trackAbandoned(reason = 'navigation') {
  if (!session) return;
  const elapsed = session.startTime ? Math.round((Date.now() - session.startTime) / 1000) : 0;
  Analytics.testAbandoned({
    session_id:       session.sessionId,
    mode:             session.mode,
    language:         lang,
    current_question: session.index,
    reason,
    elapsed_time_sec: elapsed
  });
  session = null;
}

function show(id){
  const quizActive = $('quiz')?.classList.contains('active');
  if (quizActive && id !== 'quiz' && id !== 'result' && session) {
    trackAbandoned();
  }
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  $(id).classList.add('active');
}
function applyTheme(nextTheme){
  theme = nextTheme === 'dark' ? 'dark' : 'light';
  document.body.classList.toggle('dark', theme === 'dark');
  localStorage.setItem('driver95_theme', theme);
  updateOnboardingButtons();
}
const WINTER_ROAD = {
  enabled: true,
  start: Date.parse('2026-12-22T00:00:00+01:00'),
  end: Date.parse('2027-01-09T00:00:00+01:00'),
  greetings: {
    ru: 'С Новым годом!',
    uk: 'З Новим роком!',
    de: 'Frohe Weihnachten!',
    en: 'Merry Christmas!',
    es: '¡Feliz Navidad!',
    pl: 'Wesołych Świąt Bożego Narodzenia!',
    it: 'Buon Natale!',
    tr: 'Mutlu Noeller!'
  }
};

function updateWinterRoad() {
  const banner = $('winterRoad');
  if (!banner) return;
  const now = Date.now();
  const active = WINTER_ROAD.enabled && now >= WINTER_ROAD.start && now < WINTER_ROAD.end;
  banner.hidden = !active;
  if (!active) return;
  $('winterGreeting').textContent = WINTER_ROAD.greetings[onboardingLang] || WINTER_ROAD.greetings.en;
  $('winterGreeting').lang = onboardingLang;
  const image = $('winterRoadImage');
  if (!image.hasAttribute('src')) image.src = 'assets/winter-road.webp';
}

if (WINTER_ROAD.enabled && Date.now() >= WINTER_ROAD.start && Date.now() < WINTER_ROAD.end) {
  setTimeout(updateWinterRoad, WINTER_ROAD.end - Date.now());
  document.addEventListener('visibilitychange', updateWinterRoad);
  window.addEventListener('pageshow', updateWinterRoad);
}

function updateOnboardingButtons(){
  updateWinterRoad();
  ['de', 'en', 'ru', 'es', 'pl', 'it', 'tr', 'uk'].forEach(l => {
    const el = $('lang' + l.charAt(0).toUpperCase() + l.slice(1));
    if (el) el.classList.toggle('selected', onboardingLang === l);
  });
  $('themeLight')?.classList.toggle('selected', theme === 'light');
  $('themeDark')?.classList.toggle('selected', theme === 'dark');

  // Localize onboarding screen dynamically according to selected language
  const obI18n = I18N[onboardingLang] || I18N.de;
  const words = ENTRY_COPY[onboardingLang] || ENTRY_COPY.en;
  if ($('appEntryTitle')) $('appEntryTitle').textContent = words[0];
  if ($('appEntryDescription')) $('appEntryDescription').textContent = words[1];
  if ($('appEntryScope')) $('appEntryScope').textContent = words[2];
  if ($('onboardingTitle')) $('onboardingTitle').textContent = obI18n.onboardingTitle;
  if ($('seoLanguagesLabel')) $('seoLanguagesLabel').textContent = obI18n.seoLanguagesLabel;
  if ($('themeTitle')) $('themeTitle').textContent = obI18n.settingsThemeTitle;
  if ($('onboardingContinue')) $('onboardingContinue').textContent = obI18n.onboardingContinue;
  if ($('themeLight')) {
    const lbl = $('themeLight').querySelector('span:last-child');
    if (lbl) lbl.textContent = obI18n.themeLight;
  }
  if ($('themeDark')) {
    const lbl = $('themeDark').querySelector('span:last-child');
    if (lbl) lbl.textContent = obI18n.themeDark;
  }
}
function pct(n,d){ return d ? Math.round((n/d)*100) : 0; }
function sameSet(a,b){ return a.size === b.length && b.every(x => a.has(x)); }
function cleanText(value){
  const el = document.createElement('textarea');
  el.innerHTML = String(value ?? '');
  return el.value.replace(/\u00a0/g, ' ').trim();
}

function selectLanguage(nextLang){
  lang = nextLang;
  localStorage.setItem('driver95_lang', lang);
  QUESTIONS = DATA[lang] || [];
  state = loadState();
  applyLanguage();
  updateHome();
  show('mainMenu');
  Analytics.track('language_selected', { selected_language: lang });
}

function applyLanguage(){
  document.documentElement.lang = lang;
  const words = ENTRY_COPY[lang] || ENTRY_COPY.en;
  // This canonical URL serves every interface language. Keep its descriptive
  // document title stable; localize the visible UI instead of rewriting SEO.
  if ($('materialScope')) $('materialScope').textContent = words[2];
  if ($('partnerInterestTitle')) $('partnerInterestTitle').textContent = words[3];
  if ($('partnerInterestBtn')) $('partnerInterestBtn').textContent = words[4];
  if ($('partnerInterestThanks')) $('partnerInterestThanks').textContent = words[5];
  if ($('langBadge')) $('langBadge').textContent = t('code');
  if ($('homeSubtitle')) $('homeSubtitle').textContent = t('subtitle');
  if ($('continueBtn')) $('continueBtn').textContent = t('continue');
  if ($('examBtn')) $('examBtn').textContent = t('exam');
  if ($('mistakesBtn')) $('mistakesBtn').textContent = t('mistakes');
  if ($('randomBtn')) $('randomBtn').textContent = t('random');
  if ($('resetBtn')) $('resetBtn').textContent = t('reset');
  if ($('checkBtn')) $('checkBtn').textContent = t('check');
  if ($('nextBtn')) $('nextBtn').textContent = t('next');
  if ($('welcomeTitle')) $('welcomeTitle').textContent = t('welcomeTitle');
  if ($('welcomeSubtitle')) $('welcomeSubtitle').textContent = t('welcomeSubtitle');
  if ($('menuRandomTitle')) $('menuRandomTitle').textContent = t('menuRandomTitle');
  if ($('menuRandomSub')) $('menuRandomSub').textContent = t('menuRandomSub');
  if ($('menuTopicsTitle')) $('menuTopicsTitle').textContent = t('menuTopicsTitle');
  if ($('menuTopicsSub')) $('menuTopicsSub').textContent = t('menuTopicsSub');
  if ($('menuMistakesTitle')) $('menuMistakesTitle').textContent = t('menuMistakesTitle');
  if ($('menuMistakesSub')) $('menuMistakesSub').textContent = t('menuMistakesSub');
  if ($('menuStatsTitle')) $('menuStatsTitle').textContent = t('menuStatsTitle');
  if ($('menuStatsSub')) $('menuStatsSub').textContent = t('menuStatsSub');
  if ($('menuCorrectAnswersTitle')) $('menuCorrectAnswersTitle').textContent = t('menuCorrectTitle');
  if ($('menuCorrectAnswersSub')) $('menuCorrectAnswersSub').textContent = t('menuCorrectSub');
  if ($('menuIncorrectAnswersTitle')) $('menuIncorrectAnswersTitle').textContent = t('menuIncorrectTitle');
  if ($('menuIncorrectAnswersSub')) $('menuIncorrectAnswersSub').textContent = t('menuIncorrectSub');

  // Bottom Nav items
  document.querySelectorAll('.bottomNav .navTabHome small').forEach(el => el.textContent = t('navHome'));
  document.querySelectorAll('.bottomNav .navTabStats small').forEach(el => el.textContent = t('navStats'));
  document.querySelectorAll('.bottomNav .navTabFavorites small').forEach(el => el.textContent = t('navFavorites'));
  document.querySelectorAll('.bottomNav .navTabSettings small').forEach(el => el.textContent = t('navSettings'));

  // Stats screen labels
  if ($('statsTitle')) $('statsTitle').textContent = t('statsTitle');
  if ($('statsTotalLabel')) $('statsTotalLabel').textContent = t('statsTotalLabel');
  if ($('statsSeenLabel')) $('statsSeenLabel').textContent = t('statsSeenLabel');
  if ($('statsProgressLabel')) $('statsProgressLabel').textContent = t('statsProgressLabel');
  if ($('statsMistakesLabel')) $('statsMistakesLabel').textContent = t('statsMistakesLabel');

  // Settings screen
  if ($('settingsTitle')) $('settingsTitle').textContent = t('settingsTitle');
  if ($('settingsLangTitle')) $('settingsLangTitle').textContent = t('settingsLangTitle');
  if ($('settingsThemeTitle')) $('settingsThemeTitle').textContent = t('settingsThemeTitle');
  if ($('settingsThemeLight')) {
    const lbl = $('settingsThemeLight').querySelector('span:last-child');
    if (lbl) lbl.textContent = t('themeLight');
  }
  if ($('settingsThemeDark')) {
    const lbl = $('settingsThemeDark').querySelector('span:last-child');
    if (lbl) lbl.textContent = t('themeDark');
  }
  if ($('settingsResetBtn')) $('settingsResetBtn').textContent = t('settingsReset');

  // Update active language selection in settings screen
  ['de', 'en', 'ru', 'es', 'pl', 'it', 'tr', 'uk'].forEach(l => {
    const el = $('settingsLang' + l.charAt(0).toUpperCase() + l.slice(1));
    if (el) el.classList.toggle('selected', lang === l);
  });
  $('settingsThemeLight')?.classList.toggle('selected', theme === 'light');
  $('settingsThemeDark')?.classList.toggle('selected', theme === 'dark');

  // Result screen labels
  if ($('resultTimeLabel')) $('resultTimeLabel').textContent = t('timeLabel');
  if ($('resultBestLabel')) $('resultBestLabel').textContent = t('bestLabel');
  if ($('resultGoodLabel')) $('resultGoodLabel').textContent = t('correct');
  if ($('resultBadLabel')) $('resultBadLabel').textContent = t('errors');
  if ($('resultAgainBtn')) $('resultAgainBtn').textContent = t('resultAgain');
  if ($('resultHomeBtn')) $('resultHomeBtn').textContent = t('resultHome');

  // Share card in DOM if rendered
  if ($('sharePromptTitle')) $('sharePromptTitle').textContent = t('shareTitle');
  if ($('sharePromptDesc')) $('sharePromptDesc').textContent = t('shareDesc');
  if ($('sharePromptShareBtn')) $('sharePromptShareBtn').textContent = t('shareBtnShare');
  if ($('sharePromptDismissBtn')) $('sharePromptDismissBtn').textContent = t('shareBtnDismiss');
}

function getErrorsWord(count) {
  if (lang === 'ru') {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod100 >= 11 && mod100 <= 14) return 'ошибок';
    if (mod10 === 1) return 'ошибка';
    if ([2, 3, 4].includes(mod10)) return 'ошибки';
    return 'ошибок';
  }
  if (lang === 'uk') {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod100 >= 11 && mod100 <= 14) return 'помилок';
    if (mod10 === 1) return 'помилка';
    if ([2, 3, 4].includes(mod10)) return 'помилки';
    return 'помилок';
  }
  if (lang === 'pl') {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (count === 1) return 'błąd';
    if (mod100 >= 11 && mod100 <= 14) return 'błędów';
    if ([2, 3, 4].includes(mod10)) return 'błędy';
    return 'błędów';
  }
  if (lang === 'de') {
    return 'Fehler';
  }
  if (lang === 'es') {
    return count === 1 ? 'error' : 'errores';
  }
  if (lang === 'it') {
    return count === 1 ? 'errore' : 'errori';
  }
  if (lang === 'tr') {
    return 'hata';
  }
  return count === 1 ? 'error' : 'errors';
}

function updateHome(){
  const seenCount = Object.keys(state.seen).length;
  const correctCount = Object.keys(state.correct).length;
  const remainingCount = QUESTIONS.length - correctCount;
  const p = pct(seenCount, QUESTIONS.length);
  $('homeProgressText').textContent = `${p}%`;
  $('homeScoreText').textContent = `${remainingCount} ${t('remaining')} (${correctCount} ${t('learned')})`;
  $('homeBar').style.width = `${p}%`;

  const progLabel = t('progLabel');

  if ($('menuRandomProgress')) $('menuRandomProgress').textContent = `${progLabel} ${p}%`;
  if ($('menuTopicsProgress')) $('menuTopicsProgress').textContent = `${progLabel} ${p}%`;
  updateHomeProgressCards();
}

function updateStats(){
  const seenCount = Object.keys(state.seen).length;
  const total = QUESTIONS.length;
  const p = pct(seenCount, total);
  const mistakesCount = state.mistakes.length;

  $('statsTitle').textContent = t('statsTitle');
  $('statsTotalLabel').textContent = t('statsTotalLabel');
  $('statsSeenLabel').textContent = t('statsSeenLabel');
  $('statsProgressLabel').textContent = t('statsProgressLabel');
  $('statsMistakesLabel').textContent = t('statsMistakesLabel');

  $('statsTotal').textContent = total;
  $('statsSeen').textContent = seenCount;
  $('statsProgress').textContent = `${p}%`;
  $('statsMistakes').textContent = mistakesCount;
}

function startSession(mode){
  if (session) {
    trackAbandoned('new_session');
  }
  let list = [];
  let title = t('learnTitle');
  if(mode === 'exam') { list = shuffle(QUESTIONS).slice(0,40); title = t('examTitle'); }
  else if(mode === 'mistakes') { list = QUESTIONS.filter(q => state.mistakes.includes(q.id)); title = t('mistakesTitle'); }
  else if(mode === 'random') { list = shuffle(QUESTIONS); title = t('randomTitle'); }
  else if(mode === 'favorites') {
    list = getFavoriteQuestionsForCurrentLanguage();
    title = `${t('favoritesTitle')} (${list.length})`;
  }
  else if(mode === 'lastCorrect' || mode === 'lastIncorrect') {
    const prog = getProgress();
    const target = mode === 'lastCorrect' ? 'correct' : 'incorrect';
    const qIds = new Set(QUESTIONS.map(q => q.id));
    list = QUESTIONS.filter(q => prog[q.id] && prog[q.id].lastResult === target && qIds.has(q.id));
    const modeKey = mode === 'lastCorrect' ? 'menuCorrectTitle' : 'menuIncorrectTitle';
    title = `${t(modeKey)} (${list.length})`;
  }
  else {
    const prog = getProgress();
    const qIds = new Set(QUESTIONS.map(q => q.id));
    list = QUESTIONS.filter(q => !(prog[q.id] && prog[q.id].lastResult === 'correct') && qIds.has(q.id));
    title = t('learnTitle');
  }

  if(!list.length){
    if (mode === 'favorites') {
      showToast(t('noFavorites'));
    } else if (mode === 'lastCorrect' || mode === 'lastIncorrect') {
      showToast(t('emptySection'));
    } else if (mode === 'learn') {
      showToast(t('allLearnedToast'));
    } else {
      showToast(t('noMistakes'));
    }
    return;
  }
  const sessionId = Analytics.generateSessionId();
  session = {
    mode,
    title,
    list,
    initialTotal: list.length,
    index: 0,
    good: 0,
    bad: 0,
    answered: false,
    sessionId: sessionId,
    startTime: Date.now(),
    firstAnsweredTracked: false,
    q5ReachedTracked: false,
    q10ReachedTracked: false,
    resultScreenViewedTracked: false
  };
  $('modeTitle').textContent = title;
  show('quiz');
  Analytics.testStarted({
    session_id:      session.sessionId,
    mode:            session.mode,
    language:        lang,
    total_questions: session.list.length
  });
  renderQuestion();
}

function showToast(message) {
  const toast = $('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('hidden');
  toast.offsetHeight; // force reflow
  toast.classList.add('show');
  
  if (window.toastTimeout) clearTimeout(window.toastTimeout);
  window.toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.classList.add('hidden');
    }, 300);
  }, 2500);
}

function getFavoriteQuestionsForCurrentLanguage() {
  const prog = getProgress();
  return QUESTIONS.filter(q => prog[q.id] && prog[q.id].favorite === true);
}

function updateFavoritesBadge() {
  const favQuestions = getFavoriteQuestionsForCurrentLanguage();
  const count = favQuestions.length;
  const badgeText = count > 99 ? '99+' : count.toString();
  document.querySelectorAll('.favBadge').forEach(el => {
    if (count > 0) {
      el.textContent = badgeText;
      el.classList.remove('hidden');
    } else {
      el.classList.add('hidden');
    }
  });
}

function getProgress() {
  let prog = {};
  try {
    prog = JSON.parse(localStorage.getItem('driver95_progress') || '{}');
  } catch(e) {}
  
  // Migration fallback for old favorites format
  if (localStorage.getItem('driver95_favorites')) {
    const oldFavs = JSON.parse(localStorage.getItem('driver95_favorites') || '[]');
    let modified = false;
    oldFavs.forEach(id => {
      if (!prog[id]) {
        prog[id] = { correct: 0, incorrect: 0, lastResult: null, favorite: true, lastSeen: null };
        modified = true;
      } else if (!prog[id].favorite) {
        prog[id].favorite = true;
        modified = true;
      }
    });
    if (modified) {
      localStorage.setItem('driver95_progress', JSON.stringify(prog));
    }
    localStorage.removeItem('driver95_favorites');
  }
  return prog;
}

function saveProgress(prog) {
  localStorage.setItem('driver95_progress', JSON.stringify(prog));
}

function recordQuestionResult(qId, isCorrect) {
  const prog = getProgress();
  if (!prog[qId]) {
    prog[qId] = { correct: 0, incorrect: 0, lastResult: null, favorite: false, lastSeen: null };
  }
  
  const card = prog[qId];
  if (isCorrect) {
    card.correct = (card.correct || 0) + 1;
    card.lastResult = 'correct';
  } else {
    card.incorrect = (card.incorrect || 0) + 1;
    card.lastResult = 'incorrect';
  }
  card.lastSeen = new Date().toISOString();
  
  saveProgress(prog);
  updateFavoritesBadge();
  updateHomeProgressCards();
}

function updateHomeProgressCards() {
  const prog = getProgress();
  let correctCount = 0;
  let incorrectCount = 0;
  const questionIds = new Set(QUESTIONS.map(q => q.id));
  
  Object.keys(prog).forEach(qId => {
    const id = Number(qId);
    if (questionIds.has(id)) {
      if (prog[qId].lastResult === 'correct') {
        correctCount++;
      } else if (prog[qId].lastResult === 'incorrect') {
        incorrectCount++;
      }
    }
  });

  const correctEl = $('menuCorrectAnswersProgress');
  const incorrectEl = $('menuMistakesProgress');
  
  if (correctEl) correctEl.textContent = `${correctCount} ${getQuestionsWord(correctCount)}`;
  if (incorrectEl) {
    const errWord = getErrorsWord(incorrectCount);
    incorrectEl.textContent = `${incorrectCount} ${errWord}`;
  }
}

function getQuestionsWord(count) {
  if (lang === 'ru') {
    const lastDigit = count % 10;
    const lastTwoDigits = count % 100;
    if (lastTwoDigits >= 11 && lastTwoDigits <= 19) return 'вопросов';
    if (lastDigit === 1) return 'вопрос';
    if (lastDigit >= 2 && lastDigit <= 4) return 'вопроса';
    return 'вопросов';
  }
  if (lang === 'uk') {
    const lastDigit = count % 10;
    const lastTwoDigits = count % 100;
    if (lastTwoDigits >= 11 && lastTwoDigits <= 19) return 'питань';
    if (lastDigit === 1) return 'питання';
    if (lastDigit >= 2 && lastDigit <= 4) return 'питання';
    return 'питань';
  }
  if (lang === 'pl') {
    const lastDigit = count % 10;
    const lastTwoDigits = count % 100;
    if (lastTwoDigits >= 11 && lastTwoDigits <= 19) return 'pytań';
    if (lastDigit === 1) return 'pytanie';
    if (lastDigit >= 2 && lastDigit <= 4) return 'pytania';
    return 'pytań';
  }
  if (lang === 'de') {
    return count === 1 ? 'Frage' : 'Fragen';
  }
  if (lang === 'es') {
    return count === 1 ? 'pregunta' : 'preguntas';
  }
  if (lang === 'it') {
    return count === 1 ? 'domanda' : 'domande';
  }
  if (lang === 'tr') {
    return 'soru';
  }
  return count === 1 ? 'question' : 'questions';
}

function updateBookmarkVisual() {
  if (!session || !session.list || !session.list[session.index]) return;
  const q = session.list[session.index];
  const prog = getProgress();
  const isFav = prog[q.id] && prog[q.id].favorite === true;
  if (isFav) {
    $('bookmarkBtn').textContent = '♥';
    $('bookmarkBtn').classList.add('active');
  } else {
    $('bookmarkBtn').textContent = '♡';
    $('bookmarkBtn').classList.remove('active');
  }
}

function formatRemainingCount(count) {
  if (lang === 'ru') {
    const lastDigit = count % 10;
    const lastTwoDigits = count % 100;
    const prefix = (lastDigit === 1 && lastTwoDigits !== 11) ? 'Остался' : 'Осталось';
    return `${prefix} ${count} ${getQuestionsWord(count)}`;
  }
  if (lang === 'uk') {
    return `Залишилося ${count} ${getQuestionsWord(count)}`;
  }
  if (lang === 'pl') {
    return `Pozostało ${count} ${getQuestionsWord(count)}`;
  }
  if (lang === 'de') {
    return `Noch ${count} ${getQuestionsWord(count)}`;
  }
  if (lang === 'es') {
    return count === 1 ? '1 pregunta restante' : `${count} preguntas restantes`;
  }
  if (lang === 'it') {
    return count === 1 ? '1 domanda rimanente' : `${count} domande rimanenti`;
  }
  if (lang === 'tr') {
    return `${count} kalan soru`;
  }
  return count === 1 ? '1 question remaining' : `${count} questions remaining`;
}

function renderQuestion(){
  const q = session.list[session.index];
  updateBookmarkVisual();

  // question_view — every question rendered
  Analytics.questionViewed({
    session_id:  session.sessionId,
    question_id: q.id,
    language:    lang,
    category:    q.category || null,
    mode:        session.mode,
    position:    session.index + 1
  });

  // Milestone breadcrumbs (keep for funnel analysis)
  if (session && session.index === 4 && !session.q5ReachedTracked) {
    session.q5ReachedTracked = true;
    Analytics.track('question_5_reached', { session_id: session.sessionId, language: lang, mode: session.mode });
  }
  if (session && session.index === 9 && !session.q10ReachedTracked) {
    session.q10ReachedTracked = true;
    Analytics.track('question_10_reached', { session_id: session.sessionId, language: lang, mode: session.mode });
  }

  // Control Favorites Navigation controls
  const isNavMode = ['favorites', 'mistakes', 'lastCorrect', 'lastIncorrect'].includes(session.mode);
  if (isNavMode) {
    $('favPrevBtn').classList.remove('hidden');
    $('favNextBtn').classList.remove('hidden');
    $('favPrevBtn').disabled = (session.index === 0);
    $('favNextBtn').disabled = (session.index === session.list.length - 1);
  } else {
    $('favPrevBtn').classList.add('hidden');
    $('favNextBtn').classList.add('hidden');
  }

  selected = new Set();
  session.answered = false;
  session.questionStart = Date.now();
  if (session.mode === 'learn') {
    $('counter').textContent = formatRemainingCount(session.list.length - session.index);
  } else {
    $('counter').textContent = `${t('question')} ${session.index + 1} ${t('of')} ${session.list.length}`;
  }
  $('score').textContent = `✓ ${session.good} ✕ ${session.bad}`;
  $('quizBar').style.width = `${pct(session.index, session.list.length)}%`;
  const meta = [q.id ? `${t('question')} ${q.id}` : '', q.category || '', q.class || ''].filter(Boolean).join(' · ');
  $('questionMeta').textContent = meta;
  $('questionText').textContent = cleanText(q.question);
  $('feedback').className = 'feedback hidden';
  $('feedback').textContent = '';
  $('nextBtn').classList.add('hidden');
  $('checkBtn').classList.add('hidden');
  $('multiHint').classList.add('hidden');
  const imgEl = $('questionImage');
  imgEl.classList.add('hidden');
  imgEl.src = '';
  imgEl.onerror = null;

  if(q.image && q.image.trim()){
    imgEl.alt = cleanText(q.question) || t('question');
    imgEl.onerror = () => {
      imgEl.classList.add('hidden');
    };
    imgEl.src = q.image.trim();
    imgEl.classList.remove('hidden');
  }

  const isMulti = (q.correctIndexes || []).length > 1;
  if(isMulti){
    $('multiHint').textContent = t('multi');
    $('multiHint').classList.remove('hidden');
    $('checkBtn').classList.remove('hidden');
  }

  const answers = $('answers');
  answers.innerHTML = '';
  q.answers.forEach((text, idx) => {
    const btn = document.createElement('button');
    btn.className = 'answer';
    btn.textContent = cleanText(text) || '—';
    btn.onclick = () => isMulti ? toggleAnswer(idx, btn) : chooseAnswer(idx);
    answers.appendChild(btn);
  });
}

function toggleAnswer(idx, btn){
  if(session.answered) return;
  if(selected.has(idx)){
    selected.delete(idx);
    btn.classList.remove('selected');
  } else {
    selected.add(idx);
    btn.classList.add('selected');
  }
}

function chooseAnswer(idx){
  selected = new Set([idx]);
  finishAnswer();
}

function finishAnswer(){
  if(session.answered) return;
  session.answered = true;
  const q = session.list[session.index];
  const correctIndexes = q.correctIndexes || [];
  const buttons = [...document.querySelectorAll('.answer')];
  buttons.forEach(b=>b.classList.add('disabled'));
  correctIndexes.forEach(i => buttons[i]?.classList.add('correct'));

  const isCorrect = sameSet(selected, correctIndexes);
  const timeSpent = session.questionStart ? Math.round((Date.now() - session.questionStart) / 1000) : 0;

  recordQuestionResult(q.id, isCorrect);

  state.seen[q.id] = true;
  if(isCorrect){
    session.good++;
    state.correct[q.id] = true;
    delete state.wrong[q.id];
    state.mistakes = state.mistakes.filter(id => id !== q.id);
    $('feedback').className = 'feedback ok';
    $('feedback').textContent = q.explanation ? `${t('right')}. ${cleanText(q.explanation)}` : t('right');
  } else {
    session.bad++;
    [...selected].forEach(i => { if(!correctIndexes.includes(i)) buttons[i]?.classList.add('wrong'); });
    state.wrong[q.id] = true;
    delete state.correct[q.id];
    if(!state.mistakes.includes(q.id)) state.mistakes.push(q.id);
    const correctText = correctIndexes.map(i => cleanText(q.answers[i])).join('; ');
    $('feedback').className = 'feedback bad';
    $('feedback').textContent = `${t('wrong')} ${correctText}${q.explanation ? ' — ' + cleanText(q.explanation) : ''}`;
  }

  // answer_selected — primary per-question event
  Analytics.answerSelected({
    session_id:     session.sessionId,
    question_id:    q.id,
    correct:        isCorrect,
    answer_time_ms: timeSpent * 1000,   // timeSpent is in seconds; convert to ms
    language:       lang,
    mode:           session.mode
  });

  // question_passed / question_failed — separate events for funnel funnels
  if (isCorrect) {
    Analytics.questionPassed({ session_id: session.sessionId, question_id: q.id, language: lang, mode: session.mode });
  } else {
    Analytics.questionFailed({ session_id: session.sessionId, question_id: q.id, language: lang, mode: session.mode });
  }

  if (session && !session.firstAnsweredTracked) {
    session.firstAnsweredTracked = true;
    Analytics.track('first_question_answered', { session_id: session.sessionId, language: lang, mode: session.mode });
  }

  $('score').textContent = `✓ ${session.good} ✕ ${session.bad}`;
  $('checkBtn').classList.add('hidden');
  $('nextBtn').classList.remove('hidden');
  saveState();
  updateHome();
}


function finishSessionAnalytics(){
  if (!session) return;
  const duration = session.startTime ? Math.round((Date.now() - session.startTime) / 1000) : 0;
  const total   = session.initialTotal || session.list.length;
  const correct = session.good;
  const answered = session.good + session.bad;
  const denominator = session.mode === 'exam' ? total : answered;
  const pct = denominator > 0 ? Math.round((correct / denominator) * 100) : 0;
  Analytics.testFinished({
    session_id:      session.sessionId,
    mode:            session.mode,
    language:        lang,
    total_questions: total,
    correct:         correct,
    incorrect:       session.bad,
    percent:         pct,
    duration_sec:    duration
  });
  // Snapshot learning progress after every completed session
  Analytics.maybeTrackDailyProgress(lang, QUESTIONS.length);
}

function showResult(){
  if (!session) return;
  const total = session.initialTotal || session.list.length;
  const good = session?.good || 0;
  const bad = session?.bad || 0;
  const currentMode = session?.mode || null;
  sharePromptShownInCurrentSession = false;
  $('resultTitle').textContent = t('resultTitle');
  $('resultScoreBig').textContent = good;
  $('resultScoreTotal').textContent = t('resultOf').replace('{total}', total);
  $('resultMessage').textContent = good >= Math.ceil(total * 0.8) ? t('resultSuccess') : t('resultFail');
  $('resultSummary').textContent = t('resultSummary').replace('{good}', good).replace('{total}', total);
  $('resultGoodLabel').textContent = t('correct');
  $('resultBadLabel').textContent = t('errors');
  $('resultGood').textContent = good;
  $('resultBad').textContent = bad;
  $('resultAgainBtn').textContent = t('resultAgain');
  $('resultHomeBtn').textContent = t('resultHome');
  const shareCard = $('sharePromptCard');
  if (shareCard) {
    shareCard.classList.remove('sharePromptVisible');
    shareCard.classList.add('hidden');
  }
  show('result');
  updateHome();

  if (session) {
    const duration = session.startTime ? Math.round((Date.now() - session.startTime) / 1000) : 0;
    if (!session.resultScreenViewedTracked) {
      session.resultScreenViewedTracked = true;
      Analytics.track('result_screen_viewed', {
        test_session_id: session.sessionId,
        language: lang,
        mode: session.mode,
        correct_answers: session.good,
        total_questions: session.initialTotal || session.list.length,
        duration_seconds: duration
      });
    }

    finishSessionAnalytics();
    session = null;
  }

  // Show the share prompt if conditions are met (session is already null now)
  _maybeShowSharePrompt(good, total, currentMode);
}

// ── Share prompt helpers ──────────────────────────────────────────────────────
let lastSharePromptMode = null;
let sharePromptShownInCurrentSession = false;
let shareActionHandled = false;

function _countAnsweredQuestions() {
  try {
    const prog = JSON.parse(localStorage.getItem('driver95_progress') || '{}');
    return Object.values(prog).filter(c => c.lastResult !== null && c.lastResult !== undefined).length;
  } catch (_) { return 0; }
}

function _maybeShowSharePrompt(good, total, mode) {
  // Already dismissed or acted upon
  if (localStorage.getItem('driver95_share_dismissed') === '1') return;
  // Only on successful sessions (≥80% correct)
  if (total < 1 || good < Math.ceil(total * 0.8)) return;
  // Only after enough cumulative answers
  if (_countAnsweredQuestions() < SHARE_PROMPT_THRESHOLD) return;

  _showSharePrompt(mode);
}

function _showSharePrompt(mode) {
  const card = $('sharePromptCard');
  if (!card) return;

  lastSharePromptMode = mode || null;
  shareActionHandled = false;

  // Populate i18n text
  const titleEl = $('sharePromptTitle');
  const descEl  = $('sharePromptDesc');
  const shareBtn = $('sharePromptShareBtn');
  const dismissBtn = $('sharePromptDismissBtn');

  if (titleEl)   titleEl.textContent   = t('shareTitle');
  if (descEl)    descEl.textContent    = t('shareDesc');
  if (shareBtn)  shareBtn.textContent  = t('shareBtnShare');
  if (dismissBtn) dismissBtn.textContent = t('shareBtnDismiss');

  // Reveal share card
  card.classList.remove('hidden');
  card.classList.add('sharePromptVisible');

  if (!sharePromptShownInCurrentSession) {
    sharePromptShownInCurrentSession = true;
    Analytics.sharePromptShown({
      language: lang,
      mode: lastSharePromptMode
    });
  }
}

function _hideSharePrompt() {
  const card = $('sharePromptCard');
  if (!card) return;
  card.classList.remove('sharePromptVisible');
  const onEnd = () => {
    card.classList.add('hidden');
    card.removeEventListener('transitionend', onEnd);
  };
  card.addEventListener('transitionend', onEnd, { once: true });
  setTimeout(onEnd, 300);
}


function nextQuestion(){
  if (session.mode === 'lastCorrect' || session.mode === 'lastIncorrect') {
    const q = session.list[session.index];
    const prog = getProgress();
    const card = prog[q.id];
    const target = session.mode === 'lastCorrect' ? 'correct' : 'incorrect';
    const shouldKeep = card && card.lastResult === target;

    if (!shouldKeep) {
      session.list.splice(session.index, 1);
      
      if (session.list.length === 0) {
        showToast(t('emptySection'));
        finishSessionAnalytics();
        session = null;
        show('mainMenu');
        updateHome();
        updateActiveTab('home');
        updateFavoritesBadge();
        return;
      }
      
      if (session.index >= session.list.length) {
        session.index = session.list.length - 1;
      }
      
      const modeKey = session.mode === 'lastCorrect' ? 'menuCorrectTitle' : 'menuIncorrectTitle';
      $('modeTitle').textContent = `${t(modeKey)} (${session.list.length})`;
      renderQuestion();
      return;
    }
  }

  if (session.mode === 'learn') {
    const q = session.list[session.index];
    const prog = getProgress();
    const card = prog[q.id];
    const isCorrect = card && card.lastResult === 'correct';

    if (isCorrect) {
      session.list.splice(session.index, 1);
      
      if (session.list.length === 0) {
        showToast(t('allLearnedToast'));
        finishSessionAnalytics();
        session = null;
        show('mainMenu');
        updateHome();
        updateActiveTab('home');
        updateFavoritesBadge();
        return;
      }
      
      if (session.index >= session.list.length) {
        session.index = session.list.length - 1;
      }
      
      renderQuestion();
      return;
    }
  }

  session.index++;
  if(session.index >= session.list.length){
    $('quizBar').style.width = '100%';
    showResult();
    return;
  }
  renderQuestion();
}

['de', 'en', 'ru', 'es', 'pl', 'it', 'tr', 'uk'].forEach(l => {
  const el = $('lang' + l.charAt(0).toUpperCase() + l.slice(1));
  if (el) {
    el.onclick = () => { onboardingLang = l; updateOnboardingButtons(); };
  }
});
$('themeLight').onclick = () => applyTheme('light');
$('themeDark').onclick = () => applyTheme('dark');
$('onboardingContinue').onclick = () => selectLanguage(onboardingLang);
function updateActiveTab(tabClass) {
  document.querySelectorAll('.bottomNav span').forEach(el => {
    el.classList.remove('active');
  });
  document.querySelectorAll('.navTab' + tabClass.charAt(0).toUpperCase() + tabClass.slice(1)).forEach(el => {
    el.classList.add('active');
  });
}

$('settingsBtn').onclick = () => { show('settings'); updateActiveTab('settings'); };
$('menuRandomBtn').onclick = () => startSession('random');
$('menuTopicsBtn').onclick = () => show('home');
$('menuMistakesBtn').onclick = () => startSession('lastIncorrect');
$('menuCorrectAnswersBtn').onclick = () => startSession('lastCorrect');
$('menuStatsBtn').onclick = () => { show('stats'); updateStats(); updateActiveTab('stats'); };
$('changeLangBtn').onclick = () => { onboardingLang = lang || 'de'; updateOnboardingButtons(); show('onboarding'); };
$('continueBtn').onclick = () => startSession('learn');
$('examBtn').onclick = () => startSession('exam');
$('mistakesBtn').onclick = () => startSession('lastIncorrect');
$('randomBtn').onclick = () => startSession('random');

// Bottom Nav Bindings using Classes
document.querySelectorAll('.navTabHome').forEach(el => {
  el.onclick = () => { show('mainMenu'); updateHome(); updateActiveTab('home'); };
});
document.querySelectorAll('.navTabStats').forEach(el => {
  el.onclick = () => { show('stats'); updateStats(); updateActiveTab('stats'); };
});
document.querySelectorAll('.navTabFavorites').forEach(el => {
  el.onclick = () => startSession('favorites');
});
document.querySelectorAll('.navTabSettings').forEach(el => {
  el.onclick = () => { show('settings'); updateActiveTab('settings'); };
});

// Settings screen handlers
$('settingsBackBtn').onclick = () => { show('mainMenu'); updateActiveTab('home'); };
$('settingsThemeLight').onclick = () => applyTheme('light');
$('settingsThemeDark').onclick = () => applyTheme('dark');
$('settingsResetBtn').onclick = () => {
  if (confirm(t('resetConfirm'))) {
    localStorage.removeItem(storageKey());
    localStorage.removeItem('driver95_progress');
    localStorage.removeItem('driver95_share_dismissed');
    sharePromptShownInCurrentSession = false;
    shareActionHandled = false;
    lastSharePromptMode = null;
    state = loadState();
    updateHome();
    show('mainMenu');
    updateActiveTab('home');
    showToast(t('resetDone'));
  }
};
['de', 'en', 'ru', 'es', 'pl', 'it', 'tr', 'uk'].forEach(l => {
  const el = $('settingsLang' + l.charAt(0).toUpperCase() + l.slice(1));
  if (el) {
    el.onclick = () => { selectLanguage(l); show('mainMenu'); updateActiveTab('home'); };
  }
});

// Bookmark (Favorites) toggle button
$('bookmarkBtn').onclick = () => {
  if (!session || !session.list || !session.list[session.index]) return;
  const q = session.list[session.index];
  const prog = getProgress();
  
  if (!prog[q.id]) {
    prog[q.id] = { correct: 0, incorrect: 0, lastResult: null, favorite: false, lastSeen: null };
  }
  
  const isFav = prog[q.id].favorite === true;
  
  if (isFav) {
    // Remove from favorites
    prog[q.id].favorite = false;
    saveProgress(prog);
    updateFavoritesBadge();
    Analytics.favoriteRemoved({ question_id: q.id, language: lang });

    if (session.mode === 'favorites') {
      // Remove from active session questions list
      session.list = session.list.filter(item => item.id !== q.id);
      
      if (session.list.length === 0) {
        showToast(t('emptyFavorites'));
        trackAbandoned('favorites_removed');
        session = null;
        show('mainMenu');
        updateHome();
        updateActiveTab('home');
        updateFavoritesBadge();
        return;
      }
      
      // Auto-open next or previous question
      if (session.index >= session.list.length) {
        session.index = session.list.length - 1;
      }
      
      // Update header count title
      $('modeTitle').textContent = `${t('favoritesTitle')} (${session.list.length})`;
      renderQuestion();
    } else {
      updateBookmarkVisual();
    }
  } else {
    // Add to favorites
    prog[q.id].favorite = true;
    saveProgress(prog);
    updateBookmarkVisual();
    updateFavoritesBadge();
    Analytics.favoriteAdded({ question_id: q.id, language: lang });
  }
};

$('favPrevBtn').onclick = () => {
  const isNavMode = session && ['favorites', 'mistakes', 'lastCorrect', 'lastIncorrect'].includes(session.mode);
  if (isNavMode && session.index > 0) {
    session.index--;
    renderQuestion();
  }
};

$('favNextBtn').onclick = () => {
  const isNavMode = session && ['favorites', 'mistakes', 'lastCorrect', 'lastIncorrect'].includes(session.mode);
  if (isNavMode && session.index < session.list.length - 1) {
    session.index++;
    renderQuestion();
  }
};

$('nextBtn').onclick = nextQuestion;
$('checkBtn').onclick = finishAnswer;
$('backBtn').onclick = () => {
  show('mainMenu');
  updateHome();
  updateActiveTab('home');
  updateFavoritesBadge();
};
$('statsBackBtn').onclick = () => { show('mainMenu'); updateHome(); updateActiveTab('home'); };
$('resultBackBtn').onclick = () => { show('mainMenu'); updateHome(); updateActiveTab('home'); };
$('resultHomeBtn').onclick = () => { show('mainMenu'); updateHome(); updateActiveTab('home'); };
$('resultAgainBtn').onclick = () => { if(session?.mode) startSession(session.mode); else { show('mainMenu'); updateActiveTab('home'); } };

// ── Share prompt button handlers ─────────────────────────────────────
async function _copyShareLink(url) {
  let copied = false;
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(url);
      copied = true;
    } catch (_) {}
  }
  if (!copied) {
    try {
      const textArea = document.createElement('textarea');
      textArea.value = url;
      textArea.style.top = '0';
      textArea.style.left = '0';
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      textArea.style.pointerEvents = 'none';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      copied = document.execCommand('copy');
      document.body.removeChild(textArea);
    } catch (_) {}
  }

  if (copied) {
    showToast(t('shareCopied'));
    Analytics.shareLinkCopied({
      language: lang,
      mode: lastSharePromptMode
    });
    return true;
  }

  showToast(t('shareError'));
  return false;
}

$('sharePromptShareBtn').onclick = async () => {
  if (shareActionHandled) return;
  shareActionHandled = true;

  Analytics.shareClicked({
    language: lang,
    mode: lastSharePromptMode
  });

  const shareData = {
    title: 'Driver95',
    text:  t('shareDesc'),
    url:   'https://driver95.eu'
  };
  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (err) {
      if (err.name !== 'AbortError') {
        await _copyShareLink(shareData.url);
      }
    }
  } else {
    await _copyShareLink(shareData.url);
  }
  // Mark as acted upon regardless of share outcome
  localStorage.setItem('driver95_share_dismissed', '1');
  _hideSharePrompt();
};

$('sharePromptDismissBtn').onclick = () => {
  if (shareActionHandled) return;
  shareActionHandled = true;

  localStorage.setItem('driver95_share_dismissed', '1');
  _hideSharePrompt();
  Analytics.shareDismissed({
    language: lang,
    mode: lastSharePromptMode
  });
};

$('resetBtn').onclick = () => {
  if(confirm(t('resetConfirm'))){
    localStorage.removeItem(storageKey());
    localStorage.removeItem('driver95_progress');
    localStorage.removeItem('driver95_share_dismissed');
    sharePromptShownInCurrentSession = false;
    shareActionHandled = false;
    lastSharePromptMode = null;
    state = loadState();
    updateHome();
    updateActiveTab('home');
    showToast(t('resetDone'));
  }
};

document.querySelectorAll('.logoMark, .miniLogo').forEach(el => {
  el.onclick = () => {
    onboardingLang = lang || 'de';
    updateOnboardingButtons();
    show('onboarding');
  };
});

updateFavoritesBadge();
updateHomeProgressCards();
applyTheme(theme);
updateOnboardingButtons();
// A landing CTA is an explicit language choice; ordinary visits keep onboarding.
if (launchLanguage) {
  selectLanguage(launchLanguage);
  Analytics.track('trainer_entry', {language: launchLanguage, entry_type: 'landing_cta'});
} else { show('onboarding'); }

// Track PWA Installation
window.addEventListener('appinstalled', () => {
  Analytics.track('pwa_installed');
});

// Track page/tab close or refresh during an active test session
window.addEventListener('pagehide', (event) => {
  if (session && !event.persisted) {
    trackAbandoned('page_exit');
  }
});

// Track App Open
Analytics.track('app_open', { language: lang || onboardingLang });
// Daily learning progress snapshot (fires at most once per day)
Analytics.maybeTrackDailyProgress(lang || onboardingLang, QUESTIONS.length);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js')
      .then(reg => console.log('Service Worker registered', reg))
      .catch(err => console.error('Service Worker registration failed', err));
  });
}

// Optional interest measurement only: no contact details and no enquiry sent.
$('partnerInterestBtn').onclick = () => {
  Analytics.track('partner_interest', {language: lang, placement: 'test_result', interest_type: 'training_provider'});
  $('partnerInterestBtn').hidden = true;
  $('partnerInterestThanks').hidden = false;
};
