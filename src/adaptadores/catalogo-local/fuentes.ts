import type { Fuente } from '../../dominio/motivo';

const CITADO = '28 dic 2026';

/** Referencia en estilo Vancouver, sin la URL. */
const web = (autor: string, titulo: string, editorial: string, fecha?: string, anio = fecha?.slice(-4)) =>
  `${autor}. ${titulo} [Internet]. ${editorial}; ${anio ?? '[fecha desconocida]'} [${fecha ? `actualizado ${fecha}; ` : ''}citado ${CITADO}].`;

const nhs = (t: string, ruta: string, original: string, fecha: string) => ({
  titulo: `NHS · ${t}`, url: `https://www.nhs.uk/${ruta}/`, cita: web('National Health Service', original, 'Londres: NHS', fecha),
});
const nice = (c: string, t: string, original: string, anio: string, fecha?: string) => ({
  titulo: `NICE ${c.toUpperCase()} · ${t}`, url: `https://www.nice.org.uk/guidance/${c}`,
  cita: web('National Institute for Health and Care Excellence', `${original}. Guía ${c.toUpperCase()}`, 'Londres: NICE', fecha, anio),
});
const seup = (t: string, ruta: string, anio: string) => ({
  titulo: `SEUP · ${t} (hoja para padres)`, url: `https://seup.org/wp-content/uploads/${ruta}.pdf`,
  cita: web('Sociedad Española de Urgencias de Pediatría', `${t}: información para padres`, 'SEUP', undefined, anio),
});
const cdc = (t: string, ruta: string, original: string, fecha: string) => ({
  titulo: `CDC · ${t}`, url: `https://www.cdc.gov/${ruta}.html`,
  cita: web('Centers for Disease Control and Prevention', original, 'Atlanta: CDC', fecha),
});

