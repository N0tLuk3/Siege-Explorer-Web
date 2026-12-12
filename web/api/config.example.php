<?php
// Kopiere diese Datei zu config.php und trage den Token ein. config.php nie auf GitHub hochladen.
return [
    // Classic Token des Bot-Accounts mit dem Recht public_repo.
    // Ohne Token öffnet das Meldeformular stattdessen die GitHub-Seite.
    'github_token' => 'HIER_TOKEN_EINTRAGEN',

    // Repo mit den Karten (besitzer/name)
    'maps_repo' => 'N0tLuk3/Siege-Maps',
    // Repo, in dem die Meldungen als Issues landen
    'issues_repo' => 'N0tLuk3/Siege-Explorer-Web',
    // Meldungen pro Anschluss und Stunde
    'reports_per_hour' => 5,
    // so oft wird nach neuen Karten geschaut (Minuten)
    'maps_refresh_minutes' => 30,
];
