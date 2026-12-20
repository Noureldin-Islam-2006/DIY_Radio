/* EDIT THIS FILE: all project copy, media, and measurements live here.
   Use numbers (without units) for measurements; keep unknowns as.
   Paths are relative to index.html. No server, imports, or fetch are needed. */
window.RADIO_CONTENT = {
  // Identity, dates, repository, and the opening story. Replace repo with your HTTPS URL.
  project: {
    name: 'هنا القاهرة', transliteration: 'HUNA AL-QAHIRA', team: '14',
    exhibit: {demo:'assets/final/3.mp4'},
    intro: 'A medium-wave AM receiver built by four electronics students in Cairo. Explore the circuits, hear the radio and see how we put it together.',
    portraits: [], // Relative image paths in member order.
    members: ['Noureldin Islam', 'Bassel Mostafa', 'Rawan Abdullah', 'Yomna Sabry'],
    views: [
      ['Enclosure','3D-printed shell','Diagonal vents, a perforated speaker panel and a narrow window. Drag to rotate the case.'],
      ['All boards','The chair test','M4 on the left, M3 in the middle and M2 on the right. Select a board to inspect it.'],
      ['M2 · RF','RF amplifier','Two transistor stages boost the tuned carrier. The detector sends audio to M3 and LEVEL to M4.'],
      ['M3 · Audio','Audio amplifier','The volume control feeds the LM386 on the small green board. Its output drives the speaker.'],
      ['M4 · Meter','Signal meter','The reference stays on. Four more LEDs show the detector level as we tune.']
    ],
    department: 'SBME Department', course: 'ELEG103 · Analog and Digital Electronics',
    term: 'Fall 2026', date: '2026-12-21', dateLabel: 'December 2026',
    repo: 'https://github.com/Noureldin-Islam-2006/DIY_Radio', source: 'LAB2.pdf', capacitorGuide: {src:'assets/m1/variable-cap.pdf',label:'Variable capacitor pinout guide ↗'},
    hero: { src:'assets/final/7.jpeg', alt:'Our grey printed enclosure with diagonal grille and speaker holes.' }
  },
  // Interactive signal story: illustrative shapes, not oscilloscope readings. Add stages here.
  signalStory: {
    eyebrow: 'AN INVISIBLE JOURNEY', title: 'From the air. To your ears.',
    intro: 'Select a stage and see what changes. The meter branches off at the detector.',
    controls: 'Explore the radio signal path', screenLabel: 'SIGNAL STUDY / NOT TO SCALE',
    note: 'Illustrative waveforms · not measured data', next: 'Next stage',
    stages: [
      {name:'Airwaves',status:'The starting point',wave:'air',title:'Many signals. One piece of wire.',text:'Different radio signals reach the receiver together. Our first task is to pick out a narrow band around the station we want.',waveAlt:'Illustration of several oscillations added together.'},
      {name:'Tune',status:'M1 · tank circuit',wave:'tuned',title:'Choose a frequency.',text:'The coil and capacitor exchange energy. Near resonance, the tank responds strongly; turning the capacitor changes the frequency it selects.',waveAlt:'Illustrative carrier oscillations inside a slowly changing amplitude envelope.'},
      {name:'RF gain',status:'M2 · RF amplifier',wave:'gain',title:'Give the carrier a little help.',text:'Two common-emitter stages increase the carrier amplitude before detection.',waveAlt:'The illustrative amplitude-modulated carrier with increased amplitude.'},
      {name:'Detect',status:'M2 · diode + RC',wave:'detected',title:'Keep the shape. Lose the carrier.',text:'The diode charges the capacitor near the peaks. The resistor lets it discharge between them, following the envelope that carries the audio.',waveAlt:'A slowly varying positive envelope without the fast carrier oscillations.'},
      {name:'Audio + sound',status:'M3 · LM386',wave:'audio',title:'Make the message audible.',text:'The LM386 drives the speaker with the recovered audio. This simplified view shows the audio variation around its average level.',waveAlt:'An illustrative low-frequency audio waveform centred around zero.'}
    ]
  },
  // Interface labels can also be edited here without changing rendering logic.
  ui: {
    sectionNav: 'In this chapter', journal: 'THE RADIO BUILD LOG', team: 'TEAM', read: 'Follow the build',
    source: 'Read the lab brief ↗', overview: 'FROM AIRWAVES TO SOUND',
    overviewTitle: 'One radio. Built in stages.',
    overviewText: 'The tuned circuit selects a station. M2 amplifies and detects it. Audio goes to M3 while the detector level feeds the M4 signal meter.',
    progress: 'Milestone progress', done: 'done', soon: 'Soon', milestones: 'Build milestones',
    objective: 'The objective', journey: 'The journey', theory: 'A little theory, a lot of meaning',
    problems: 'What got in the way', results: 'The bench notes',
    learned: 'What we learned', next: 'Next on the bench', gallery: 'From the workbench',
    galleryHint: 'Select a photograph to take a closer look. Videos play only when you ask.',
    problem: 'Problem', why: 'Why it happened', solution: 'How we solved it',
    code: 'The sketch we tried', predictions: 'Table 4 · Predictions',
    tank: 'Table 5 · Tank measurements', detector: 'Table 6 · Detector response at f₀',
    quantity: 'Quantity', value: 'Value', sourceAmplitude: 'Source amplitude (V)',
    tp1: 'TP1 peak (mV)', tp3: 'TP3 DC (mV)',
    comparison: 'Predicted vs measured', prediction: 'Prediction', measured: 'Measured', error: 'Error (%)',
    errorFormula: 'Signed error = 100 × (prediction − measured) / measured. Values must use the same unit; a zero measured value has no defined percentage error.',
    chart: 'The detector’s response', chartEmpty: 'No measured data yet.',
    chartNote: 'Only entered measurements are plotted. At small TP1 peaks, look for a nearly flat TP3 region: the diode’s dead zone. No assumed threshold or invented curve is added.',
    chartAxisX: 'TP1 peak (mV)', chartAxisY: 'TP3 DC (mV)',
    mediaMissing: 'Awaiting a bench capture', loadEmbed: 'Load external video',
    embedNote: 'Loading connects to the video provider.',
    footer: 'Team 14 · Four milestones complete', repository: 'GitHub repository ↗',
    theme: 'Change colour theme', themes: ['System', 'Light', 'Dark'],
    print: 'Print this milestone', plannedNote: 'The next chapter is still on the drawing board.'
  },
  // Workbench copy and part catalogue. Illustrations are AI reconstructions, not bench evidence.
  workbench: {
    title: 'Take the radio apart.', eyebrow: 'THE INTERACTIVE WORKBENCH',
    intro: 'Meet the pieces before following the build. Turn the assembly, lift its components apart, and discover how a small change in capacitance changes the frequency we hear.',
    modelNote: 'Photo-informed 3D reconstruction · nominal dimensions · illustrative placement. Use the schematic for electrical connections, not the model’s breadboard holes.',
    imageNote: 'Reference photographs and original instrument diagrams. The 3D reconstruction follows visible shapes; unmeasured dimensions and wire routing remain approximate.',
    parts: [
      {id:'coil',name:'The hand-wound coil',short:'Coil',value:'75 turns · Ø 60 mm',image:'assets/m1/setup.jpg',role:'Stores energy in a magnetic field. Together with the tuning capacitor, it chooses the resonant frequency.',detail:'Our pale PVC former, copper winding, and black tape are reconstructed from the bench photographs. The model uses the team-confirmed 60 mm diameter, the confirmed 75 main-coil turns, and the team-confirmed 29 mm axial winding length. Both windings share this PVC former: the 75-turn band is 29 mm wide, and the five-turn band is below it. The axial gap is illustrated as about 24 mm; its exact value and the pipe height are not measured. Four leads connect the two electrically separate windings.',connection:'Two receiver leads go to TP1 and ground; the other two leads belong to the generator winding.'},
      {id:'tuning-capacitor',name:'The tuning capacitor',short:'Tuner',value:'20–280 pF',image:'assets/components/tuning-capacitor-reference.png',role:'Changes the electric energy stored in the tank. More capacitance moves resonance down the dial.',detail:'The square housing and shaft follow the visible component. We used the supplied variable-capacitor pinout guide to identify its terminals.',connection:'AM section across the coil: TP1 to ground.'},
      {id:'diode',name:'The envelope’s gatekeeper',short:'Diode',value:'1N60P',image:'assets/components/diode-reference.png',role:'Conducts near positive peaks to charge the detector capacitor. Small signals produce very little output.',detail:'Orange glass-style axial package with a dark cathode band, following the supplied 1N60P reference. The band faces TP3.',connection:'Anode at TP1; banded cathode toward TP3.'},
      {id:'resistor',name:'A controlled way to discharge',short:'Resistor',value:'15 kΩ',image:'assets/components/resistor-reference.png',role:'Lets the detector capacitor discharge between peaks instead of holding its voltage indefinitely.',detail:'Brown–green–orange is the nominal 15 kΩ colour code. The illustration is not a resistance measurement.',connection:'TP3 to ground, in parallel with 3.3 nF.'},
      {id:'detector-capacitor',name:'Hold the peaks, follow the sound',short:'3.3 nF',value:'RC = 49.5 µs',image:'assets/components/detector-capacitor-reference.png',role:'Smooths the carrier peaks while the resistor sets how quickly its stored charge falls.',detail:'Yellow dipped radial package marked 332: 3300 pF, or 3.3 nF, following the supplied reference.',connection:'TP3 to ground, in parallel with 15 kΩ.'},
      {id:'breadboard',name:'Our temporary workbench',short:'Board',value:'One solderless board',image:'assets/components/breadboard.png',role:'Holds the connections while we experiment, measure, and make changes.',detail:'The model shows the detector board; the spare board from the earlier ESP32 setup is omitted. Hole positions and hidden contacts are illustrative, not a pin-by-pin wiring plan.',connection:'Check continuity on the actual board before wiring.'},
      {id:'generator',name:'The function generator',short:'Generator',value:'GW Instek GFG-8020H',image:'assets/components/generator.svg',role:'Supplies the test signal to the five-turn winding. Magnetic coupling excites the receiver tank.',detail:'Based on the supplied GFG-8020H reference: grey case, carry handle, counter, range buttons and tuning controls. Panel geometry is approximate; the display is illustrative. Product reference: https://www.rapidonline.com/gw-instek-function-generator-gfg-8020h-85-2064',connection:'Output centre and return connect to the two leads of the five-turn winding, not directly to the 75-turn tank.'},
      {id:'oscilloscope',name:'Watch the tank respond',short:'Scope',value:'SDS1102 reference',image:'assets/components/oscilloscope.svg',role:'Shows the waveform at TP1 while we sweep the source and find resonance.',detail:'Front-panel layout follows the supplied SDS1102 listing, with a wide screen, controls and two channel connectors. The trace is illustrative, not a recorded measurement. Reference: https://www.ebay.com/itm/365605442585',connection:'Probe tip at TP1, ground clip at circuit ground. The lab calls for a compensated ×10 probe and matching channel setting.'},
      {id:'probe',name:'The probe is part of the circuit',short:'Probe',value:'Compensated ×10 probe',image:'assets/components/probe-reference.png',role:'Connects TP1 to the oscilloscope while reducing capacitive loading compared with ×1.',detail:'Black probe body, yellow selector and collar, metal tip, ground lead and coaxial cable follow the supplied reference. The generator instead uses its output cable and a two-lead breakout.',connection:'Oscilloscope channel → probe tip at TP1; short ground clip → circuit ground.'},
      {id:'test-loop',name:'A station, a few centimetres away',short:'Test loop',value:'5 turns · magnetic coupling',image:'assets/m1/setup.jpg',role:'Transfers the test source’s magnetic field into the main coil without a direct electrical connection.',detail:'Five turns around the same 60 mm PVC former, separated from the 75-turn winding by a few centimetres. The exact separation remains approximate in the model.',connection:'Confirmed: five-turn loop connected to the generator; magnetically coupled to the electrically separate 75-turn winding on the same PVC pipe.'}
    ],
    tuningTitle: 'Find the signal.',
    tuningIntro: 'A small experiment: aim the tank at an illustrative 819 kHz carrier. Move the capacitor and watch the alignment change. Try adding probe capacitance, then retune.',
    tuningNote: 'Teaching model, not a measurement or live station. L = 249.43 µH uses the submitted Table 4 value; Q = 4.48 uses Table 5. Response = 1 / √(1 + Q²(f/f₀ − f₀/f)²). Extra probe capacitance is an illustrative 100 pF. Real parasitics, coupling, loading and tolerances are omitted.',
    targetKhz:819, assumedQ:4.48,
    challenge:'Can you bring the resonance within 5 kHz of the target?',
    matched:'On target. Now add the probe and try again.',
    unmatched:'Keep tuning: more capacitance lowers the resonant frequency.'
  },
  // The radio's signal flow, in order. M1 appears twice because it includes both halves.
  chain: [
    { title: 'Airwaves', detail: 'The starting point' },
    { title: 'Tuned circuit', detail: 'M1 · Select', current: true },
    { title: 'RF gain', detail: 'M2 · Amplify', current:true },
    { title: 'Detector', detail: 'M2 · Recover', current: true },
    { title: 'Audio gain', detail: 'M3 · Amplify', current:true },
    { title: 'Sound', detail: 'M3 · Speaker' }
  ],
  // Add a milestone object to this array to add a tab, panel, and progress entry.
  // IDs must be unique, start with a letter, and contain only letters, numbers, or hyphens.
  // Status is 'Done', 'In progress', or 'Planned'. Do not mark a milestone Done until confirmed.
  milestones: [
    {
      id: 'm1', label: 'M1', title: 'Finding our frequency.', name: 'Tuner & detector',
      summary: 'From 75 turns of copper to our first experiments with a signal.',
      status: 'Done', statusNote: 'M1 signed off · confirmed by the team.',
      objective: 'Build the front end of an AM receiver. The coil and tuning capacitor form a tank circuit that selects one station’s frequency. A peak-rectifier detector then follows the wave’s envelope: a DC level for a steady sine, or the sound carried by an AM signal.',
      // Facts here are construction specifications, not measured results.
      specs: [
        { value: '75', unit: 'turns', label: 'Close-wound copper' },
        { value: '20–280', unit: 'pF', label: 'Tuning capacitor range' },
        { value: '≈ 50', unit: 'µs', label: 'Nominal detector RC' }
      ],
      // Tell the build in your own words. media refers to an ID in this milestone's media array.
      journey: [
        { title: 'First, make the coil.', text: 'We followed the LAB2 winding method, but our coil diameter was 60 mm rather than the brief’s 50 mm. Our receiver coil has 75 turns of 0.3 mm enamelled copper wire. At a 30 mm radius, 2πr × 75 estimates about 14.14 m of wire around the pipe, excluding the connection leads. The axial winding length—the width of the copper-covered band along the pipe—is 29 mm, confirmed by our team. We scraped roughly 1 cm of enamel off each end so the connections reached bare copper.', note: 'We kept neighbouring turns as close together as we could. After every few turns, we secured the winding with tape, then repeated the process along the pipe.', media: 'setup' },
        { title: 'Give it a frequency to choose.', text: 'We fixed the 20–280 pF tuning capacitor to the pipe and connected its AM section across the coil. Turning the shaft changes the capacitance, which changes the frequency the tank prefers.', media: 'top' },
        { title: 'Follow the peaks.', text: 'Next came the detector: a 1N60P diode from TP1 to TP3, with its band facing TP3. A 15 kΩ resistor and a 3.3 nF capacitor sit in parallel between TP3 and ground. Their RC is 49.5 µs, rounded to the lab’s 50 µs. The diode charges the capacitor near each peak; the resistor gives that charge a controlled way to fall.', media: 'schematic' },
        { title: 'A detour through an ESP32.', text: 'The function generator available to us initially had a limited frequency range. With help from Team 20, we tried an ESP32 circuit as a signal source for the test loop. It became our workaround while we looked for a generator that could reach the range we needed.', note: 'This exact sketch produces a sampled sine, not an AM carrier. 100 samples × 10 µs suggests about 1 kHz before sinf(), dacWrite(), and loop overhead; the actual frequency is lower. FREQ is declared but unused. This was a proof-of-concept detour, not a verified medium-wave source.', media: 'esp32', code: '#include <Arduino.h>\n#include <math.h>\n\n#define DAC_PIN 25\n#define FREQ 1000\n#define SAMPLES 100\n\nvoid setup() {\n  Serial.begin(115200);\n}\n\nvoid loop() {\n  for (int i = 0; i < SAMPLES; i++) {\n    float phase = 2.0f * PI * i / SAMPLES;\n    int value = 128 + 100 * sinf(phase);\n\n    dacWrite(DAC_PIN, value);\n\n    delayMicroseconds(10);\n  }\n}', credit: 'Sketch credit: Team 20, who helped us try this approach. Hardware note: this uses a DAC-capable ESP32 with DAC output on GPIO25; it is not portable to every ESP32 variant.' },
        { title: 'Back to the signal generator.', text: 'We eventually found a function generator with a wider frequency range and moved on from the ESP32 approach. Our test arrangement uses a five-turn winding on the same PVC pipe as the 75-turn receiver winding, separated along the pipe by a few centimetres. Its two leads connect to the generator output and return; the receiver winding has its own two leads to the tank circuit. We read TP1 on the oscilloscope and TP3’s DC level on the multimeter.', note: 'The lab procedure calls for a compensated ×10 probe and the scope channel set to ×10.', media: 'generator1' },
        { title: 'The response gets a measurement record.', text: 'Our solved sheet records a resonance of 1065 kHz at half travel and tuning limits of 965.5 kHz and 1.119 MHz. At the fixed half-travel setting, the 0.7-of-peak frequencies are 956.3 and 1194 kHz: a 237.7 kHz bandwidth and Q of about 4.48. Six amplitude settings now trace how TP3 rises with TP1.', note: 'These numbers come from Tables 5 and 6.', media: 'wave' }
      ],
      // Formula text is rendered with native MathML; descriptions should explain the intuition.
      theory: [
        { title: 'The frequency the tank prefers', kind: 'resonance', text: 'f₀ = 1 / (2π√(LC)). Use L in henries and C in farads to obtain hertz. More inductance or capacitance lowers the resonant frequency.' },
        { title: 'Estimate before winding', kind: 'wheeler', text: 'Wheeler’s single-layer estimate gives L in µH when diameter d and winding length l are in mm, with n turns. It is a prediction to compare with the real coil.' },
        { title: 'How selective is it?', kind: 'quality', text: 'At half capacitor travel, find f₀, then f_low and f_high where TP1 falls to about 0.7 of its peak. Use the same frequency unit throughout. A higher Q means a narrower response.' },
        { title: 'Keep the envelope', kind: 'rc', text: 'The diode conducts near positive peaks and charges the capacitor. Between peaks, the resistor discharges it. RC should be long compared with a carrier cycle but short enough to follow the sound’s envelope. Very small peaks produce little output: the diode’s “dead zone” is a gradual practical effect, not a perfectly fixed threshold.' }
      ],
      // Record what actually happened. Unconfirmed starter cards deliberately retain TBD markers.
      problems: [
        { problem: 'The first generator could not reach the range we needed.', why: 'Its available frequency range was limited.', solution: 'We tried the ESP32 approach with Team 20’s help, then switched to a function generator with a wider frequency range.' },
        { problem: 'Winding the coil without gaps or crossings.', why: 'Keeping neighbouring turns close together took care as we wound the wire.', solution: 'We wound a few turns at a time and secured them with tape before continuing. The tape is visible in our coil photograph.' },
        { problem: 'The probe can shift the resonance.', why: 'A ×1 probe adds about 100 pF across the tank, changing its effective capacitance.', solution: 'We compensated the probe and used ×10 on both the probe and the scope channel.' },
        { problem: 'Finding the capacitor’s AM terminals.', why: 'The capacitor has several terminals and sections, so we needed a pinout guide.', solution: 'We used the variable-capacitor pinout PDF to identify the terminals and guide our connections. The guide is included in the gallery below.' },
      ],
      // Table 4 and Table 5: enter numeric values only (units are separate).
      results: {
        note: 'Tables 4–6 are transcribed from our solved Part B sheet, pages 5–6. Predictions remain as submitted; measurements are recorded separately. The comparison errors below use those submitted predictions.',
        source: { src: 'LAB2solvedpartB.pdf', label: 'Read our solved Part B sheet ↗' },
        reviewNotes: [
          'L = 249.43 µH, as recorded in our submitted Table 4.',
          'The recorded bandwidth is 1194 − 956.3 = 237.7 kHz, giving Q = 1065 / 237.7 ≈ 4.4804, consistent with the reported 4.48. Tuning limits and the bandwidth points are different measurements: bandwidth is swept at a fixed capacitor position.',
          'The six recorded points rise from TP1 = 44.53 mV / TP3 = 11.72 mV to TP1 = 1348 mV / TP3 = 851.9 mV. They do not establish a flat dead zone or a precise diode threshold. More points below 44.53 mV at TP1 would help characterize the low-output region.'
        ],
        predictions: [
          { key: 'inductance', label: 'Coil inductance L', value: 249.43, unit: 'µH' },
          { key: 'cap819', label: 'C for 819 kHz', value: 151.4, unit: 'pF' },
          { key: 'bandLow', label: 'f at 280 pF', value: 602.24, unit: 'kHz' },
          { key: 'bandHigh', label: 'f at 20 pF', value: 2.253, unit: 'MHz' },
          { key: 'rc', label: 'RC (nominal calculation)', value: 49.5, unit: 'µs' }
        ],
        tank: [
          { key: 'bandLow', label: 'Band low end', value: 965.5, unit: 'kHz' },
          { key: 'bandHigh', label: 'Band high end', value: 1.119, unit: 'MHz' },
          { key: 'f0', label: 'f₀ at half travel', value: 1065, unit: 'kHz' },
          { key: 'fLow', label: 'f_low at 0.7 of peak', value: 956.3, unit: 'kHz' },
          { key: 'fHigh', label: 'f_high at 0.7 of peak', value: 1194, unit: 'kHz' },
          { key: 'q', label: 'Quality factor Q', value: 4.48, unit: '' }
        ],
        // Six Table 6 rows. Numeric tp1/tp3 pairs automatically draw the SVG chart.
        detector: [
          { source: 1.035, tp1: 1348, tp3: 851.9 },
          { source: 0.5, tp1: 656.3, tp3: 430.1 },
          { source: 0.304, tp1: 382.8, tp3: 257.8 },
          { source: 0.2031, tp1: 250, tp3: 158.2 },
          { source: 0.09961, tp1: 109.4, tp3: 60.55 },
          { source: 0.05, tp1: 44.53, tp3: 11.72 }
        ],
        // Match prediction/tank keys so comparisons update from the tables above.
        comparisons: [
          { label: 'Low end (kHz)', predictionKey: 'bandLow', measuredKey: 'bandLow' },
          { label: 'High end (MHz)', predictionKey: 'bandHigh', measuredKey: 'bandHigh' }
        ],
        stats: [
          { label: 'Resonance at half travel', key: 'f0', unit: 'kHz' },
          { label: 'Quality factor', key: 'q', unit: '' }
        ]
      },
      // Lessons and the handoff to the next milestone. Keep unverified observations explicit.
      learned: [
        'A source that produces a visible waveform is not automatically a source that reaches the tank’s resonant band. Our ESP32 detour made that distinction concrete.',
        'The measuring instrument is part of the circuit: probe capacitance changes what the tank sees.',
        'A steady sine gives the detector a DC level; an AM wave gives it an envelope to follow.',
        'Our recorded Q is about 4.48: the bandwidth is 237.7 kHz around a 1065 kHz resonance. The detector output rises across all six readings, but these points alone do not locate the diode’s dead zone.'
      ],
      next: { id: 'm2', text: 'M1 is signed off. For M2, keep the tank, remove its detector and add the six-turn link to the new RF amplifier.', label: 'M2 · RF amplifier →' },
      // Media types: image, video, youtube, drive. Embed src must be a provider embed/preview URL.
      // Missing images stay attractive: use missing:true until the file exists, then remove it.
      // Videos default to muted, never autoplay, and download only on playback (preload:none).
      media: [
        { id: 'setup', type: 'image', src: 'assets/m1/setup.jpg', alt: 'Copper coil, tuning capacitor, two breadboards, and probes in the complete bench setup.', caption: 'The whole setup, with our wound coil at the centre.' },
        { id: 'top', type: 'image', src: 'assets/m1/top-view.jpg', alt: 'Top view of the coil between a capacitor breadboard and the ESP32 breadboard.', caption: 'An overhead view of the connections during the ESP32 experiments.' },
        { id: 'esp32', type: 'image', src: 'assets/m1/esp32-circuit.jpg', alt: 'ESP32 development board, jumper wires, and components on a breadboard beside the main coil.', caption: 'The ESP32 detour. Thanks to Team 20 for helping us try it.' },
        { id: 'wave', type: 'image', src: 'assets/m1/lower-limit.png', alt: 'Oscilloscope showing a yellow waveform, 942.1 kHz frequency and 1.836 V peak-to-peak.', caption: 'Capture near the lower tuning limit: the screen reads 942.1 kHz and 1.836 V peak-to-peak. Table 5 retains the separately recorded lower limit of 965.5 kHz.' },
        { id: 'esp32video', type: 'video', src: 'assets/m1/esp32-wave.mp4', poster: 'assets/m1/esp32-wave.jpg', muted: true, caption: 'ESP32 waveform experiment · starts muted.', description: '' },
        { id: 'generator1', type: 'video', src: 'assets/m1/generator-01.mp4', muted: true, caption: 'After switching to the wider-range function generator · part 1.', description: '' },
        { id: 'generator2', type: 'video', src: 'assets/m1/generator-02.mp4', muted: true, caption: 'After switching to the wider-range function generator · part 2.', description: '' },
        { id: 'schematic', type: 'image', src: 'assets/m1/schematic.svg', alt: 'Five-turn generator loop inductively couples to a parallel 75-turn coil and 20–280 pF capacitor at TP1. A 1N60P diode points toward TP3, with a 15 kilohm resistor and 3.3 nanofarad capacitor in parallel to ground.', caption: 'M1 test circuit · redrawn from LAB2, Figure 3. The diode band faces TP3.' },
      ]
    },
    // M2. Keep the PCB attempt distinct from the working dot board.
    {
      id:'m2', label:'M2', name:'RF amplifier', title:'Two stages of RF gain', status:'Done', view:2,
      summary:'Our first pair of dot boards failed. So did the two PCBs we printed next.',
      objective:'Amplify a weak station before detection. The tuned circuit feeds two 2N3904 stages through a link winding. A 1N4148 takes the envelope from the second collector.',
      specs:[{value:'9 × 15',unit:'cm',label:'Brown dot board'},{value:4.5,unit:'V',label:'Nominal supply · three cells'},{value:2,unit:'',label:'Common-emitter stages'}],
      journey:[
        {title:'Start with a pair of boards',text:'We soldered the RF circuit on a long dot board and the audio circuit on a smaller one. The pair didn’t work. We decided to draw the connections in KiCad and have both boards printed.',media:'layout'},
        {title:'Follow the carrier',text:'The 1 kΩ gain control feeds Q1 through 10 nF. Each transistor uses a 2 kΩ collector load and 100 kΩ collector-to-base bias. A second 10 nF capacitor couples Q1 to Q2. TP2 is where we look for the amplified carrier.',media:'render',note:'The green board here is a KiCad render from our second attempt.'},
        {title:'Go back to the soldering iron',text:'When the printed pair also failed, we bought a new soldering iron, fresh components and two more dot boards. We rebuilt both circuits. The long brown board on the right is the RF board that finally worked.',media:'bench'}
      ],
      theory:[{title:'Two outputs from one detector',text:'The diode charges 3.3 nF across 15 kΩ. LEVEL keeps the DC component for the meter. A 1 µF capacitor couples the audio variation to OUT.'},{title:'Keep input and output apart',text:'A little signal leaking from TP2 into the input can feed back through both gain stages. Keep these leads short and separated. Check TP2 with no input before adding the tank.'}],
      problems:[{problem:'Neither of the first two builds worked.',why:'We changed several things together, so we couldn’t isolate a single fault.',solution:'We rebuilt the RF and audio sections with fresh parts on new dot boards.'}],
      results:{note:'The rebuilt board supplied both the speaker circuit and the signal meter. LAB3 readings are still missing.',readings:['Current, rail, VC1, TP2 and TP3 at rest','Gain at 531 kHz, 1 MHz and 1.6 MHz','1 MHz detector sweep · IN, TP2 and TP3 rise','Test-loop distance at a 20 mV rise'].map(k=>[k,'[[TBD]]'])},
      learned:['Changing the board layout alone didn’t fix the receiver. On a repeat build we would record the DC voltages before connecting the next stage.'],
      media:[photo('layout','rf-layout','Our first RF PCB layout in KiCad.'),photo('render','rf','The printed-board design with its two transistor stages.'),photo('top','rf-top','Top view of the M2 design.'),photo('bench','bench','The working build on a chair. The RF board sits beside the three-cell holder.'),clip('9','Connecting the boards and battery pack during a night test.')],
      next:{id:'m3',label:'M3 · Audio →',text:'The detector gives us a voltage. The speaker needs current.'}
    },
    // M3. Use the recorded test and enter actual station names when confirmed.
    {
      id:'m3',label:'M3',name:'Audio',title:'Driving the speaker',status:'Done',view:3,
      summary:'The smallest board in the receiver connects the detector to the speaker.',
      objective:'Take the audio from M2 OUT, adjust its volume and supply enough current to move an 8 Ω speaker.',
      specs:[{value:'9 × 7',unit:'cm',label:'Green dot board'},{value:'LM386',unit:'',label:'Audio power amplifier'},{value:6,unit:'V',label:'Nominal supply · four cells'}],
      journey:[
        {title:'Trace the audio path',text:'Our printed design takes OUT to a 10 kΩ volume control. A 10 kΩ resistor and 2.2 nF capacitor filter the input before the LM386. The 10 µF capacitor between pins 1 and 8 sets the high-gain configuration.',media:'layout'},
        {title:'Build the output stage',text:'The layout shows the output choke and a 220 µF coupling capacitor before the speaker. We kept the small green dot board from the successful rebuild. Look for the metal volume shaft and the tall black capacitors.',media:'boards'},
        {title:'Put the speaker beside the boards',text:'With the boards spread across a wooden chair, we could turn the tuner and listen at the little black speaker. The camera moves right up to the cone in this clip.',media:'2'}
      ],
      theory:[{title:'Two battery packs',text:'Share ground and connect M2 OUT to the audio input on the OUT header position. Keep the three-cell and four-cell positive rails separate. The audio board also supplies the meter.'}],
      problems:[{problem:'The printed audio board was part of the second unsuccessful build.',why:'We never isolated a fault specific to the amplifier.',solution:'The new 9 × 7 cm board worked with the rebuilt RF stage. We kept that pair together.'}],
      results:{note:'We heard the receiver through its own speaker.',readings:['Soldered RF bias versus breadboard','Audio gain at 1 kHz · V/V and dB','Stations, tuning and volume settings'].map(k=>[k,'[[TBD]]'])},
      learned:['The audio and RF boards need a shared signal reference even though their battery packs have different voltages.'],
      media:[photo('layout','audio-layout','The M3 PCB layout with the LM386 in the middle.'),photo('render','audio','The planned amplifier socket, choke and output capacitor.'),photo('top','audio-top','Top view of the audio PCB design.'),photo('boards','5','The final green audio board between the two larger boards.'),clip('2','From all three working boards to the loudspeaker.')],
      next:{id:'m4',label:'M4 · Meter →',text:'We could hear the station. We still had a spare signal at LEVEL.'}
    },
    // M4. Thresholds are measured quantities, separate from the lab design.
    {
      id:'m4',label:'M4',name:'Signal meter',title:'Tuning by light',status:'Done',view:4,
      summary:'Four LEDs follow the signal as we turn the tuning capacitor.',
      objective:'Display the rise in detector voltage without loading the detector or putting the volume control in the measurement path.',
      specs:[{value:'9 × 15',unit:'cm',label:'Brown dot board'},{value:4,unit:'',label:'Indicator LEDs'},{value:1,unit:'',label:'Red reference LED'}],
      journey:[
        {title:'Add the third board',text:'We stayed with dot board for M4. The LM358 buffers the detector level and subtracts an adjustable reference. The LM339 compares the result with four thresholds. This board worked.',media:'lights'},
        {title:'Tune on the chair',text:'The meter takes LEVEL and ground from M2 and power from M3. IN and OUT stay open on the meter. Watch the lights drop and climb as we adjust the capacitor beside the rod.',media:'3'},
        {title:'Print the enclosure',text:'We laid out the printed panels before assembly. The broad diagonal vents, the circular speaker holes and the rectangular opening are easiest to see here.',media:'parts'},
        {title:'Close the case',text:'The screws hold the grille against the grey shell. The last clip shows the other vented end, with the speaker held outside during testing.',media:'case'}
      ],
      theory:[{title:'A stable zero',text:'The design uses the red LED drop as a reference. The second amplifier gives vM = 11 × LEVEL − 10 × VZ. Adjusting VZ sets the zero.'},{title:'Four thresholds',text:'A resistor ladder sets four increasing voltages. Each comparator sinks current through its LED when vM exceeds that tap. The separate red reference remains lit.'}],
      problems:[{problem:'Volume alone is a poor guide to tuning.',why:'Changing the speaker volume changes what we hear even at the same detector level.',solution:'The meter reads LEVEL ahead of the volume control. We can see the response while tuning.'}],
      results:{note:'The connected radio played with the meter responding to tuning.',readings:['Reference LED drop and zero range','T1 through T4','LEVEL rise for each LED','Station, LEVEL, LED count and best coil direction'].map(k=>[k,'[[TBD]]'])},
      learned:['The fifth light is the reference. Only the other four indicate signal strength.','The meter and speaker can run together because they use different outputs of the detector.'],
      media:[photo('lights','5','The indicator stack and separate red light by the adjustment shaft.'),clip('3','Turning the capacitor while the indicator lights change.'),clip('8','A low-light test with the wide PVC coil.'),photo('parts','4','Printed parts before assembly.'),...['6','7','8','9'].map((id,i)=>photo('shell'+id,id,['The front grille and fasteners.','Speaker perforations and grille.','The side panel and narrow opening.','Top panel and two stickers.'][i])),clip('case','Speaker test at the vented end of the printed case.')],
      next:{text:'All four milestones are complete. Return to the enclosure to compare the working boards with the assembled radio.'}
    }
  ]
};
function photo(id,file,caption){return {id,type:'image',src:'assets/final/'+file+'.jpeg',alt:caption,caption};}
function clip(id,caption){return {id,type:'video',src:'assets/final/'+id+'.mp4',poster:'assets/final/'+id+'.jpg',muted:false,caption};}
