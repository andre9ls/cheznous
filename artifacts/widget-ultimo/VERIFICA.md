# Aggiornamento “Ultimo” Stats dal widget

La versione precedente del widget aggiornava `consumi_stats.consumed` ma non `consumi_stats.lastUsed`; per questo il campo “Ultimo” in Stats restava invariato dopo gli utilizzi dal telefono. Il nuovo aggiornamento imposta anche `lastUsed` all’ora server nella stessa transazione che decrementa la scorta e registra il consumo. La pagina ChezNous ascolta già il documento Firestore e renderizza il campo in tempo reale.

Verifica eseguita: `assembleDebug` completato con JDK 17. La verifica automatica delle regole Firestore non è stata eseguita perché l’emulatore locale non è disponibile nell’ambiente. Le regole limitano `lastUsed` al solo prodotto consumato e richiedono `request.time`; gli altri campi rimangono protetti.

L’APK debug prodotto è incluso accanto a questo file. Per usare la correzione, aggiornare MoneyManager all’APK nuovo mantenendo il collegamento ChezNous bidirezionale autorizzato; le regole aggiornate devono essere pubblicate in Firebase separatamente.
