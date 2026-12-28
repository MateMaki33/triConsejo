import type { Fuente } from '../../dominio/motivo';

const CITADO = '28 dic 2026';

/** Referencia en estilo Vancouver, sin la URL. */
const web = (autor: string, titulo: string, editorial: string, fecha?: string, anio = fecha?.slice(-4)) =>
  `${autor}. ${titulo} [Internet]. ${editorial}; ${anio ?? '[fecha desconocida]'} [${fecha ? `actualizado ${fecha}; ` : ''}citado ${CITADO}].`;

const seup = (t: string, ruta: string, anio: string) => ({
  titulo: `SEUP · ${t} (hoja para padres)`, url: `https://seup.org/wp-content/uploads/${ruta}.pdf`,
  cita: web('Sociedad Española de Urgencias de Pediatría', `${t}: información para padres`, 'SEUP', undefined, anio),
});
const seupProtocolo = (t: string, ruta: string, anio: string, autores: string) => ({
  titulo: `SEUP · ${t} (protocolo)`, url: `https://seup.org/wp-content/uploads/${ruta}.pdf`,
  cita: `${autores}. ${t}. En: Protocolos diagnósticos y terapéuticos en urgencias de pediatría. 4.ª ed. Sociedad Española de Urgencias de Pediatría; ${anio}.`,
});

