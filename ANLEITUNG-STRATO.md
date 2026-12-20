# Siege Explorer bei Strato hochladen

Hochgeladen wird nur der **Inhalt des Ordners `web`**, rund 1,3 MB. Die Karten bleiben auf GitHub.

Die Menünamen bei Strato können in deinem Paket etwas anders lauten. Du brauchst ein Paket mit Webspace und PHP. Ein reines Domain-Paket hat keinen Speicherplatz.

## 1. Token eintragen

1. Öffne auf deinem PC den Ordner `web/api`.
2. Kopiere `config.example.php` und nenne die Kopie `config.php`.
3. Ersetze in `config.php` den Text `HIER_TOKEN_EINTRAGEN` durch den Token des Bot-Accounts. Die Anführungszeichen bleiben stehen.

Ohne Token läuft die Seite auch. Das Meldeformular öffnet dann GitHub, und wer etwas meldet, braucht dort ein Konto.

`config.php` wird von Git ignoriert. Lade sie nie auf GitHub hoch.

## 2. Alte Dateien vom Webspace löschen

Lösche alles, was du beim ersten Versuch hochgeladen hast, vor allem `.env`, `.git`, `.repo-cache`, `serve.ts`, `repo.ts`, `report.ts`, `src` und `target`.

Versteckte Dateien zeigt FileZilla über **Server → Auflistung versteckter Dateien erzwingen**.

Lag die `.env` mit einem Token auf dem Webspace, lösche diesen Token auf GitHub, erstelle einen neuen und trage ihn in `config.php` ein.

## 3. Mit FileZilla verbinden

1. Öffne im Strato-Kundenlogin dein Paket und dort **Datenbanken und Webspace → SFTP & SSH**. Lege einen Zugang an, falls es noch keinen gibt. Dort stehen Server, Benutzername und Port (22).
2. Trage die Daten in FileZilla unter **Datei → Servermanager** ein, Protokoll **SFTP**.
3. Bestätige beim ersten Verbinden den Schlüssel des Servers.

## 4. Hochladen

1. Lege auf dem Webspace einen Ordner an, zum Beispiel `siege`.
2. Öffne in FileZilla links den Ordner `web` und rechts den Ordner `siege`.
3. Markiere links **alles** im Ordner `web` und lade es hoch.

So muss es auf dem Webspace aussehen:

```
siege/
  .htaccess
  index.html
  impressum.html
  datenschutz.html
  lizenzen.html
  maps.json
  app.js  i18n.js  report.js  wasm.js  style.css
  api/      (mit .htaccess, config.php und dem Ordner data)
  fonts/
  pkg/
```

Liegt die `index.html` in `siege/web/`, hast du den Ordner statt seines Inhalts hochgeladen.

## 5. Domain und PHP einstellen

1. **Domains → Domainverwaltung**: Leite `r6siege.net` intern auf den Ordner `siege` um. Mach dasselbe für `www.r6siege.net`, falls es getrennt aufgeführt ist.
2. **Datenbanken und Webspace → PHP-Version einstellen**: Wähle für diesen Ordner PHP 8.3 oder neuer. Älter als 8.1 funktioniert nicht.
3. Prüfe, dass SSL für die Domain aktiv ist. Ohne `https` zeigt der Browser keine 3D-Karten.

Es kann etwas dauern, bis die Umleitung greift.

## 6. Prüfen

| Adresse | Richtig ist |
|---|---|
| `https://r6siege.net/` | Die Seite erscheint, „150 Karten verfügbar“ oder mehr |
| `https://r6siege.net/api/maps.php` | Viel Text, der mit `{"repo":` beginnt |
| `https://r6siege.net/api/report.php` | `{"enabled":true}` |
| `https://r6siege.net/api/config.example.php` | Fehler 403 |
| `https://r6siege.net/.htaccess` | Fehler 403 |

Öffne danach eine Karte und schick eine Testmeldung über das Formular ab.

## Wenn etwas nicht geht

- **Stratos Platzhalterseite erscheint:** Die Domain zeigt noch nicht auf den Ordner (Schritt 5), oder die Umleitung ist noch nicht aktiv.
- **Fehler 500 auf allen Seiten:** Benenne `.htaccess` zum Testen in `htaccess.txt` um. Geht die Seite dann, verträgt dein Paket eine Zeile darin nicht.
- **Fehler 500 nur bei `api/…`:** Die PHP-Version ist zu alt, oder in `config.php` fehlt ein Anführungszeichen oder Komma.
- **`api/maps.php` zeigt PHP-Code:** PHP ist für diesen Ordner nicht aktiv. Lösche `config.php` sofort vom Webspace, bis das behoben ist.
- **`{"enabled":false}`:** `config.php` fehlt auf dem Webspace, oder der Token ist nicht richtig eingetragen.
- **Meldungen kommen nicht an:** Die Fehlermeldung im Formular nennt eine Nummer.
  - **GitHub 401:** Der Token ist ungültig, abgelaufen oder unvollständig kopiert.
  - **GitHub 403 oder 404:** Der Token darf im Repo keine Issues anlegen. Nimm einen Classic Token mit `public_repo`, keinen Fine-grained Token.
  - **GitHub 410:** Issues sind im Repo ausgeschaltet.
  - **Ohne Nummer:** Der Webspace erreicht GitHub nicht, oder der Ordner `api/data` ist nicht beschreibbar (Rechte 755).

## Später aktualisieren

- **Neue Karten:** Lade sie nur ins GitHub-Repo `Siege-Maps`. Die Website findet sie nach spätestens etwa 30 Minuten selbst.
- **Änderungen an der Website:** Lade die geänderten Dateien aus `web` erneut hoch. Behalte auf dem Webspace `api/config.php` und den Inhalt von `api/data`.
- **Token abgelaufen:** Trage den neuen Token in `config.php` ein und lade nur diese Datei hoch.
