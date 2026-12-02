(function () {
    var STORE_KEY = 'dbj-intake-v1';
    var SCHEMA_ID = 'dbj-intake/v1';
    var MAX_EDGE = 1600;
    var THUMB_EDGE = 160;
    var JPEG_QUALITY = 0.72;
    var MAX_PARALLEL = 2;
    var MAX_PDF_BYTES = 8 * 1024 * 1024;
    var LOW_CONFIDENCE = 0.4;

    var I18N = {
        en: {
            appName: "Document Intake",
            tagline: "Phone photos in. A clean loan application out.",
            language: "Language",
            step1: "1. Choose the programme",
            step2: "2. Add the business papers",
            step2Hint: "Take a photo of each page, or add photos and PDFs you already have. Each one is read for you.",
            takePhoto: "Take a photo",
            addFiles: "Add photos or PDFs",
            noDocs: "No papers yet. Start with the ID, the TRN and the business registration.",
            step3: "3. Check the application",
            step3Hint: "Filled in from the papers. Tap any box to correct it.",
            step4: "4. What is still needed",
            step5: "5. Send it on",
            sApplicant: "Applicant",
            sBusiness: "Business",
            sFinance: "Bank and finances",
            sRequest: "The request",
            stQueued: "Waiting",
            stReading: "Reading",
            stRead: "Read",
            stRetake: "Retake",
            stFailed: "Not read",
            stOffline: "Waiting for signal",
            retry: "Try again",
            remove: "Remove",
            from: "From",
            edited: "Edited by you",
            conflict: "The papers disagree. Also seen: ",
            allThere: "Everything this programme asks for is here.",
            stillNeeded: "{n} still needed",
            ready: "Ready to send",
            download: "Download the application (JSON)",
            copy: "Copy JSON",
            print: "Print a summary",
            startOver: "Start a new application",
            copied: "Copied",
            downloaded: "Saved to your downloads",
            offline: "No signal right now. Papers will be read as soon as you are back online.",
            aiOff: "Document reading is not switched on yet. You can still fill in the application by hand.",
            tooLarge: "That file is too large. Retake the photo a little further away.",
            confirmStartOver: "Clear this application and start again?",
            footer: "Open source and free for every institution in the region. Built to work on a weak signal.",
            settingsNote: "Programme checklists are settings, not code: each institution sets its own.",
            idExpired: "The ID expired on {date}.",
            tccExpired: "The tax compliance certificate expired on {date}.",
            statementOld: "The bank statement is more than {days} days old.",
            readIssue: "{doc}: {issue}",
            purposeHint: "What the money is for, in the applicant's words",
            pdf: "PDF",
            chooseFirst: "Choose a programme to see what it needs.",
            printTitle: "Loan application summary",
            printDocs: "Papers received",
            printNeeds: "Still needed",
            noneYet: "None yet",
            loading: "Loading programmes",
            loadFailed: "The programmes could not be loaded. Check the connection and reload.",
            desk: "Partner desk",
            deskReview: "DBJ analyst",
            menuApply: "Prepare application",
            menuReview: "Review queue",
            questionEyebrow: "Application readiness",
            question: "Is this application ready to send?",
            answerReady: "Yes. Everything this programme asks for is here.",
            answerOpen: "Not yet: {n} still needed.",
            metricPapers: "Papers read",
            metricFields: "Fields filled",
            metricNeeded: "Still needed",
            next: "Next",
            nextAdd: "Add the missing paper: {item}.",
            nextApprove: "Approve and export the application.",
            nextStart: "Photograph the ID, the TRN card and the business registration.",
            papersTitle: "Papers",
            programme: "Programme",
            dropCopy: "Photograph each page, or add photos and PDFs you already have. Every paper is read for you.",
            requiredTitle: "What this programme asks for",
            applicationTitle: "Application",
            applicationNote: "Filled from the papers. Click a value to correct it.",
            approveExport: "Approve and export",
            exportDraft: "Export draft",
            sourceFrom: "From {doc}",
            differs: "Differs: {values}",
            f: {
                fullName: "Full name", dateOfBirth: "Date of birth", idNumber: "ID number", idExpiry: "ID expires",
                trn: "TRN", address: "Home address", parish: "Parish", phone: "Phone", email: "Email",
                businessName: "Business name", tradingName: "Trading as", registrationNumber: "Registration number",
                registrationDate: "Registered on", businessAddress: "Business address", sector: "Sector",
                tccValidUntil: "TCC valid until", bankName: "Bank", accountNumberLast4: "Account (last 4 digits)",
                statementPeriod: "Statement period", closingBalance: "Closing balance", totalDeposits: "Deposits in period",
                revenue: "Revenue", netProfit: "Net profit", amount: "Amount needed", currency: "Currency",
                purpose: "Purpose", damageDescription: "Damage"
            },
            r: {
                identity: "Photo ID", trn: "TRN", address: "Proof of address", registration: "Business registration",
                statement: "Recent bank statement", damage: "Photos of the damage", quote: "Quote or invoice for the repairs",
                tcc: "Tax compliance certificate", financials: "Financial statements"
            },
            d: {
                national_id: "National ID", drivers_licence: "Driver's licence", passport: "Passport", trn_card: "TRN card",
                business_registration: "Business registration", tax_compliance_certificate: "Tax compliance certificate",
                utility_bill: "Utility bill", bank_statement: "Bank statement", financial_statement: "Financial statement",
                invoice_or_quote: "Quote or invoice", damage_photo: "Damage photo", other: "Other document"
            }
        },
        fr: {
            appName: "Dépôt de documents",
            tagline: "Des photos prises au téléphone. Une demande de prêt prête à envoyer.",
            language: "Langue",
            step1: "1. Choisissez le programme",
            step2: "2. Ajoutez les papiers de l'entreprise",
            step2Hint: "Prenez chaque page en photo, ou ajoutez les photos et PDF que vous avez déjà. Chacun est lu pour vous.",
            takePhoto: "Prendre une photo",
            addFiles: "Ajouter photos ou PDF",
            noDocs: "Aucun papier pour l'instant. Commencez par la pièce d'identité, le TRN et l'immatriculation de l'entreprise.",
            step3: "3. Vérifiez la demande",
            step3Hint: "Remplie à partir des papiers. Touchez une case pour la corriger.",
            step4: "4. Ce qui manque encore",
            step5: "5. Transmettez-la",
            sApplicant: "Demandeur",
            sBusiness: "Entreprise",
            sFinance: "Banque et finances",
            sRequest: "La demande",
            stQueued: "En attente",
            stReading: "Lecture",
            stRead: "Lu",
            stRetake: "À reprendre",
            stFailed: "Non lu",
            stOffline: "En attente de réseau",
            retry: "Réessayer",
            remove: "Retirer",
            from: "Source",
            edited: "Modifié par vous",
            conflict: "Les papiers ne concordent pas. Vu aussi : ",
            allThere: "Tout ce que ce programme demande est là.",
            stillNeeded: "{n} élément(s) manquant(s)",
            ready: "Prête à envoyer",
            download: "Télécharger la demande (JSON)",
            copy: "Copier le JSON",
            print: "Imprimer un résumé",
            startOver: "Commencer une nouvelle demande",
            copied: "Copié",
            downloaded: "Enregistré dans vos téléchargements",
            offline: "Pas de réseau pour le moment. Les papiers seront lus dès le retour de la connexion.",
            aiOff: "La lecture des documents n'est pas encore activée. Vous pouvez remplir la demande à la main.",
            tooLarge: "Ce fichier est trop volumineux. Reprenez la photo d'un peu plus loin.",
            confirmStartOver: "Effacer cette demande et recommencer ?",
            footer: "Logiciel libre, gratuit pour toutes les institutions de la région. Conçu pour fonctionner avec un réseau faible.",
            settingsNote: "Les listes des programmes sont des réglages, pas du code : chaque institution définit les siennes.",
            idExpired: "La pièce d'identité a expiré le {date}.",
            tccExpired: "Le certificat de conformité fiscale a expiré le {date}.",
            statementOld: "Le relevé bancaire date de plus de {days} jours.",
            readIssue: "{doc} : {issue}",
            purposeHint: "À quoi servira l'argent, selon les mots du demandeur",
            pdf: "PDF",
            chooseFirst: "Choisissez un programme pour voir ce qu'il demande.",
            printTitle: "Résumé de la demande de prêt",
            printDocs: "Papiers reçus",
            printNeeds: "Encore à fournir",
            noneYet: "Aucun pour l'instant",
            loading: "Chargement des programmes",
            loadFailed: "Les programmes n'ont pas pu être chargés. Vérifiez la connexion et rechargez.",
            desk: "Guichet partenaire",
            deskReview: "Analyste DBJ",
            menuApply: "Préparer une demande",
            menuReview: "Demandes à examiner",
            questionEyebrow: "État de la demande",
            question: "Cette demande est-elle prête à envoyer ?",
            answerReady: "Oui. Tout ce que demande ce programme est là.",
            answerOpen: "Pas encore : {n} élément(s) manquant(s).",
            metricPapers: "Papiers lus",
            metricFields: "Champs remplis",
            metricNeeded: "Manquants",
            next: "Ensuite",
            nextAdd: "Ajoutez le papier manquant : {item}.",
            nextApprove: "Approuvez et exportez la demande.",
            nextStart: "Photographiez la pièce d'identité, la carte TRN et l'immatriculation de l'entreprise.",
            papersTitle: "Papiers",
            programme: "Programme",
            dropCopy: "Photographiez chaque page, ou ajoutez les photos et PDF que vous avez déjà. Chaque papier est lu pour vous.",
            requiredTitle: "Ce que demande ce programme",
            applicationTitle: "Demande",
            applicationNote: "Remplie à partir des papiers. Cliquez sur une valeur pour la corriger.",
            approveExport: "Approuver et exporter",
            exportDraft: "Exporter le brouillon",
            sourceFrom: "Source : {doc}",
            differs: "Diffère : {values}",
            f: {
                fullName: "Nom complet", dateOfBirth: "Date de naissance", idNumber: "N° de pièce d'identité", idExpiry: "Expiration de la pièce",
                trn: "TRN", address: "Adresse personnelle", parish: "Paroisse", phone: "Téléphone", email: "E-mail",
                businessName: "Nom de l'entreprise", tradingName: "Nom commercial", registrationNumber: "N° d'immatriculation",
                registrationDate: "Immatriculée le", businessAddress: "Adresse de l'entreprise", sector: "Secteur",
                tccValidUntil: "TCC valide jusqu'au", bankName: "Banque", accountNumberLast4: "Compte (4 derniers chiffres)",
                statementPeriod: "Période du relevé", closingBalance: "Solde de clôture", totalDeposits: "Dépôts sur la période",
                revenue: "Chiffre d'affaires", netProfit: "Bénéfice net", amount: "Montant demandé", currency: "Devise",
                purpose: "Objet", damageDescription: "Dégâts"
            },
            r: {
                identity: "Pièce d'identité avec photo", trn: "TRN", address: "Justificatif de domicile", registration: "Immatriculation de l'entreprise",
                statement: "Relevé bancaire récent", damage: "Photos des dégâts", quote: "Devis ou facture des réparations",
                tcc: "Certificat de conformité fiscale", financials: "États financiers"
            },
            d: {
                national_id: "Carte d'identité", drivers_licence: "Permis de conduire", passport: "Passeport", trn_card: "Carte TRN",
                business_registration: "Immatriculation de l'entreprise", tax_compliance_certificate: "Certificat de conformité fiscale",
                utility_bill: "Facture de services", bank_statement: "Relevé bancaire", financial_statement: "États financiers",
                invoice_or_quote: "Devis ou facture", damage_photo: "Photo des dégâts", other: "Autre document"
            }
        },
        ht: {
            appName: "Depo dokiman",
            tagline: "Foto ak telefòn ou. Yon demann prè ki pare pou voye.",
            language: "Lang",
            step1: "1. Chwazi pwogram nan",
            step2: "2. Mete papye biznis yo",
            step2Hint: "Pran yon foto chak paj, oswa mete foto ak PDF ou deja genyen. Nou li chak grenn pou ou.",
            takePhoto: "Pran yon foto",
            addFiles: "Mete foto oswa PDF",
            noDocs: "Poko gen papye. Kòmanse ak pyès idantite a, TRN nan ak anrejistreman biznis lan.",
            step3: "3. Verifye demann nan",
            step3Hint: "Nou ranpli l ak papye yo. Peze nenpòt bwat pou korije l.",
            step4: "4. Sa ki toujou manke",
            step5: "5. Voye l ale",
            sApplicant: "Moun k ap fè demann nan",
            sBusiness: "Biznis",
            sFinance: "Bank ak finans",
            sRequest: "Demann nan",
            stQueued: "Ap tann",
            stReading: "Ap li",
            stRead: "Li",
            stRetake: "Refè foto a",
            stFailed: "Pa li",
            stOffline: "Ap tann rezo",
            retry: "Eseye ankò",
            remove: "Retire",
            from: "Soti nan",
            edited: "Ou chanje l",
            conflict: "Papye yo pa dakò. Nou wè tou: ",
            allThere: "Tout sa pwogram sa a mande la.",
            stillNeeded: "{n} bagay toujou manke",
            ready: "Pare pou voye",
            download: "Telechaje demann nan (JSON)",
            copy: "Kopye JSON",
            print: "Enprime yon rezime",
            startOver: "Kòmanse yon nouvo demann",
            copied: "Kopye",
            downloaded: "Sove nan telechajman ou yo",
            offline: "Pa gen rezo kounye a. N ap li papye yo depi rezo a tounen.",
            aiOff: "Lekti dokiman poko aktive. Ou ka toujou ranpli demann nan ak men.",
            tooLarge: "Fichye sa a twò gwo. Refè foto a yon ti jan pi lwen.",
            confirmStartOver: "Efase demann sa a epi rekòmanse?",
            footer: "Lojisyèl lib, gratis pou tout enstitisyon nan rejyon an. Fèt pou mache menm lè rezo a fèb.",
            settingsNote: "Lis pwogram yo se paramèt, se pa kòd: chak enstitisyon fikse pa l.",
            idExpired: "Pyès idantite a ekspire {date}.",
            tccExpired: "Sètifika konfòmite fiskal la ekspire {date}.",
            statementOld: "Relve bank lan gen plis pase {days} jou.",
            readIssue: "{doc}: {issue}",
            purposeHint: "Pou ki sa lajan an ye, nan pwòp mo moun nan",
            pdf: "PDF",
            chooseFirst: "Chwazi yon pwogram pou wè sa li mande.",
            printTitle: "Rezime demann prè a",
            printDocs: "Papye nou resevwa",
            printNeeds: "Sa ki toujou manke",
            noneYet: "Poko genyen",
            loading: "Ap chaje pwogram yo",
            loadFailed: "Nou pa t ka chaje pwogram yo. Tcheke koneksyon an epi rechaje paj la.",
            desk: "Biwo patnè",
            deskReview: "Analis DBJ",
            menuApply: "Prepare yon demann",
            menuReview: "Demann pou revize",
            questionEyebrow: "Kote demann nan ye",
            question: "Èske demann sa a pare pou voye?",
            answerReady: "Wi. Tout sa pwogram sa a mande la.",
            answerOpen: "Poko: {n} bagay toujou manke.",
            metricPapers: "Papye li",
            metricFields: "Bwat ranpli",
            metricNeeded: "Toujou manke",
            next: "Apre sa",
            nextAdd: "Mete papye ki manke a: {item}.",
            nextApprove: "Apwouve epi ekspòte demann nan.",
            nextStart: "Pran foto pyès idantite a, kat TRN nan ak anrejistreman biznis lan.",
            papersTitle: "Papye",
            programme: "Pwogram",
            dropCopy: "Pran foto chak paj, oswa mete foto ak PDF ou deja genyen. Nou li chak papye pou ou.",
            requiredTitle: "Sa pwogram sa a mande",
            applicationTitle: "Demann",
            applicationNote: "Ranpli ak papye yo. Klike sou yon valè pou korije l.",
            approveExport: "Apwouve epi ekspòte",
            exportDraft: "Ekspòte bouyon an",
            sourceFrom: "Soti nan {doc}",
            differs: "Pa menm: {values}",
            f: {
                fullName: "Non konplè", dateOfBirth: "Dat nesans", idNumber: "Nimewo pyès idantite", idExpiry: "Pyès la ekspire",
                trn: "TRN", address: "Adrès lakay", parish: "Pawas", phone: "Telefòn", email: "Imèl",
                businessName: "Non biznis lan", tradingName: "Non komèsyal", registrationNumber: "Nimewo anrejistreman",
                registrationDate: "Anrejistre le", businessAddress: "Adrès biznis lan", sector: "Sektè",
                tccValidUntil: "TCC valab jiska", bankName: "Bank", accountNumberLast4: "Kont (4 dènye chif)",
                statementPeriod: "Peryòd relve a", closingBalance: "Balans final", totalDeposits: "Depo nan peryòd la",
                revenue: "Revni", netProfit: "Pwofi nèt", amount: "Kantite lajan ki nesesè", currency: "Lajan",
                purpose: "Pou ki sa", damageDescription: "Domaj"
            },
            r: {
                identity: "Pyès idantite ak foto", trn: "TRN", address: "Prèv adrès", registration: "Anrejistreman biznis",
                statement: "Relve bank resan", damage: "Foto domaj yo", quote: "Devi oswa fakti pou reparasyon yo",
                tcc: "Sètifika konfòmite fiskal", financials: "Eta finansye"
            },
            d: {
                national_id: "Kat idantite nasyonal", drivers_licence: "Lisans pou kondi", passport: "Paspò", trn_card: "Kat TRN",
                business_registration: "Anrejistreman biznis", tax_compliance_certificate: "Sètifika konfòmite fiskal",
                utility_bill: "Fakti sèvis", bank_statement: "Relve bank", financial_statement: "Eta finansye",
                invoice_or_quote: "Devi oswa fakti", damage_photo: "Foto domaj", other: "Lòt dokiman"
            }
        },
        es: {
            appName: "Recepción de documentos",
            tagline: "Fotos del teléfono. Una solicitud de préstamo lista.",
            language: "Idioma",
            step1: "1. Elija el programa",
            step2: "2. Añada los papeles del negocio",
            step2Hint: "Tome una foto de cada página o añada las fotos y PDF que ya tenga. Cada uno se lee por usted.",
            takePhoto: "Tomar una foto",
            addFiles: "Añadir fotos o PDF",
            noDocs: "Todavía no hay papeles. Empiece por la identificación, el TRN y el registro del negocio.",
            step3: "3. Revise la solicitud",
            step3Hint: "Completada a partir de los papeles. Toque cualquier casilla para corregirla.",
            step4: "4. Lo que aún falta",
            step5: "5. Envíela",
            sApplicant: "Solicitante",
            sBusiness: "Negocio",
            sFinance: "Banco y finanzas",
            sRequest: "La solicitud",
            stQueued: "En espera",
            stReading: "Leyendo",
            stRead: "Leído",
            stRetake: "Repetir",
            stFailed: "No leído",
            stOffline: "Esperando señal",
            retry: "Intentar de nuevo",
            remove: "Quitar",
            from: "De",
            edited: "Editado por usted",
            conflict: "Los papeles no coinciden. También se vio: ",
            allThere: "Está todo lo que pide este programa.",
            stillNeeded: "Faltan {n}",
            ready: "Lista para enviar",
            download: "Descargar la solicitud (JSON)",
            copy: "Copiar JSON",
            print: "Imprimir un resumen",
            startOver: "Empezar una solicitud nueva",
            copied: "Copiado",
            downloaded: "Guardado en sus descargas",
            offline: "Sin señal ahora. Los papeles se leerán en cuanto vuelva la conexión.",
            aiOff: "La lectura de documentos aún no está activada. Puede completar la solicitud a mano.",
            tooLarge: "Ese archivo es demasiado grande. Repita la foto un poco más lejos.",
            confirmStartOver: "¿Borrar esta solicitud y empezar de nuevo?",
            footer: "Código abierto y gratuito para todas las instituciones de la región. Hecho para funcionar con poca señal.",
            settingsNote: "Las listas de cada programa son ajustes, no código: cada institución define las suyas.",
            idExpired: "La identificación venció el {date}.",
            tccExpired: "El certificado de cumplimiento tributario venció el {date}.",
            statementOld: "El estado de cuenta tiene más de {days} días.",
            readIssue: "{doc}: {issue}",
            purposeHint: "Para qué es el dinero, en palabras del solicitante",
            pdf: "PDF",
            chooseFirst: "Elija un programa para ver lo que pide.",
            printTitle: "Resumen de la solicitud de préstamo",
            printDocs: "Papeles recibidos",
            printNeeds: "Aún falta",
            noneYet: "Ninguno todavía",
            loading: "Cargando los programas",
            loadFailed: "No se pudieron cargar los programas. Revise la conexión y vuelva a cargar.",
            desk: "Mostrador del socio",
            deskReview: "Analista del DBJ",
            menuApply: "Preparar solicitud",
            menuReview: "Solicitudes por revisar",
            questionEyebrow: "Estado de la solicitud",
            question: "¿Está lista esta solicitud para enviar?",
            answerReady: "Sí. Está todo lo que pide este programa.",
            answerOpen: "Todavía no: faltan {n}.",
            metricPapers: "Papeles leídos",
            metricFields: "Campos completos",
            metricNeeded: "Faltan",
            next: "Siguiente",
            nextAdd: "Añada el papel que falta: {item}.",
            nextApprove: "Apruebe y exporte la solicitud.",
            nextStart: "Fotografíe la identificación, la tarjeta TRN y el registro del negocio.",
            papersTitle: "Papeles",
            programme: "Programa",
            dropCopy: "Fotografíe cada página o añada las fotos y PDF que ya tenga. Cada papel se lee por usted.",
            requiredTitle: "Lo que pide este programa",
            applicationTitle: "Solicitud",
            applicationNote: "Completada con los papeles. Haga clic en un valor para corregirlo.",
            approveExport: "Aprobar y exportar",
            exportDraft: "Exportar borrador",
            sourceFrom: "De: {doc}",
            differs: "Difiere: {values}",
            f: {
                fullName: "Nombre completo", dateOfBirth: "Fecha de nacimiento", idNumber: "Número de identificación", idExpiry: "Vence la identificación",
                trn: "TRN", address: "Dirección", parish: "Parroquia", phone: "Teléfono", email: "Correo",
                businessName: "Nombre del negocio", tradingName: "Nombre comercial", registrationNumber: "Número de registro",
                registrationDate: "Registrado el", businessAddress: "Dirección del negocio", sector: "Sector",
                tccValidUntil: "TCC válido hasta", bankName: "Banco", accountNumberLast4: "Cuenta (últimos 4 dígitos)",
                statementPeriod: "Período del estado de cuenta", closingBalance: "Saldo final", totalDeposits: "Depósitos del período",
                revenue: "Ingresos", netProfit: "Utilidad neta", amount: "Monto necesario", currency: "Moneda",
                purpose: "Propósito", damageDescription: "Daños"
            },
            r: {
                identity: "Identificación con foto", trn: "TRN", address: "Comprobante de domicilio", registration: "Registro del negocio",
                statement: "Estado de cuenta reciente", damage: "Fotos de los daños", quote: "Cotización o factura de las reparaciones",
                tcc: "Certificado de cumplimiento tributario", financials: "Estados financieros"
            },
            d: {
                national_id: "Cédula nacional", drivers_licence: "Licencia de conducir", passport: "Pasaporte", trn_card: "Tarjeta TRN",
                business_registration: "Registro del negocio", tax_compliance_certificate: "Certificado de cumplimiento tributario",
                utility_bill: "Factura de servicios", bank_statement: "Estado de cuenta", financial_statement: "Estados financieros",
                invoice_or_quote: "Cotización o factura", damage_photo: "Foto de daños", other: "Otro documento"
            }
        }
    };

    var ID_TYPES = ['national_id', 'drivers_licence', 'passport'];

    var APPLICATION_FIELDS = [
        { section: 'applicant', key: 'fullName', sources: [['national_id', 'fullName'], ['drivers_licence', 'fullName'], ['passport', 'fullName'], ['trn_card', 'fullName']] },
        { section: 'applicant', key: 'dateOfBirth', sources: [['national_id', 'dateOfBirth'], ['drivers_licence', 'dateOfBirth'], ['passport', 'dateOfBirth'], ['trn_card', 'dateOfBirth']] },
        { section: 'applicant', key: 'idNumber', sources: [['national_id', 'idNumber'], ['drivers_licence', 'idNumber'], ['passport', 'idNumber']] },
        { section: 'applicant', key: 'idExpiry', sources: [['national_id', 'expiryDate'], ['drivers_licence', 'expiryDate'], ['passport', 'expiryDate']] },
        { section: 'applicant', key: 'trn', sources: [['trn_card', 'trn'], ['drivers_licence', 'trn'], ['*', 'trn']] },
        { section: 'applicant', key: 'address', sources: [['utility_bill', 'address'], ['drivers_licence', 'address'], ['national_id', 'address'], ['bank_statement', 'address']], wide: true },
        { section: 'applicant', key: 'parish', sources: [['utility_bill', 'parish'], ['drivers_licence', 'parish'], ['*', 'parish']] },
        { section: 'applicant', key: 'phone', sources: [['*', 'phone']] },
        { section: 'applicant', key: 'email', sources: [['*', 'email']] },
        { section: 'business', key: 'businessName', sources: [['business_registration', 'businessName'], ['tax_compliance_certificate', 'businessName'], ['*', 'businessName']] },
        { section: 'business', key: 'tradingName', sources: [['business_registration', 'tradingName'], ['*', 'tradingName']] },
        { section: 'business', key: 'registrationNumber', sources: [['business_registration', 'registrationNumber']] },
        { section: 'business', key: 'registrationDate', sources: [['business_registration', 'registrationDate']] },
        { section: 'business', key: 'businessAddress', sources: [['business_registration', 'businessAddress'], ['*', 'businessAddress']], wide: true },
        { section: 'business', key: 'sector', sources: [['*', 'sector']] },
        { section: 'business', key: 'tccValidUntil', sources: [['tax_compliance_certificate', 'validUntil'], ['tax_compliance_certificate', 'expiryDate']] },
        { section: 'finance', key: 'bankName', sources: [['bank_statement', 'bankName']] },
        { section: 'finance', key: 'accountNumberLast4', sources: [['bank_statement', 'accountNumberLast4']] },
        { section: 'finance', key: 'statementPeriod', derive: 'statementPeriod' },
        { section: 'finance', key: 'closingBalance', sources: [['bank_statement', 'closingBalance']] },
        { section: 'finance', key: 'totalDeposits', sources: [['bank_statement', 'totalDeposits']] },
        { section: 'finance', key: 'revenue', sources: [['financial_statement', 'revenue']] },
        { section: 'finance', key: 'netProfit', sources: [['financial_statement', 'netProfit']] },
        { section: 'request', key: 'amount', derive: 'quoteTotal' },
        { section: 'request', key: 'currency', sources: [['invoice_or_quote', 'currency'], ['bank_statement', 'currency'], ['financial_statement', 'currency']] },
        { section: 'request', key: 'purpose', sources: [], wide: true, multiline: true },
        { section: 'request', key: 'damageDescription', derive: 'damage', wide: true, multiline: true }
    ];

    var SECTIONS = [['applicant', 'sApplicant'], ['business', 'sBusiness'], ['finance', 'sFinance'], ['request', 'sRequest']];

    var state = {
        lang: 'en',
        programmes: [],
        programmeId: null,
        docs: [],
        overrides: {},
        loading: true,
        loadFailed: false,
        aiOff: false,
        inFlight: 0
    };

    var nextId = 1;
    var toastTimer = null;

    function t(key, values) {
        var table = I18N[state.lang] || I18N.en;
        var text = table[key] !== undefined ? table[key] : I18N.en[key];
        if (typeof text !== 'string') { return key; }
        if (values) {
            Object.keys(values).forEach(function (name) { text = text.split('{' + name + '}').join(String(values[name])); });
        }
        return text;
    }

    function tGroup(group, key) {
        var table = I18N[state.lang] || I18N.en;
        return (table[group] && table[group][key]) || I18N.en[group][key] || key;
    }

    function byId(id) { return document.getElementById(id); }

    function make(tag, className, text) {
        var node = document.createElement(tag);
        if (className) { node.className = className; }
        if (text !== undefined && text !== null) { node.textContent = text; }
        return node;
    }

    function clear(node) { while (node.firstChild) { node.removeChild(node.firstChild); } }

    function toast(message) {
        var node = byId('dbji-toast');
        if (!node) { return; }
        node.textContent = message;
        node.className = 'dbji-toast dbji-toast-show';
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { node.className = 'dbji-toast'; }, 2600);
    }

    function unwrap(result) {
        if (result && typeof result.success === 'boolean') { return result; }
        if (result && result.result && typeof result.result.success === 'boolean') { return result.result; }
        if (result && result.data && typeof result.data.success === 'boolean') { return result.data; }
        return { success: false, error_code: 'BAD_RESPONSE', error: 'Unexpected answer from the server.' };
    }

    function callIntake(payload) {
        var host = window.DBJIntakeHost;
        if (host && typeof host.call === 'function') {
            return Promise.resolve(host.call(payload)).then(unwrap);
        }
        return fetch('/api/intake', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        }).then(function (response) { return response.json(); }).then(unwrap);
    }

    function programmeName(programme) {
        var names = programme.config && programme.config.names;
        return (names && (names[state.lang] || names.en)) || programme.title || '';
    }

    function programmeSummary(programme) {
        var summary = programme.config && programme.config.summary;
        return (summary && (summary[state.lang] || summary.en)) || '';
    }

    function currentProgramme() {
        for (var i = 0; i < state.programmes.length; i++) {
            if (state.programmes[i].id === state.programmeId) { return state.programmes[i]; }
        }
        return null;
    }

    function save() {
        try {
            var docs = state.docs.filter(function (doc) { return doc.status === 'read' || doc.status === 'retake'; })
                .map(function (doc) {
                    return { id: doc.id, name: doc.name, mime: doc.mime, status: doc.status, result: doc.result, thumb: doc.thumb };
                });
            sessionStorage.setItem(STORE_KEY, JSON.stringify({
                lang: state.lang, programmeId: state.programmeId, overrides: state.overrides, docs: docs
            }));
        } catch (e) {
            try {
                sessionStorage.setItem(STORE_KEY, JSON.stringify({ lang: state.lang, programmeId: state.programmeId, overrides: state.overrides, docs: [] }));
            } catch (ignored) { return; }
        }
    }

    function restore() {
        var saved = null;
        try { saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || 'null'); } catch (e) { saved = null; }
        if (!saved) {
            var browserLang = String(navigator.language || 'en').slice(0, 2);
            state.lang = I18N[browserLang] ? browserLang : 'en';
            return;
        }
        state.lang = I18N[saved.lang] ? saved.lang : 'en';
        state.programmeId = saved.programmeId || null;
        state.overrides = saved.overrides && typeof saved.overrides === 'object' ? saved.overrides : {};
        state.docs = Array.isArray(saved.docs) ? saved.docs : [];
        state.docs.forEach(function (doc) {
            var numeric = Number(String(doc.id).replace(/\D/g, ''));
            if (numeric >= nextId) { nextId = numeric + 1; }
        });
    }

    function readFileAsDataUrl(file) {
        return new Promise(function (resolve, reject) {
            var reader = new FileReader();
            reader.onload = function () { resolve(reader.result); };
            reader.onerror = function () { reject(new Error('FILE')); };
            reader.readAsDataURL(file);
        });
    }

    function drawScaled(img, edge, quality) {
        var scale = Math.min(1, edge / Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height));
        var canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round((img.naturalWidth || img.width) * scale));
        canvas.height = Math.max(1, Math.round((img.naturalHeight || img.height) * scale));
        var context = canvas.getContext('2d');
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL('image/jpeg', quality);
    }

    function prepareImage(file) {
        return readFileAsDataUrl(file).then(function (source) {
            return new Promise(function (resolve, reject) {
                var img = new Image();
                img.onload = function () {
                    resolve({ dataUrl: drawScaled(img, MAX_EDGE, JPEG_QUALITY), thumb: drawScaled(img, THUMB_EDGE, 0.6), mime: 'image/jpeg' });
                };
                img.onerror = function () { reject(new Error('IMAGE')); };
                img.src = source;
            });
        });
    }

    function preparePdf(file) {
        if (file.size > MAX_PDF_BYTES) { return Promise.reject(new Error('TOO_LARGE')); }
        return readFileAsDataUrl(file).then(function (dataUrl) {
            return { dataUrl: dataUrl, thumb: null, mime: 'application/pdf' };
        });
    }

    function addFiles(input) {
        var files = Array.prototype.slice.call((input && input.files) || []);
        files.forEach(function (file) {
            var isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
            var doc = { id: 'd' + (nextId++), name: file.name || 'photo.jpg', mime: isPdf ? 'application/pdf' : 'image/jpeg', status: 'queued', result: null, error: null, dataUrl: null, thumb: null };
            state.docs.push(doc);
            (isPdf ? preparePdf(file) : prepareImage(file)).then(function (prepared) {
                doc.dataUrl = prepared.dataUrl;
                doc.thumb = prepared.thumb;
                doc.mime = prepared.mime;
                pump();
                render();
            }).catch(function (error) {
                doc.status = 'failed';
                doc.error = error && error.message === 'TOO_LARGE' ? t('tooLarge') : null;
                render();
            });
        });
        if (input) { input.value = ''; }
        render();
    }

    function pump() {
        if (!navigator.onLine) { render(); return; }
        state.docs.forEach(function (doc) {
            if (state.inFlight >= MAX_PARALLEL) { return; }
            if (doc.status !== 'queued' || !doc.dataUrl) { return; }
            readDoc(doc);
        });
    }

    function readDoc(doc) {
        doc.status = 'reading';
        state.inFlight += 1;
        render();
        callIntake({ action: 'read', image: doc.dataUrl, fileName: doc.name, lang: state.lang }).then(function (answer) {
            state.inFlight -= 1;
            if (answer.success) {
                doc.result = answer.data.document;
                var unreadable = doc.result.confidence < LOW_CONFIDENCE || (doc.result.issues || []).length > 0 && doc.result.confidence < 0.7;
                doc.status = unreadable ? 'retake' : 'read';
                doc.error = null;
                state.aiOff = false;
            } else {
                doc.status = 'failed';
                doc.error = answer.error || null;
                if (answer.error_code === 'AI_UNAVAILABLE') { state.aiOff = true; }
            }
            save();
            render();
            pump();
        }).catch(function () {
            state.inFlight -= 1;
            doc.status = navigator.onLine ? 'failed' : 'queued';
            render();
            if (navigator.onLine) { pump(); }
        });
    }

    function retry(id) {
        state.docs.forEach(function (doc) {
            if (doc.id === id && doc.dataUrl) { doc.status = 'queued'; doc.error = null; }
        });
        pump();
        render();
    }

    function removeDoc(id) {
        state.docs = state.docs.filter(function (doc) { return doc.id !== id; });
        save();
        render();
    }

    function readDocs() {
        return state.docs.filter(function (doc) { return (doc.status === 'read' || doc.status === 'retake') && doc.result; });
    }

    function normalise(value) {
        return String(value).toLowerCase().replace(/[^a-z0-9]/g, '');
    }

    function deriveValue(kind, docs) {
        if (kind === 'statementPeriod') {
            for (var i = 0; i < docs.length; i++) {
                var fields = docs[i].result.fields;
                if (docs[i].result.type === 'bank_statement' && (fields.statementStart || fields.statementEnd)) {
                    return { value: (fields.statementStart || '?') + ' to ' + (fields.statementEnd || '?'), docName: docs[i].name, docType: 'bank_statement', others: [] };
                }
            }
            return null;
        }
        if (kind === 'quoteTotal') {
            var total = 0;
            var names = [];
            docs.forEach(function (doc) {
                var amount = Number(doc.result.fields.amount);
                if (doc.result.type === 'invoice_or_quote' && isFinite(amount)) { total += amount; names.push(doc.name); }
            });
            return names.length ? { value: String(Math.round(total * 100) / 100), docName: names.join(', '), docType: 'invoice_or_quote', others: [] } : null;
        }
        if (kind === 'damage') {
            var notes = [];
            var sources = [];
            docs.forEach(function (doc) {
                if (doc.result.type === 'damage_photo' && doc.result.fields.damageDescription) {
                    notes.push(doc.result.fields.damageDescription);
                    sources.push(doc.name);
                }
            });
            return notes.length ? { value: notes.join(' '), docName: sources.join(', '), docType: 'damage_photo', others: [] } : null;
        }
        return null;
    }

    function mergeField(spec, docs) {
        if (spec.derive) { return deriveValue(spec.derive, docs); }
        var found = [];
        spec.sources.forEach(function (source) {
            docs.forEach(function (doc) {
                var matches = source[0] === '*' || doc.result.type === source[0];
                var value = doc.result.fields[source[1]];
                if (matches && value !== undefined && value !== null && value !== '') {
                    var already = found.some(function (entry) { return entry.doc === doc && entry.value === String(value); });
                    if (!already) { found.push({ value: String(value), doc: doc }); }
                }
            });
        });
        if (!found.length) { return null; }
        var first = found[0];
        var others = [];
        found.slice(1).forEach(function (entry) {
            var differs = normalise(entry.value) !== normalise(first.value);
            var known = others.some(function (other) { return normalise(other) === normalise(entry.value); });
            if (differs && !known) { others.push(entry.value); }
        });
        return { value: first.value, docName: first.doc.name, docType: first.doc.result.type, others: others };
    }

    function buildApplication() {
        var docs = readDocs();
        var application = {};
        APPLICATION_FIELDS.forEach(function (spec) {
            var merged = mergeField(spec, docs);
            var override = state.overrides[spec.key];
            var edited = typeof override === 'string';
            application[spec.key] = {
                value: edited ? override : (merged ? merged.value : ''),
                source: merged ? merged.docName : null,
                sourceType: merged ? (merged.docType || null) : null,
                others: merged ? merged.others : [],
                edited: edited
            };
        });
        return application;
    }

    function todayIso() { return new Date().toISOString().slice(0, 10); }

    function daysBetween(fromIso, toIso) {
        var from = Date.parse(fromIso);
        var to = Date.parse(toIso);
        if (!isFinite(from) || !isFinite(to)) { return null; }
        return Math.floor((to - from) / 86400000);
    }

    function evaluate(application) {
        var programme = currentProgramme();
        var docs = readDocs().filter(function (doc) { return doc.status === 'read'; });
        var items = [];
        if (!programme) { return { items: items, missing: 0, chosen: false }; }
        var requirements = (programme.config && programme.config.requirements) || [];
        requirements.forEach(function (requirement) {
            var met = docs.some(function (doc) { return requirement.anyOf.indexOf(doc.result.type) !== -1; }) ||
                (requirement.field && docs.some(function (doc) { return !!doc.result.fields[requirement.field]; }));
            items.push({ kind: met ? 'ok' : 'missing', text: tGroup('r', requirement.key), requirement: true });
        });
        var checks = (programme.config && programme.config.checks) || {};
        var today = todayIso();
        if (checks.idNotExpired && application.idExpiry.value && application.idExpiry.value < today) {
            items.push({ kind: 'missing', text: t('idExpired', { date: application.idExpiry.value }) });
        }
        if (checks.tccNotExpired && application.tccValidUntil.value && application.tccValidUntil.value < today) {
            items.push({ kind: 'missing', text: t('tccExpired', { date: application.tccValidUntil.value }) });
        }
        if (checks.statementMaxAgeDays) {
            docs.forEach(function (doc) {
                var end = doc.result.type === 'bank_statement' && doc.result.fields.statementEnd;
                var age = end ? daysBetween(end, today) : null;
                if (age !== null && age > checks.statementMaxAgeDays) {
                    items.push({ kind: 'missing', text: t('statementOld', { days: checks.statementMaxAgeDays }) });
                }
            });
        }
        state.docs.forEach(function (doc) {
            if (doc.status === 'retake' && doc.result) {
                var issue = (doc.result.issues && doc.result.issues[0]) || t('stRetake');
                items.push({ kind: 'warn', text: t('readIssue', { doc: doc.name, issue: issue }) });
            }
        });
        var missing = items.filter(function (item) { return item.kind !== 'ok'; }).length;
        return { items: items, missing: missing, chosen: true };
    }

    function renderStatic() {
        var root = byId('dbji');
        if (!root) { return; }
        root.setAttribute('lang', state.lang);
        var nodes = root.querySelectorAll('[data-i18n]');
        for (var i = 0; i < nodes.length; i++) { nodes[i].textContent = t(nodes[i].getAttribute('data-i18n')); }
        var select = byId('dbji-lang');
        if (select) { select.value = state.lang; }
    }

    function renderBanner() {
        var banner = byId('dbji-banner');
        if (!banner) { return; }
        var message = !navigator.onLine ? t('offline') : (state.aiOff ? t('aiOff') : (state.loadFailed ? t('loadFailed') : ''));
        banner.textContent = message;
        banner.hidden = !message;
    }

    function renderProgrammes() {
        var select = byId('dbji-programme');
        var summary = byId('dbji-programme-summary');
        if (!select || !summary) { return; }
        clear(select);
        if (state.loading) {
            var loading = make('option', null, t('loading'));
            loading.value = '';
            select.appendChild(loading);
        }
        state.programmes.forEach(function (programme) {
            var option = make('option', null, programmeName(programme));
            option.value = programme.id;
            option.selected = programme.id === state.programmeId;
            select.appendChild(option);
        });
        var chosen = currentProgramme();
        summary.textContent = chosen ? programmeSummary(chosen) : (state.loading ? '' : t('chooseFirst'));
    }

    function statusLabel(doc) {
        if (doc.status === 'queued' && !navigator.onLine) { return t('stOffline'); }
        var map = { queued: 'stQueued', reading: 'stReading', read: 'stRead', retake: 'stRetake', failed: 'stFailed' };
        return t(map[doc.status] || 'stQueued');
    }

    function renderDocs() {
        var list = byId('dbji-docs');
        if (!list) { return; }
        clear(list);
        if (!state.docs.length) {
            list.appendChild(make('li', 'dbji-empty', t('noDocs')));
            return;
        }
        state.docs.forEach(function (doc) {
            var item = make('li', 'dbji-doc' + (doc.status === 'reading' ? ' dbji-doc-reading' : ''));
            if (doc.thumb) {
                var img = make('img', 'dbji-thumb');
                img.src = doc.thumb;
                img.alt = '';
                item.appendChild(img);
            } else {
                item.appendChild(make('div', 'dbji-thumb', doc.mime === 'application/pdf' ? t('pdf') : ''));
            }
            var body = make('div');
            body.appendChild(make('div', 'dbji-doc-name', doc.name));
            if (doc.result) {
                body.appendChild(make('div', 'dbji-doc-type', tGroup('d', doc.result.type) + ' · ' + Math.round(doc.result.confidence * 100) + '%'));
                if (doc.result.summary) { body.appendChild(make('div', 'dbji-doc-summary', doc.result.summary)); }
                if (doc.result.issues && doc.result.issues.length) {
                    var issues = make('ul', 'dbji-doc-issues');
                    doc.result.issues.forEach(function (issue) { issues.appendChild(make('li', null, issue)); });
                    body.appendChild(issues);
                }
            }
            if (doc.error) { body.appendChild(make('div', 'dbji-doc-summary', doc.error)); }
            item.appendChild(body);
            var side = make('div', 'dbji-doc-side');
            side.appendChild(make('span', 'dbji-pill dbji-pill-' + doc.status, statusLabel(doc)));
            var buttons = make('div', 'dbji-doc-buttons');
            if ((doc.status === 'failed' || doc.status === 'retake') && doc.dataUrl) {
                var retryButton = make('button', 'dbji-btn dbji-btn-small', t('retry'));
                retryButton.type = 'button';
                retryButton.onclick = function () { retry(doc.id); };
                buttons.appendChild(retryButton);
            }
            var removeButton = make('button', 'dbji-btn dbji-btn-small dbji-btn-quiet', t('remove'));
            removeButton.type = 'button';
            removeButton.onclick = function () { removeDoc(doc.id); };
            buttons.appendChild(removeButton);
            side.appendChild(buttons);
            item.appendChild(side);
            list.appendChild(item);
        });
    }

    function renderForm(application) {
        var host = byId('dbji-form');
        if (!host) { return; }
        var focusedId = document.activeElement && document.activeElement.id;
        clear(host);
        SECTIONS.forEach(function (section) {
            host.appendChild(make('h3', null, t(section[1])));
            var rows = make('div', 'dbji-rows');
            APPLICATION_FIELDS.forEach(function (spec) {
                if (spec.section !== section[0]) { return; }
                var entry = application[spec.key];
                var conflict = entry.others.length > 0 && !entry.edited;
                var row = make('div', 'dbji-row' + (conflict ? ' dbji-row-conflict' : ''));
                var inputId = 'dbji-f-' + spec.key;
                var label = make('label', null, tGroup('f', spec.key));
                label.htmlFor = inputId;
                row.appendChild(label);
                var input = make(spec.multiline ? 'textarea' : 'input');
                input.id = inputId;
                if (!spec.multiline) { input.type = 'text'; }
                input.value = entry.value;
                input.placeholder = spec.key === 'purpose' ? t('purposeHint') : '—';
                input.onchange = function () { setField(spec.key, input.value); };
                row.appendChild(input);
                var tags = make('div', 'dbji-source');
                if (entry.edited) {
                    tags.appendChild(make('span', 'dbji-tag dbji-tag-edited', t('edited')));
                } else if (entry.sourceType) {
                    tags.appendChild(make('span', 'dbji-tag', t('sourceFrom', { doc: tGroup('d', entry.sourceType) })));
                }
                if (conflict) { tags.appendChild(make('span', 'dbji-tag dbji-tag-conflict', t('differs', { values: entry.others.join(' / ') }))); }
                if (tags.childNodes.length) { row.appendChild(tags); }
                rows.appendChild(row);
            });
            host.appendChild(rows);
        });
        if (focusedId && byId(focusedId)) { byId(focusedId).focus(); }
    }

    function addMetric(host, label, value) {
        var box = make('div', 'dbji-metric');
        box.appendChild(make('dt', null, label));
        box.appendChild(make('dd', null, value));
        host.appendChild(box);
    }

    function nextMove(result) {
        if (!readDocs().length) { return t('nextStart'); }
        for (var i = 0; i < result.items.length; i++) {
            var item = result.items[i];
            if (item.kind === 'ok') { continue; }
            return item.requirement ? t('nextAdd', { item: item.text }) : item.text;
        }
        return t('nextApprove');
    }

    function renderNeeds(application) {
        var list = byId('dbji-needs');
        var answer = byId('dbji-answer');
        var metrics = byId('dbji-metrics');
        var next = byId('dbji-next');
        var approve = byId('dbji-approve');
        if (!list || !answer || !metrics || !next) { return; }
        var result = evaluate(application);
        clear(list);
        result.items.forEach(function (item) {
            var row = make('li', 'dbji-need dbji-need-' + item.kind);
            row.appendChild(make('span', 'dbji-need-mark', item.kind === 'ok' ? '✓' : (item.kind === 'warn' ? '!' : '')));
            row.appendChild(make('span', 'dbji-need-text', item.text));
            list.appendChild(row);
        });
        var filled = APPLICATION_FIELDS.filter(function (spec) { return !!application[spec.key].value; }).length;
        clear(metrics);
        addMetric(metrics, t('metricPapers'), String(readDocs().length));
        addMetric(metrics, t('metricFields'), filled + '/' + APPLICATION_FIELDS.length);
        addMetric(metrics, t('metricNeeded'), result.chosen ? String(result.missing) : '—');
        var ready = result.chosen && result.missing === 0;
        answer.className = 'dbji-answer ' + (ready ? 'dbji-answer-ready' : 'dbji-answer-open');
        answer.textContent = !result.chosen ? t('chooseFirst') : (ready ? t('answerReady') : t('answerOpen', { n: result.missing }));
        clear(next);
        next.appendChild(make('strong', null, t('next')));
        next.appendChild(make('span', null, nextMove(result)));
        next.hidden = !result.chosen;
        if (approve) { approve.textContent = ready ? t('approveExport') : t('exportDraft'); }
    }

    function render() {
        renderStatic();
        renderBanner();
        renderProgrammes();
        renderDocs();
        var application = buildApplication();
        renderForm(application);
        renderNeeds(application);
    }

    function buildExport() {
        var application = buildApplication();
        var programme = currentProgramme();
        var verdict = evaluate(application);
        var sections = {};
        SECTIONS.forEach(function (section) { sections[section[0]] = {}; });
        APPLICATION_FIELDS.forEach(function (spec) {
            var entry = application[spec.key];
            sections[spec.section][spec.key] = entry.value || null;
        });
        return {
            schema: SCHEMA_ID,
            status: verdict.chosen && verdict.missing === 0 ? 'approved' : 'draft',
            createdAt: new Date().toISOString(),
            language: state.lang,
            programme: programme ? { id: programme.id, name: programmeName(programme) } : null,
            applicant: sections.applicant,
            business: sections.business,
            finance: sections.finance,
            request: sections.request,
            documents: readDocs().map(function (doc) {
                return { fileName: doc.name, type: doc.result.type, confidence: doc.result.confidence, fields: doc.result.fields, issues: doc.result.issues, status: doc.status };
            }),
            stillNeeded: verdict.items.filter(function (item) { return item.kind !== 'ok'; }).map(function (item) { return item.text; }),
            conflicts: APPLICATION_FIELDS.filter(function (spec) { return application[spec.key].others.length && !application[spec.key].edited; })
                .map(function (spec) { return { field: spec.key, values: [application[spec.key].value].concat(application[spec.key].others) }; }),
            corrections: Object.keys(state.overrides)
        };
    }

    function download() {
        var payload = JSON.stringify(buildExport(), null, 2);
        var blob = new Blob([payload], { type: 'application/json' });
        var link = document.createElement('a');
        var name = (buildApplication().businessName.value || 'application').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase();
        link.href = URL.createObjectURL(blob);
        link.download = 'dbj-intake-' + (name || 'application') + '.json';
        document.body.appendChild(link);
        link.click();
        setTimeout(function () { URL.revokeObjectURL(link.href); link.parentNode.removeChild(link); }, 500);
        toast(t('downloaded'));
    }

    function copy() {
        var payload = JSON.stringify(buildExport(), null, 2);
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(payload).then(function () { toast(t('copied')); });
            return;
        }
        var area = document.createElement('textarea');
        area.value = payload;
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
        toast(t('copied'));
    }

    function addRow(table, label, value) {
        var row = make('tr');
        row.appendChild(make('td', null, label));
        row.appendChild(make('td', null, value || '—'));
        table.appendChild(row);
    }

    function print() {
        var host = byId('dbji-print');
        if (!host) { return; }
        var data = buildExport();
        clear(host);
        host.appendChild(make('h1', null, t('printTitle')));
        host.appendChild(make('p', null, (data.programme ? data.programme.name + ' · ' : '') + data.createdAt.slice(0, 10)));
        SECTIONS.forEach(function (section) {
            host.appendChild(make('h2', null, t(section[1])));
            var table = make('table');
            APPLICATION_FIELDS.forEach(function (spec) {
                if (spec.section === section[0]) { addRow(table, tGroup('f', spec.key), data[section[0]][spec.key]); }
            });
            host.appendChild(table);
        });
        host.appendChild(make('h2', null, t('printDocs')));
        var docsTable = make('table');
        if (!data.documents.length) { addRow(docsTable, t('noneYet'), ''); }
        data.documents.forEach(function (doc) { addRow(docsTable, tGroup('d', doc.type), doc.fileName); });
        host.appendChild(docsTable);
        host.appendChild(make('h2', null, t('printNeeds')));
        var needs = make('ul');
        if (!data.stillNeeded.length) { needs.appendChild(make('li', null, t('allThere'))); }
        data.stillNeeded.forEach(function (text) { needs.appendChild(make('li', null, text)); });
        host.appendChild(needs);
        window.print();
    }

    function setField(key, value) {
        state.overrides[key] = value;
        save();
        var application = buildApplication();
        renderNeeds(application);
        renderForm(application);
    }

    var currentView = 'apply';

    function showView(view) {
        currentView = view === 'review' ? 'review' : 'apply';
        document.documentElement.setAttribute('data-dbj-view', currentView);
        var root = byId('dbji');
        if (!root) { return; }
        var desk = root.querySelector('.dbji-desk');
        if (desk) {
            desk.setAttribute('data-i18n', currentView === 'review' ? 'deskReview' : 'desk');
            desk.textContent = t(desk.getAttribute('data-i18n'));
        }
        var items = root.querySelectorAll('.dbji-menu-item');
        for (var i = 0; i < items.length; i++) {
            if (items[i].getAttribute('data-view') === currentView) { items[i].setAttribute('aria-current', 'page'); }
            else { items[i].removeAttribute('aria-current'); }
        }
        if (root.getBoundingClientRect().top < 0) { root.scrollIntoView({ block: 'start' }); }
    }

    function setLang(lang) {
        state.lang = I18N[lang] ? lang : 'en';
        save();
        render();
    }

    function pickProgramme(id) {
        state.programmeId = id;
        save();
        render();
    }

    function startOver() {
        if (!window.confirm(t('confirmStartOver'))) { return; }
        state.docs = [];
        state.overrides = {};
        save();
        render();
    }

    function loadProgrammes() {
        state.loading = true;
        state.loadFailed = false;
        render();
        callIntake({ action: 'programmes' }).then(function (answer) {
            state.loading = false;
            if (!answer.success) { state.loadFailed = true; render(); return; }
            state.programmes = answer.data.programmes || [];
            var known = state.programmes.some(function (programme) { return programme.id === state.programmeId; });
            if (!known) { state.programmeId = state.programmes.length ? state.programmes[0].id : null; }
            render();
        }).catch(function () {
            state.loading = false;
            state.loadFailed = true;
            render();
        });
    }

    window.DBJIntake = {
        addFiles: addFiles,
        retry: retry,
        setLang: setLang,
        pickProgramme: pickProgramme,
        download: download,
        copy: copy,
        print: print,
        startOver: startOver,
        showView: showView
    };

    window.ononline = function () { pump(); render(); };
    window.onoffline = function () { render(); };

    function start(attempt) {
        if (!byId('dbji')) {
            if (attempt < 40) { setTimeout(function () { start(attempt + 1); }, 50); }
            return;
        }
        restore();
        render();
        showView(currentView);
        loadProgrammes();
    }

    start(0);
})();