/** Fuentes consultadas en la fecha de CITADO. Cada motivo cita las suyas por clave. */
export const FUENTES = {
  // Gastroenteritis: sociedades científicas
  seupGea: seup('Gastroenteritis aguda', '2025/05/16_Gastroente', '2025'),
  seupVomitos: seup('Vómitos', '2025/05/27_Vomitos', '2025'),
  wgoDiarrea: {
    titulo: 'WGO 2012 · Diarrea aguda', url: 'https://www.worldgastroenterology.org/UserFiles/file/guidelines/acute-diarrhea-spanish-2012.pdf',
    cita: web('World Gastroenterology Organisation', 'Diarrea aguda en adultos y niños: una perspectiva mundial', 'WGO', undefined, '2012'),
  },
  idsaDiarrea: {
    titulo: 'IDSA 2017 · Diarrea infecciosa', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5850553/',
    cita: 'Shane AL, Mody RK, Crump JA, Tarr PI, Steiner TS, Kotloff K, et al. 2017 Infectious Diseases Society of America clinical practice guidelines for the diagnosis and management of infectious diarrhea. Clin Infect Dis. 2017;65(12):e45-80.',
  },
  // Guías
  esc: { titulo: 'ESC 2018 · Síncope', url: 'https://doi.org/10.1093/eurheartj/ehy037', cita: 'Brignole M, Moya A, de Lange FJ, Deharo JC, Elliott PM, Fanciulli A, et al. 2018 ESC Guidelines for the diagnosis and management of syncope. Eur Heart J. 2018;39(21):1883-948.' },
  // España
  l024: { titulo: 'Ministerio de Sanidad · Línea 024', url: 'https://www.sanidad.gob.es/linea024/home.htm', cita: web('Ministerio de Sanidad', '024: línea de atención a la conducta suicida', 'Madrid: Ministerio de Sanidad') },
  sit: { titulo: 'INTCF · Servicio de Información Toxicológica', url: 'https://www.mjusticia.gob.es/es/institucional/organismos/instituto-nacional/servicios/servicio-informacion/servicio-informacion1', cita: web('Instituto Nacional de Toxicología y Ciencias Forenses', '¿Qué es el Servicio de Información Toxicológica (SIT)?', 'Madrid: Ministerio de Justicia') },
  seupIntox: seup('Intoxicaciones', '2025/05/18_Intoxicacion', '2025'),
  seupBronquiolitis: seup('Bronquiolitis', '2026/01/4_Bronquiolitis', '2026'),
  seupLaringitis: seup('Laringitis', '2025/05/19_Laringitis', '2025'),
  // Pediatría: SEUP
  seupFiebre: seup('Fiebre', '2025/05/15_Fiebre', '2025'),
  seupConvulsion: seup('Convulsión febril', '2025/05/10_Convulsion', '2025'),
  seupColico: seup('Cólico del lactante', '2025/05/7_Colico', '2025'),
  seupUrticaria: seup('Urticaria', '2025/05/25_Urticaria', '2025'),
  seupOtitis: seup('Otitis media aguda', '2025/05/21_Otitis_media', '2025'),
  seupCatarro: seup('Catarro de vías altas', '2025/05/5_Catarro', '2025'),
  seupAbdomen: seup('Dolor abdominal', '2025/05/12_Dolorabdominal', '2025'),
  seupCefalea: seup('Cefalea', '2025/05/6_Cefalea', '2025'),
  seupTce: seup('Traumatismo craneal', '2025/08/24_Traumatismo-craneal_nueva', '2025'),
  seupCalor: seup('Golpe de calor', '2025/05/17_Golpecalor', '2025'),
  seupSuicida: seup('Conducta suicida', '2025/05/9_Suicida', '2025'),
  seupAnsiedad: seup('Ansiedad', '2025/05/3_Ansiedad', '2025'),
  seupElectricidad: seupProtocolo('Lesiones por electricidad', '2024/04/20_Electrocucion_4ed', '2024', 'Escobar Castellanos M, Lorente Romero J, Vázquez López P'),
  seupLactante: seupProtocolo('Lactante febril', '2026/05/11_Lactante_febril_Versio%CC%81nactualizada2.0', '2024', 'Mintegi Raso S, Gómez Cortés B, Velasco Zúñiga R'),
  seupMeningitis: seupProtocolo('Meningitis y encefalitis', '2025/08/32_Meningitis_ag25', '2025', 'Khodayar-Pardo P, Llorens Córcoles AM'),
  seupSepsis: seupProtocolo('Sepsis', '2024/04/12_Sepsis_4ed', '2024', 'Gómez Cortés B'),
  seupBronquiolitisProt: seupProtocolo('Bronquiolitis', '2024/04/5_Bronquiolitis_4ed', '2024', 'Benito Fernández J, Paniagua Calzón N'),
  seupTceProt: seupProtocolo('Traumatismo craneal', '2024/04/18_Trauma_craneal_4ed', '2024', 'González Balenciaga M'),
  // Sociedades científicas españolas
  tceAnticoagulados: { titulo: 'Emergencias (SEMES) 2014 · Traumatismo craneal con anticoagulantes', url: 'https://gruposdetrabajo.sefh.es/redfaster/documentos/Abordaje-en-urgencias-del-traumatismo-craneoencefalico-en-pacientes-anticoagulados.pdf', cita: 'Hidalgo Natera A, Salido Mota M. Abordaje en urgencias del traumatismo craneoencefálico en pacientes anticoagulados: revisión y protocolo de actuación. Emergencias. 2014;26:210-20.' },
  prostata: { titulo: 'SEMERGEN, semFYC, SEMG y AEU · Próstata y retención de orina', url: 'https://doi.org/10.1016/j.semerg.2009.07.002', cita: 'Brenes Bermúdez FJ, Naval Pulido ME, Molero García JM, Pérez Morales D, Castiñeiras Fernández J, Cozar Olmo JM, et al. Criterios de derivación en hiperplasia benigna de próstata para atención primaria. Semergen. 2010;36(1).' },
  fetocDrogas: { titulo: 'Fundación Española de Toxicología Clínica 2010 · Drogas emergentes', url: 'https://www.fetoc.es/asistencia/Guias_urg_intox_drogas.pdf', cita: 'Burillo Putze G, Climent García B, Munné Mas P, Echarte Pazos JL, Puiguriguer Ferrando J, Avilés Amat J, et al. Guía de actuación en drogas emergentes para servicios de urgencias. Adalia Farma; 2010.' },
  sneDescontaminacion: { titulo: 'Sociedad Nuclear Española · Descontaminación de personas', url: 'https://www.sne.es/preguntas-y-respuestas/proteccion-radiologica/medidas-descontaminacion-radiactiva-personas/', cita: web('Sociedad Nuclear Española', '¿Qué medidas se usan para la descontaminación radiactiva de personas?', 'Madrid: SNE') },
  csnEmergencia: { titulo: 'Consejo de Seguridad Nuclear 2009 · Emergencia en centrales nucleares', url: 'https://www.csn.es/documents/10182/914805/Emergencia%20en%20centrales%20nucleares', cita: 'Consejo de Seguridad Nuclear. Emergencia en centrales nucleares. Madrid: CSN; 2009.' },
  explosionRadiactiva: { titulo: 'Prehospital Emergency Care (ed. española) 2010 · Material radiactivo', url: 'https://www.elsevier.es/es-revista-prehospital-emergency-care-edicion-espanola--44-articulo-explosiones-material-radiactivo-una-introduccion-X1888402410522675', cita: 'Runge JW, Buddemeier BR. Explosiones y material radiactivo: una introducción dirigida a los profesionales de primera respuesta. Prehosp Emerg Care (Ed Esp). 2010.' },
  fecUrgencias: { titulo: 'Fundación Española del Corazón (SEC) · Cuándo acudir a urgencias', url: 'https://fundaciondelcorazon.com/blog-impulso-vital/3994-cuando-acudir-a-urgencias.html', cita: web('Fundación Española del Corazón', '¿Cuándo acudir a Urgencias?', 'Madrid: FEC') },
  fecEmergencia: { titulo: 'Fundación Española del Corazón (SEC) · Emergencia cardiaca', url: 'https://fundaciondelcorazon.com/blog-impulso-vital/2906-icomo-reconocer-una-emergencia-cardiaca.html', cita: web('Fundación Española del Corazón', '¿Cómo reconocer una emergencia cardiaca?', 'Madrid: FEC') },
  fecArritmias: { titulo: 'Fundación Española del Corazón (SEC) · Arritmias', url: 'https://fundaciondelcorazon.com/informacion-para-pacientes/enfermedades-cardiovasculares/arritmias.html', cita: web('Fundación Española del Corazón', 'Arritmias', 'Madrid: FEC') },
  nefroHta: { titulo: 'S.E.N. (Nefrología) · Crisis hipertensivas', url: 'https://www.nefrologiaaldia.org/es-articulo-crisis-hipertensivas-584', cita: `Bande J, Herrero-Puente P, Gorostidi M, Santamaría Olomo R. Crisis hipertensivas. En: de Arriba G, Melilli E, Rivera Gorrín M, editores. Nefrología al día [Internet]. Santander: Sociedad Española de Nefrología; 2023 [citado ${CITADO}].` },
  nefroLitiasis: { titulo: 'S.E.N. (Nefrología) · Litiasis renal', url: 'https://www.nefrologiaaldia.org/es-articulo-litiasis-renal-242', cita: `García García PM, Luis Yanes MI, García Nieto V. Litiasis renal. En: de Arriba G, Melilli E, Rivera Gorrín M, editores. Nefrología al día [Internet]. Santander: Sociedad Española de Nefrología; 2023 [citado ${CITADO}].` },
  aeuLitiasis: { titulo: 'AEU · Urolitiasis', url: 'https://aeu.es/UserFiles/07-GUIA_CLINICA_SOBRE_LA_UROLITIASIS.pdf', cita: 'Türk C, Knoll T, Petrik A, Sarica K, Seitz C, Straub M, et al. Guía clínica sobre la urolitiasis. European Association of Urology; 2010. Edición en español de la Asociación Española de Urología.' },
  semiTvp: { titulo: 'SEMI 2024 · Trombosis venosa profunda', url: 'https://doi.org/10.1016/j.rceng.2024.04.004', cita: 'Gil-Díaz A, Martín Guerra J, Parra Caballero P, Puche Palao G, Muñoz-Rivas N, Ruiz-Giménez Arrieta N. Diagnosis and treatment of deep vein thrombosis of the lower and upper limbs. 2024 recommendations of the venous thromboembolism group of the Spanish Society of Internal Medicine. Rev Clin Esp (Barc). 2024;224(5):300-13.' },
  separTep: { titulo: 'SEPAR y otras 2022 · Tromboembolia de pulmón', url: 'https://doi.org/10.1016/j.arbres.2021.01.031', cita: 'Lobo JL, Alonso S, Arenas J, Domènech P, Escribano P, Fernández-Capitán C, et al. Multidisciplinary consensus for the management of pulmonary thromboembolism. Arch Bronconeumol. 2022;58(3):246-54.' },
  separNeumonia: { titulo: 'SEPAR 2020 · Neumonía', url: 'https://www.archbronconeumol.org/es-download-pdf-S0300289620300405', cita: 'Menéndez R, Cilloniz C, España PP, Almirall J, Uranga A, Méndez R, et al. Neumonía adquirida en la comunidad. Normativa de la Sociedad Española de Neumología y Cirugía Torácica (SEPAR). Actualización 2020. Arch Bronconeumol. 2020;56(S1):1-10.' },
  separHemoptisis: { titulo: 'SEPAR 2016 · Hemoptisis', url: 'https://www.archbronconeumol.org/es-download-pdf-S0300289616000090', cita: 'Cordovilla R, Bollo de Miguel E, Nuñez Ares A, Cosano Povedano FJ, Herráez Ortega I, Jiménez Merchán R. Diagnóstico y tratamiento de la hemoptisis. Arch Bronconeumol. 2016;52(7):368-77.' },
  gemaPacientes: { titulo: 'GEMA · Asma, guía para pacientes', url: 'https://www.gemasma.com/wp-content/uploads/2025/06/GEMA_pacientes_s_logo.pdf', cita: 'Comité Ejecutivo de la GEMA. GEMA pacientes. Madrid: Luzán 5; 2024.' },
  gema: { titulo: 'GEMA 5.3 · Asma', url: 'https://www.semg.es/images/2023/documentos/GEMA_53.pdf', cita: 'Comité Ejecutivo de la GEMA. GEMA 5.3: guía española para el manejo del asma. Madrid: Luzán 5; 2023.' },
  gesepoc: { titulo: 'GesEPOC 2021 · Agudización de la EPOC', url: 'https://doi.org/10.1016/j.arbres.2021.05.033', cita: 'Soler-Cataluña JJ, Piñera P, Trigueros JA, Calle M, Casanova C, Cosío BG, et al. Spanish COPD Guidelines (GesEPOC) 2021 Update. Diagnosis and treatment of COPD exacerbation syndrome. Arch Bronconeumol. 2022;58(2):T159-70.' },
  senUrgencias: { titulo: 'SEN (Neurología) 2023 · Urgencias neurológicas', url: 'https://www.sen.es/pdf/2023/Manual_Urgencias_neurologicas_2023_DIGITAL.pdf', cita: 'Arias S, Íñiguez C, Láinez JM, editores. Manual de urgencias neurológicas de la Sociedad Española de Neurología. Madrid: SEN; 2023.' },
  senIctus: { titulo: 'SEN (Neurología) · Síntomas de ictus', url: 'http://ictus.sen.es/?page_id=91', cita: web('Grupo de Estudio de Enfermedades Cerebrovasculares de la Sociedad Española de Neurología', 'Síntomas de alarma del ictus', 'SEN') },
  senEpilepsia: { titulo: 'SEN (Neurología) 2023 · Epilepsia', url: 'https://www.sen.es/pdf/guias/GuiaEpilepsia_2023.pdf', cita: 'López González FJ, Villanueva Haba V, Falip Centelles M, Toledo Argany M, Campos Blanco D, Serratosa Fernández J, editores. Manual de práctica clínica en epilepsia. Madrid: Sociedad Española de Neurología; 2023.' },
  senCefalea: { titulo: 'SEN (Neurología) 2022 · Cefaleas', url: 'https://www.sen.es/pdf/guias/GuiaCefaleaAtencionPrimaria.pdf', cita: 'Belvís Nieto R, Irimia Sieira P, González-García N, García Ull J, editores. Recomendaciones prácticas de cefaleas para Atención Primaria. Madrid: Sociedad Española de Neurología; 2022.' },
  seorlVertigo: { titulo: 'SEORL-CCC · Vértigo posicional', url: 'https://seorl.net/que-es-el-vppb/', cita: web('Sociedad Española de Otorrinolaringología y Cirugía de Cabeza y Cuello', '¿Qué es el VPPB?', 'Madrid: SEORL-CCC', '22 mar 2024') },
  aepapEpistaxis: { titulo: 'AEPap · Epistaxis', url: 'https://algoritmos.aepap.org/adjuntos/75_Epistaxis.pdf', cita: web('Pinilla Urraca M', 'Epistaxis. Algoritmos AEPap', 'Asociación Española de Pediatría de Atención Primaria') },
  faringoamigdalitis: { titulo: 'Consenso español 2015 · Faringoamigdalitis', url: 'https://doi.org/10.1016/j.aprim.2015.02.002', cita: 'Cots JM, Alós JI, Bárcena M, Boleda X, Cañada JL, Gómez N, et al. Recomendaciones para el manejo de la faringoamigdalitis aguda del adulto. Aten Primaria. 2015;47(8):532-43.' },
  seoOjo: { titulo: 'SEO (Oftalmología) · Ojo rojo', url: 'https://libroseodeoftalmologia.oftalmoseo.com/wp-content/uploads/2021/12/18-conjuntiva.pdf', cita: web('Lorenzana Blanco N, Alejandre Alba N', 'Diagnóstico diferencial del ojo rojo', 'Sociedad Española de Oftalmología', undefined, '2021') },
  dentistas: { titulo: 'Consejo General de Dentistas · Traumatismo dental', url: 'https://consejodentistas.es/consejos-para-disfrutar-de-una-buena-salud-bucodental-durante-el-verano/', cita: web('Consejo General de Dentistas de España', 'Consejos para disfrutar de una buena salud bucodental durante el verano', 'Madrid: Consejo General de Dentistas', '17 jul 2023') },
  aegHematemesis: { titulo: 'AEG · Hematemesis y melenas', url: 'https://www.aegastro.es/documents/pdf/04_Hematemesis_y_melenas.pdf', cita: web('Villanueva C, Hervás AJ', 'Hematemesis y melenas', 'Asociación Española de Gastroenterología') },
  aegRectorragia: { titulo: 'AEG · Rectorragia', url: 'https://www.aegastro.es/documents/pdf/09_Rectorragia.pdf', cita: web('Ordás I, Panés J', 'Rectorragia', 'Asociación Española de Gastroenterología') },
  sepdEstrenimiento: { titulo: 'SEPD · Estreñimiento', url: 'https://saludigestivo.es/enciclopedia-de-salud/estrenimiento/', cita: web('Sociedad Española de Patología Digestiva', 'Estreñimiento', 'Saludigestivo') },
  segoEctopico: { titulo: 'SEGO · Embarazo ectópico', url: 'https://www.uv.es/~jjsanton/Obstetricia%20General/06SEGOeectopico.pdf', cita: web('Sociedad Española de Ginecología y Obstetricia', 'Embarazo ectópico', 'Madrid: SEGO', undefined, '2006') },
  segoHta: { titulo: 'SEGO · Trastornos hipertensivos del embarazo', url: 'https://sego.es/documentos/gap/61-Trastornos-Hipertensivos-del-Embarazo1.pdf', cita: web('Sociedad Española de Ginecología y Obstetricia', 'Trastornos hipertensivos del embarazo', 'Madrid: SEGO', undefined, '2006') },
  segoUrgencias: { titulo: 'SEGO · Urgencias obstétricas', url: 'https://sego.es/documentos/ponencias/cursos/141/3.%20Isabel%20Domingo%20Barrado%20-%20Complicaciones%20y%20urgencias%20obst%C3%A9tricas%20m%C3%A1s%20comunes.pdf', cita: web('Domingo Barrado I', 'Urgencias obstétricas. Curso R1 Obstetricia y Ginecología', 'Madrid: SEGO', '10 sep 2022') },
  seimcItu: { titulo: 'SEIMC 2017 · Infección urinaria', url: 'https://doi.org/10.1016/j.eimc.2016.11.005', cita: 'de Cueto M, Aliaga L, Alós JI, Canut A, Los-Arcos I, Martínez JA, et al. Executive summary of the diagnosis and treatment of urinary tract infection: Guidelines of the Spanish Society of Clinical Microbiology and Infectious Diseases (SEIMC). Enferm Infecc Microbiol Clin. 2017;35(5):314-20.' },
  pielBlandas: { titulo: 'SAEI 2009 · Infecciones de piel y partes blandas', url: 'https://doi.org/10.1016/j.medcli.2008.11.021', cita: 'Salgado Ordóñez F, Arroyo Nieto A, Lozano Serrano AB, Hidalgo Conde A, Verdugo Carballeda J; Sociedad Andaluza de Enfermedades Infecciosas. Infecciones de piel y partes blandas. Med Clin (Barc). 2009;133(14):552-64.' },
  codigoSepsis: { titulo: 'SEMES, SEMICYUC, SEIMC y otras · Código Sepsis', url: 'https://seguridaddelpaciente.sanidad.gob.es/informacion/publicaciones/2016/docs/SEPSIS-DOCUMENTO-DE-CONSENSO.pdf', cita: 'Borges Sá M, Candel González FJ, Ferrer Roca R, Vidal Cortés P, Zaragoza Crespo R, coordinadores. Código Sepsis: documento de consenso. Recomendaciones; 2016.' },
  escroto: { titulo: 'Pediatría Integral (SEPEAP) 2019 · Escroto agudo', url: 'https://www.pediatriaintegral.es/wp-content/uploads/2019/xxiii06/02/n6-283-291_AnaHuertas.pdf', cita: 'Luis Huertas AL, Barrena Delfa S. Escroto agudo. Pediatr Integral. 2019;23(6):283-91.' },
  serLumbalgia: { titulo: 'SER (Reumatología) · Lumbalgia: evitar el reposo', url: 'https://www.ser.es/las-personas-que-sufren-lumbalgia-deben-evitar-el-reposo-y-realizar-ejercicio-fisico/', cita: web('Sociedad Española de Reumatología', 'Las personas que sufren lumbalgia deben evitar el reposo y realizar ejercicio físico', 'Madrid: SER') },
  serConsejos: { titulo: 'SER (Reumatología) · Consejos para el lumbago', url: 'https://inforeuma.com/informacion/decalogos/diez-consejos-para-pacientes-con-lumbago/', cita: web('Sociedad Española de Reumatología', 'Diez consejos para pacientes con lumbago', 'Madrid: SER', '20 jun 2019') },
  secotLumbalgia: { titulo: 'SECOT · Lumbalgia mecánica', url: 'https://unitia.secot.es/web/manual_residente/CAPITULO%2070.pdf', cita: web('Sánchez de las Matas Pena S, Mengis Palleck CLR', 'Lumbalgia mecánica', 'Manual SECOT, capítulo 70') },
  semfycEsguince: { titulo: 'semFYC · Esguince de tobillo', url: 'https://www.semfyc.es/storage/wp-content/uploads/2021/12/14_15.pdf', cita: web('Sociedad Española de Medicina de Familia y Comunitaria', 'Esguince de tobillo. Guía práctica de la salud', 'semFYC') },
  semfycQuemaduras: { titulo: 'semFYC · Quemaduras', url: 'https://www.semfyc.es/storage/wp-content/uploads/2021/12/15_Unidad_2020-2.pdf', cita: web('Sociedad Española de Medicina de Familia y Comunitaria', 'Quemaduras. Guía práctica de la salud', 'semFYC', undefined, '2020') },
  seggCaidas: { titulo: 'SEGG · Caídas', url: 'https://www.segg.es/tratadogeriatria/PDF/S35-05%2019_II.pdf', cita: web('Villar San Pío T, Mesa Lampré MP, Esteban Gimeno AB, Sanjoaquín Romero AC, Fernández Arín E', 'Alteraciones de la marcha, inestabilidad y caídas. Tratado de geriatría para residentes', 'SEGG') },
  seggDelirium: { titulo: 'SEGG · Delirium: guía para familiares', url: 'https://www.segg.es/media/descargas/delirium/Triptico-delirium-y-fx-de-cadera-para-familias-y-cuidadores.pdf', cita: web('Sociedad Española de Geriatría y Gerontología', 'Delirium en el paciente mayor con fractura de cadera: guía para pacientes, familiares y cuidadores', 'Madrid: SEGG') },
  seenHipoglucemia: { titulo: 'SEEN 2020 · Hipoglucemia', url: 'https://www.seen.es/ModulGEX/workspace/publico/modulos/web/docs/apartados/2808/030720_010826_2250465771.pdf', cita: 'Reyes García R, Mezquita Raya P, Moreno Pérez Ó, Muñoz Torres M, Merino Torres JF, Márquez Pardo R, et al. Documento de posicionamiento: evaluación y manejo de la hipoglucemia en el paciente con diabetes mellitus. Sociedad Española de Endocrinología y Nutrición; 2020.' },
  galaxia: { titulo: 'GALAXIA 2016 (SEAIC, SEUP, SEICAP y otras) · Anafilaxia', url: 'https://www.seaic.org/download/6484', cita: 'Cardona V, Cabañes N, Chivato T, De la Hoz B, Fernández Rivas M, Gangoiti Goikoetxea I, et al. Guía de actuación en anafilaxia: GALAXIA 2016. Fundación SEAIC; 2016. doi: 10.18176/944681-8-6.' },
  seaicPicaduras: { titulo: 'SEAIC 2021 · Abejas y avispas', url: 'https://seaic.org/download/13282', cita: 'Comité de Alergia a Himenópteros de la SEAIC. Alergia a himenópteros: recomendaciones y algoritmos de práctica clínica. Actualización 2021. Sociedad Española de Alergología e Inmunología Clínica; 2021.' },
  semesAlcohol: { titulo: 'SEMES · Intoxicación por alcohol o drogas', url: 'https://www.semes.org/como-actuar-ante-una-persona-afectada-por-intoxicacion-de-alcohol-o-drogas/', cita: web('Sociedad Española de Medicina de Urgencias y Emergencias', 'Cómo actuar ante una persona afectada por intoxicación de alcohol o drogas', 'Madrid: SEMES', '3 jul 2018') },
  semesHumo: { titulo: 'SEMES · Exposición al humo', url: 'https://www.semes.org/la-exposicion-al-humo-el-principal-factor-de-riesgo-para-la-salud-en-los-incendios/', cita: web('Sociedad Española de Medicina de Urgencias y Emergencias', 'La exposición al humo, el principal factor de riesgo para la salud en los incendios', 'Madrid: SEMES', '28 jul 2026') },
  semesHipotermia: { titulo: 'SEDAR, SEMICYUC y SEMES 2026 · Hipotermia', url: 'https://revistaemergencias.org/wp-content/uploads/2026/05/285-298.pdf', cita: 'Blasco Mariño R, Argudo E, Soteras Martínez I, Avellanas Chavala ML, Pons Claramonte M, Rius J, et al. Documento de consenso sobre el manejo de pacientes con hipotermia accidental de la SEDAR, la SEMICYUC y la SEMES. Emergencias. 2026;38(4):285-98.' },
  fetoc: { titulo: 'Fundación Española de Toxicología Clínica · Intoxicaciones agudas', url: 'https://www.fetoc.es/asistencia/Guia_urg_tto_gral.pdf', cita: web('Burillo Putze G, Dueñas Laita A, Puiguriguer Ferrando J, Avilés Amat J, Bajo Bajo Á, Chánovas Borrás M, et al', 'Guía de actuación en intoxicaciones agudas. Generalidades', 'FETOC') },
  // Emergencias: ERC y AHA
  erc: { titulo: 'ERC 2025 · Primeros auxilios', url: 'https://doi.org/10.1016/j.resuscitation.2025.110752', cita: 'Djärv T, Rogers J, Semeraro F, Brädde L, Cassan P, Cimpoesu D, et al. European Resuscitation Council Guidelines 2025 First Aid. Resuscitation. 2025;215 Suppl 1:110752.' },
  ercPediatria: { titulo: 'ERC 2025 · Soporte vital pediátrico', url: 'https://doi.org/10.1016/j.resuscitation.2025.110767', cita: 'Djakow J, Turner NM, Skellett S, Buysse CMP, Cardona F, de Lucas N, et al. European Resuscitation Council Guidelines 2025 Paediatric Life Support. Resuscitation. 2025;215 Suppl 1:110767.' },
  aha: { titulo: 'AHA y Cruz Roja Americana 2024 · Primeros auxilios', url: 'https://doi.org/10.1161/CIR.0000000000001281', cita: 'Hewett Brumberg EK, Douma MJ, Alibertis K, Charlton NP, Goldman MP, Harper-Kirksey K, et al. 2024 American Heart Association and American Red Cross Guidelines for First Aid. Circulation. 2024;150(24):e519-79.' },
  // Internacionales, donde no se ha encontrado una española
  adaCetoacidosis: { titulo: 'ADA, EASD y otras 2024 · Crisis hiperglucémicas', url: 'https://doi.org/10.2337/dci24-0032', cita: 'Umpierrez GE, Davis GM, ElSayed NA, Fadini GP, Galindo RJ, Hirsch IB, et al. Hyperglycemic crises in adults with diabetes: a consensus report. Diabetes Care. 2024;47(8):1257-75.' },
  caidasMundial: { titulo: 'Guía mundial 2022 · Caídas en mayores', url: 'https://doi.org/10.1093/ageing/afac205', cita: 'Montero-Odasso M, van der Velde N, Martin FC, Petrovic M, Tan MP, Ryg J, et al. World guidelines for falls prevention and management for older adults: a global initiative. Age Ageing. 2022;51(9):afac205.' },
  panico: { titulo: 'Consenso Delphi 2022 · Ataque de pánico', url: 'https://doi.org/10.1186/s40359-022-00843-3', cita: 'Chalmers KJ, Rossetto A, Reavley NJ, Jorm AF, Kitchener BA, Kelly CM, et al. Redevelopment of mental health first aid guidelines for supporting someone experiencing a panic attack: a Delphi study. BMC Psychol. 2022;10(1):136.' },
} satisfies Record<string, Fuente>;

export type FuenteId = keyof typeof FUENTES;