/** Fuentes consultadas en la fecha de CITADO. Cada motivo cita las suyas por clave. */
export const FUENTES = {
  // Guías
  esc: { titulo: 'ESC 2018 · Síncope', url: 'https://doi.org/10.1093/eurheartj/ehy037', cita: 'Brignole M, Moya A, de Lange FJ, Deharo JC, Elliott PM, Fanciulli A, et al. 2018 ESC Guidelines for the diagnosis and management of syncope. Eur Heart J. 2018;39(21):1883-948.' },
  cg109: nice('cg109', 'Pérdida transitoria de conciencia', 'Transient loss of consciousness (\'blackouts\') in over 16s', '2010', '21 nov 2023'),
  cg150: nice('cg150', 'Cefalea en mayores de 12 años', 'Headaches in over 12s: diagnosis and management', '2012', '3 jun 2025'),
  ng127: nice('ng127', 'Síntomas neurológicos: derivación', 'Suspected neurological conditions: recognition and referral', '2019', '2 oct 2023'),
  ng232: nice('ng232', 'Traumatismo craneal', 'Head injury: assessment and early management', '2023'),
  ng136: nice('ng136', 'Hipertensión en adultos', 'Hypertension in adults: diagnosis and management', '2019', '26 feb 2026'),
  ng126: nice('ng126', 'Embarazo ectópico y aborto', 'Ectopic pregnancy and miscarriage: diagnosis and initial management', '2019', '17 jun 2026'),
  ng143: nice('ng143', 'Fiebre en menores de 5 años', 'Fever in under 5s: assessment and initial management', '2019', '26 nov 2021'),
  cg84: nice('cg84', 'Gastroenteritis en menores de 5 años', 'Diarrhoea and vomiting caused by gastroenteritis in under 5s: diagnosis and management', '2009'),
  ng9: nice('ng9', 'Bronquiolitis en niños', 'Bronchiolitis in children: diagnosis and management', '2015', '9 ago 2021'),
  // España
  l024: { titulo: 'Ministerio de Sanidad · Línea 024', url: 'https://www.sanidad.gob.es/linea024/home.htm', cita: web('Ministerio de Sanidad', '024: línea de atención a la conducta suicida', 'Madrid: Ministerio de Sanidad') },
  sit: { titulo: 'INTCF · Servicio de Información Toxicológica', url: 'https://www.mjusticia.gob.es/es/institucional/organismos/instituto-nacional/servicios/servicio-informacion/servicio-informacion1', cita: web('Instituto Nacional de Toxicología y Ciencias Forenses', '¿Qué es el Servicio de Información Toxicológica (SIT)?', 'Madrid: Ministerio de Justicia') },
  seupIntox: seup('Intoxicaciones', '2025/05/18_Intoxicacion', '2025'),
  seupBronquiolitis: seup('Bronquiolitis', '2026/01/4_Bronquiolitis', '2026'),
  seupLaringitis: seup('Laringitis', '2025/05/19_Laringitis', '2025'),
  // Drogas, electricidad y radiación
  sobredosis: cdc('Qué hacer ante una sobredosis', 'stop-overdose/es/response/que-hacer-si-cree-que-alguien-tiene-una-sobredosis', 'Qué hacer si cree que alguien tiene una sobredosis', '23 jul 2024'),
  cocaina: { titulo: 'Talk to Frank · Cocaína', url: 'https://www.talktofrank.com/drug/cocaine', cita: web('Talk to Frank', 'Cocaine', 'Londres: Talk to Frank') },
  extasis: { titulo: 'Talk to Frank · Éxtasis', url: 'https://www.talktofrank.com/drug/ecstasy', cita: web('Talk to Frank', 'Ecstasy', 'Londres: Talk to Frank') },
  electrica: { titulo: 'MedlinePlus · Lesión eléctrica', url: 'https://medlineplus.gov/spanish/ency/article/000053.htm', cita: web('MedlinePlus', 'Lesión eléctrica', 'Bethesda (MD): National Library of Medicine (US)', '14 oct 2025') },
  electricaAyuda: { titulo: 'UMass Memorial · Descarga eléctrica', url: 'https://www.ummhealth.org/health-library/first-aid-electrical-shocks', cita: web('UMass Memorial Health', 'First aid: electrical shocks', 'Worcester (MA): UMass Memorial Health') },
  radiacionLavado: cdc('Descontaminación tras una emergencia radiológica', 'radiation-emergencies/prevention/self-decontaminate', 'How to self-decontaminate after a radiation emergency', '15 abr 2024'),
  radiacionSindrome: cdc('Síndrome de irradiación aguda', 'radiation-emergencies/signs-symptoms/acute-radiation-syndrome', 'Acute radiation syndrome', '10 abr 2024'),
  radiacionUk: { titulo: 'UKHSA · Quitar material radiactivo de piel y ropa', url: 'https://www.gov.uk/government/publications/radiation-emergencies-information-for-the-public/how-to-remove-radioactive-material-from-your-skin-and-clothes-self-decontamination-guidance', cita: web('UK Health Security Agency', 'How to remove radioactive material from your skin and clothes: self-decontamination guidance', 'Londres: UKHSA', '10 sep 2024') },
  // Urología
  retencion: { titulo: 'NIDDK · Retención urinaria', url: 'https://www.niddk.nih.gov/health-information/informacion-de-la-salud/enfermedades-urologicas/retencion-urinaria/sintomas-causas', cita: web('National Institute of Diabetes and Digestive and Kidney Diseases', 'Síntomas y causas de la retención urinaria', 'Bethesda (MD): NIDDK', 'dic 2019') },
  // NHS
  vomitos: nhs('Diarrea y vómitos', 'symptoms/diarrhoea-and-vomiting', 'Diarrhoea and vomiting', '21 dic 2023'),
  deshidratacion: nhs('Deshidratación', 'conditions/dehydration', 'Dehydration', '1 may 2026'),
  desmayo: nhs('Desmayo', 'symptoms/fainting', 'Fainting', '17 ago 2026'),
  torax: nhs('Dolor torácico', 'symptoms/chest-pain', 'Chest pain', '8 ago 2023'),
  palpitaciones: nhs('Palpitaciones', 'symptoms/heart-palpitations', 'Heart palpitations', '17 mar 2026'),
  hta: nhs('Hipertensión', 'conditions/high-blood-pressure', 'High blood pressure', '19 jul 2024'),
  tvp: nhs('Trombosis venosa profunda', 'conditions/deep-vein-thrombosis-dvt', 'DVT (deep vein thrombosis)', '30 abr 2026'),
  cefalea: nhs('Cefalea', 'symptoms/headaches', 'Headaches', '17 abr 2024'),
  hsa: nhs('Hemorragia subaracnoidea', 'conditions/subarachnoid-haemorrhage', 'Subarachnoid haemorrhage', '4 sep 2025'),
  meningitis: nhs('Meningitis', 'conditions/meningitis', 'Meningitis', '12 jun 2026'),
  preeclampsia: nhs('Preeclampsia', 'conditions/pre-eclampsia', 'Pre-eclampsia', '23 mar 2026'),
  mareo: nhs('Mareo', 'symptoms/dizziness', 'Dizziness', '21 abr 2023'),
  vertigo: nhs('Vértigo', 'conditions/vertigo', 'Vertigo', '2 may 2023'),
  convulsion: nhs('Qué hacer ante una convulsión', 'symptoms/what-to-do-if-someone-has-a-seizure-fit', 'What to do if someone has a seizure (fit)', '19 dic 2023'),
  confusion: nhs('Confusión aguda', 'symptoms/confusion', 'Sudden confusion (delirium)', '28 may 2024'),
  ictus: nhs('Síntomas de ictus', 'conditions/stroke/symptoms', 'Symptoms of a stroke', '12 sep 2024'),
  tce: nhs('Traumatismo craneal', 'conditions/head-injury-and-concussion', 'Head injury and concussion', '29 may 2025'),
  disnea: nhs('Dificultad respiratoria', 'symptoms/shortness-of-breath', 'Shortness of breath', '30 ene 2024'),
  asma: nhs('Asma', 'conditions/asthma', 'Asthma', '7 abr 2025'),
  tos: nhs('Tos', 'symptoms/cough', 'Cough', '8 dic 2023'),
  hemoptisis: nhs('Tos con sangre', 'symptoms/coughing-up-blood', 'Coughing up blood (blood in phlegm)', '13 jun 2024'),
  abdomen: nhs('Dolor abdominal', 'symptoms/stomach-ache', 'Stomach ache', '20 oct 2026'),
  rectorragia: nhs('Sangrado rectal', 'symptoms/bleeding-from-the-bottom-rectal-bleeding', 'Bleeding from the bottom (rectal bleeding)', '13 nov 2026'),
  hematemesis: nhs('Vómito con sangre', 'symptoms/vomiting-blood', 'Vomiting blood', '18 ago 2025'),
  estrenimiento: nhs('Estreñimiento', 'conditions/constipation', 'Constipation', '26 oct 2023'),
  itu: nhs('Infección urinaria', 'conditions/urinary-tract-infections-utis', 'Urinary tract infections (UTIs)', '11 jul 2025'),
  calculos: nhs('Cálculos renales', 'conditions/kidney-stones', 'Kidney stones', '17 sep 2026'),
  testiculo: nhs('Dolor testicular', 'symptoms/testicle-pain', 'Testicle pain', '26 jun 2025'),
  sangradoEmb: nhs('Sangrado en el embarazo', 'pregnancy/common-symptoms/vaginal-bleeding', 'Vaginal bleeding in pregnancy', '17 feb 2026'),
  hiperemesis: nhs('Vómitos graves del embarazo', 'pregnancy/complications/severe-vomiting', 'Severe vomiting in pregnancy', '11 ene 2023'),
  espalda: nhs('Dolor de espalda', 'conditions/back-pain', 'Back pain', '5 mar 2026'),
  esguince: nhs('Esguinces y distensiones', 'conditions/sprains-and-strains', 'Sprains and strains', '23 abr 2024'),
  fractura: nhs('Fractura de pierna', 'conditions/broken-leg', 'Broken leg', '11 jun 2025'),
  cadera: nhs('Fractura de cadera', 'conditions/broken-hip', 'Broken hip', '29 jul 2026'),
  caidas: nhs('Caídas', 'conditions/falls', 'Falls', '6 mar 2025'),
  garganta: nhs('Dolor de garganta', 'symptoms/sore-throat', 'Sore throat', '8 abr 2024'),
  oido: nhs('Dolor de oído', 'symptoms/earache', 'Earache', '27 oct 2025'),
  epistaxis: nhs('Epistaxis', 'conditions/nosebleed', 'Nosebleed', '5 dic 2023'),
  ojo: nhs('Ojo rojo', 'symptoms/red-eye', 'Red eye', '27 oct 2025'),
  dental: nhs('Dolor dental', 'symptoms/toothache', 'Toothache', '1 jul 2024'),
  anafilaxia: nhs('Anafilaxia', 'conditions/anaphylaxis', 'Anaphylaxis', '21 jun 2023'),
  urticaria: nhs('Urticaria', 'conditions/hives', 'Hives', '26 abr 2024'),
  heridas: nhs('Cortes y heridas', 'conditions/cuts-and-grazes', 'Cuts and grazes', '2 abr 2026'),
  quemaduras: nhs('Quemaduras', 'conditions/burns-and-scalds', 'Burns and scalds', '31 mar 2026'),
  picaduras: nhs('Picaduras', 'conditions/insect-bites-and-stings', 'Insect bites and stings', '1 oct 2026'),
  mordeduras: nhs('Mordeduras', 'conditions/animal-and-human-bites', 'Animal and human bites', '27 oct 2025'),
  celulitis: nhs('Celulitis', 'conditions/cellulitis', 'Cellulitis', '18 abr 2024'),
  sepsis: nhs('Sepsis', 'conditions/sepsis', 'Sepsis', '14 may 2026'),
  fiebreAd: nhs('Fiebre en adultos', 'symptoms/fever-in-adults', 'High temperature (fever) in adults', '19 oct 2026'),
  fiebreNi: nhs('Fiebre en niños', 'symptoms/fever-in-children', 'High temperature (fever) in children', '3 ene 2024'),
  hipoglucemia: nhs('Hipoglucemia', 'conditions/low-blood-sugar-hypoglycaemia', 'Low blood sugar (hypoglycaemia)', '3 ago 2023'),
  cetoacidosis: nhs('Cetoacidosis diabética', 'conditions/diabetic-ketoacidosis', 'Diabetic ketoacidosis', '4 dic 2026'),
  intoxicacion: nhs('Intoxicaciones', 'conditions/poisoning', 'Poisoning', '12 jun 2025'),
  calor: nhs('Agotamiento y golpe de calor', 'conditions/heat-exhaustion-heatstroke', 'Heat exhaustion and heatstroke', '28 may 2026'),
  panico: nhs('Trastorno de pánico', 'mental-health/conditions/panic-disorder', 'Panic disorder', '22 ago 2023'),
  suicidio: nhs('Ayuda ante ideas suicidas', 'mental-health/feelings-symptoms-behaviours/behaviours/help-for-suicidal-thoughts', 'Help for suicidal thoughts', '26 abr 2024'),
  bronquiolitis: nhs('Bronquiolitis', 'conditions/bronchiolitis', 'Bronchiolitis', '19 feb 2026'),
  crup: nhs('Laringitis (crup)', 'conditions/croup', 'Croup', '2 ago 2023'),
  convulsionFebril: nhs('Convulsión febril', 'conditions/febrile-seizures', 'Febrile seizures', '26 nov 2026'),
  colico: nhs('Cólico del lactante', 'conditions/colic', 'Colic', '26 abr 2022'),
  llanto: nhs('Calmar a un bebé que llora', 'baby/caring-for-a-newborn/soothing-a-crying-baby', 'Soothing a crying baby', '22 abr 2026'),
  manchasNi: nhs('Manchas en bebés y niños', 'symptoms/rashes-babies-and-children', 'Rashes in babies and children', '3 oct 2024'),
  atragantamiento: nhs('Atragantamiento en niños', 'baby/first-aid-and-safety/first-aid/how-to-stop-a-child-from-choking', 'How to stop a child from choking', '28 oct 2024'),
  alcohol: nhs('Intoxicación por alcohol', 'conditions/alcohol-poisoning', 'Alcohol poisoning', '4 jun 2026'),
  monoxido: nhs('Monóxido de carbono', 'conditions/carbon-monoxide-poisoning', 'Carbon monoxide poisoning', '16 dic 2025'),
  quimicas: nhs('Quemaduras químicas', 'conditions/acid-and-chemical-burns', 'Acid and chemical burns', '5 jun 2024'),
  hipotermia: nhs('Hipotermia', 'conditions/hypothermia', 'Hypothermia', '9 jun 2023'),
  congelacion: nhs('Congelación', 'conditions/frostbite', 'Frostbite', '9 jun 2025'),
} satisfies Record<string, Fuente>;

export type FuenteId = keyof typeof FUENTES;
