# Télécharger TMe 3.0

## Windows

[Installer le launcher TMe Alpha 2](https://raw.githubusercontent.com/Toka120/TMe-3-Demo/main/distribution/TMe-Launcher-Alpha-2-Setup.exe)

1. Installe et ouvre le launcher.
2. Dans Bibliothèque, installe Team Manager eSport.
3. Dans Mises à jour, vérifie les nouvelles versions et installe celles proposées.

Le catalogue public est configuré par défaut. Les anciennes versions installées restent disponibles dans les détails de l’application.

La version actuelle de TMe est 3.0.0-alpha.15. La détection de draft et l’application des runes restent expérimentales. Les rangs sont issus des profils locaux importés. Kiting et Listen ne sont pas encore distribués sur ce canal.

## Pour l’éditeur

Le launcher lit [catalog.json](catalog.json). Pour publier une nouvelle version de TMe, ajouter son exécutable autonome dans `packages/tme/<version>/application.exe`, puis mettre à jour le catalogue avec la version et les notes. Les versions précédentes peuvent rester disponibles.
