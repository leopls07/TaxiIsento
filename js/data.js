// ─── Paleta de marcas ───────────────────────────────────────────────────────
const BRAND_COLORS = {
  Toyota:    { bg: '#3B0A0A', text: '#FCA5A5', border: '#DC2626' },
  Hyundai:   { bg: '#0F1F3D', text: '#93C5FD', border: '#2563EB' },
  Nissan:    { bg: '#1C2029', text: '#CBD5E1', border: '#64748B' },
  BYD:       { bg: '#052E16', text: '#86EFAC', border: '#16A34A' },
  Chevrolet: { bg: '#2D1A00', text: '#FCD34D', border: '#D97706' },
  Honda:     { bg: '#1C0A2E', text: '#C4B5FD', border: '#7C3AED' },
};

const TYPE_COLORS = {
  Flex:     { bg: '#0F1E3A', text: '#93C5FD', border: '#2563EB' },
  Híbrido:  { bg: '#052E16', text: '#86EFAC', border: '#16A34A' },
  Elétrico: { bg: '#083344', text: '#67E8F9', border: '#0891B2' },
};

// ─── Dados dos carros ───────────────────────────────────────────────────────
const CARS = [
  // ── TOYOTA — Corolla Sedan ──────────────────────────────────────────────
  {
    id: 1, marca: 'Toyota', modelo: 'Corolla Sedan', versao: 'XEI',
    motor: '2.0 Flex', cambio: 'Automático', tipo: 'Flex', ano: '26/26',
    precoPublico: 177320,
    alvaraBonus: 32041.92, alvaraFinal: 145278.08,
    ipiIcmsFinal: 145278.08,
  },
  {
    id: 2, marca: 'Toyota', modelo: 'Corolla Sedan', versao: 'GR-S',
    motor: '2.0 Flex', cambio: 'Automático', tipo: 'Flex', ano: '26/26',
    precoPublico: 204110,
    alvaraBonus: 39863.28, alvaraFinal: 164246.72,
    ipiIcmsFinal: 164246.72,
  },
  {
    id: 3, marca: 'Toyota', modelo: 'Corolla Sedan', versao: 'Altis Premium',
    motor: '2.0 Flex', cambio: 'Automático', tipo: 'Flex', ano: '26/26',
    precoPublico: 206120,
    alvaraBonus: 37204.78, alvaraFinal: 168915.22,
    ipiIcmsFinal: 168915.22,
  },
  {
    id: 4, marca: 'Toyota', modelo: 'Corolla Sedan', versao: 'GLi HEV',
    motor: '1.8 Híbrido', cambio: 'CVT', tipo: 'Híbrido', ano: '26/26',
    precoPublico: 194220,
    alvaraBonus: 63718.47, alvaraFinal: 129142.53,
    ipiIcmsFinal: 129142.53,
  },
  {
    id: 5, marca: 'Toyota', modelo: 'Corolla Sedan', versao: 'Altis Premium HEV',
    motor: '1.8 Híbrido', cambio: 'CVT', tipo: 'Híbrido', ano: '26/26',
    precoPublico: 209320,
    alvaraBonus: 37778.43, alvaraFinal: 171541.57,
    ipiIcmsFinal: 171541.57,
  },

  // ── TOYOTA — Corolla Cross ──────────────────────────────────────────────
  {
    id: 6, marca: 'Toyota', modelo: 'Corolla Cross', versao: 'XRE 2.0',
    motor: '2.0 Flex', cambio: 'CVT', tipo: 'Flex', ano: '26/26',
    precoPublico: 193520,
    alvaraBonus: 34946.02, alvaraFinal: 158573.98,
    ipiIcmsFinal: 158573.98,
  },
  {
    id: 7, marca: 'Toyota', modelo: 'Corolla Cross', versao: 'XRX 2.0',
    motor: '2.0 Flex', cambio: 'CVT', tipo: 'Flex', ano: '26/26',
    precoPublico: 210320,
    alvaraBonus: 41060.22, alvaraFinal: 169259.78,
    ipiIcmsFinal: 169259.78,
  },
  {
    id: 8, marca: 'Toyota', modelo: 'Corolla Cross', versao: 'GR-S 2.0',
    motor: '2.0 Flex', cambio: 'CVT', tipo: 'Flex', ano: '26/26',
    precoPublico: 214590,
    alvaraBonus: 38468.75, alvaraFinal: 176121.25,
    ipiIcmsFinal: 176121.25,
  },
  {
    id: 10, marca: 'Toyota', modelo: 'Corolla Cross', versao: 'XRX HEV',
    motor: '2.0 Híbrido', cambio: 'CVT', tipo: 'Híbrido', ano: '26/26',
    precoPublico: 222220,
    alvaraBonus: 49197.42, alvaraFinal: 173022.58,
    ipiIcmsFinal: 173022.58,
  },

  // ── HYUNDAI — HB20S ────────────────────────────────────────────────────
  {
    id: 11, marca: 'Hyundai', modelo: 'HB20S', versao: 'Comfort 1.0 Flex',
    motor: '1.0 Flex', cambio: 'Manual', tipo: 'Flex', ano: '25/26',
    precoPublico: 105190,
    alvaraBonus: 8415.20,  alvaraFinal: 96774.80,
    ipiIcmsBase: 91469.57, ipiIcmsBonus: 7317.57, ipiIcmsFinal: 84152.00,
  },
  {
    id: 12, marca: 'Hyundai', modelo: 'HB20S', versao: 'Limited 1.0 Flex',
    motor: '1.0 Flex', cambio: 'Manual', tipo: 'Flex', ano: '25/26',
    precoPublico: 107390,
    alvaraBonus: 8591.20,  alvaraFinal: 98798.80,
    ipiIcmsBase: 93382.61, ipiIcmsBonus: 7470.61, ipiIcmsFinal: 85912.00,
  },
  {
    id: 13, marca: 'Hyundai', modelo: 'HB20S', versao: 'Limited TGDI 1.0 Flex',
    motor: '1.0 Turbo Flex', cambio: 'Automático', tipo: 'Flex', ano: '25/26',
    precoPublico: 128590,
    alvaraBonus: 10287.20, alvaraFinal: 118302.80,
    ipiIcmsBase: 104758.93, ipiIcmsBonus: 8380.71, ipiIcmsFinal: 96378.22,
  },
  {
    id: 14, marca: 'Hyundai', modelo: 'HB20S', versao: 'Platinum Safety TGDI 1.0',
    motor: '1.0 Turbo Flex', cambio: 'Automático', tipo: 'Flex', ano: '25/26',
    precoPublico: 138410,
    alvaraBonus: 11072.80, alvaraFinal: 127337.20,
    ipiIcmsBase: 112759.02, ipiIcmsBonus: 9020.72, ipiIcmsFinal: 103738.30,
  },

  // ── HYUNDAI — Creta ────────────────────────────────────────────────────
  {
    id: 15, marca: 'Hyundai', modelo: 'Creta', versao: 'Comfort Safety 1.0 TGDI',
    motor: '1.0 Turbo Flex', cambio: 'Automático', tipo: 'Flex', ano: '25/26',
    precoPublico: 155890,
    alvaraBonus: 20265.70, alvaraFinal: 135624.30,
    ipiIcmsBase: 125769.18, ipiIcmsBonus: 16349.99, ipiIcmsFinal: 109419.19,
  },
  {
    id: 16, marca: 'Hyundai', modelo: 'Creta', versao: 'Limited 1.0 TGDI',
    motor: '1.0 Turbo Flex', cambio: 'Automático', tipo: 'Flex', ano: '25/26',
    precoPublico: 171590,
    alvaraBonus: 19732.85, alvaraFinal: 151857.15,
    ipiIcmsBase: 138997.59, ipiIcmsBonus: 15984.72, ipiIcmsFinal: 123012.87,
  },
  {
    id: 17, marca: 'Hyundai', modelo: 'Creta', versao: 'Platinum 1.0 TGDI',
    motor: '1.0 Turbo Flex', cambio: 'Automático', tipo: 'Flex', ano: '25/26',
    precoPublico: 187490,
    alvaraBonus: 17624.06, alvaraFinal: 169865.94,
    ipiIcmsBase: 151877.49, ipiIcmsBonus: 17465.91, ipiIcmsFinal: 134411.58,
  },

  // ── NISSAN — Kait ──────────────────────────────────────────────────────
  {
    id: 18, marca: 'Nissan', modelo: 'Kait', versao: 'Sense Plus Flex CVT',
    motor: 'Flex', cambio: 'CVT', tipo: 'Flex', ano: 'MY26',
    precoPublico: 141590,
    alvaraBonus: 18406.70, alvaraFinal: 123183.30,
    ipiIcmsBase: 118894.10, ipiIcmsBonus: 15456.23, ipiIcmsFinal: 103437.87,
  },
  {
    id: 19, marca: 'Nissan', modelo: 'Kait', versao: 'Advance Plus Flex CVT',
    motor: 'Flex', cambio: 'CVT', tipo: 'Flex', ano: 'MY26',
    precoPublico: 151890,
    alvaraBonus: 19745.70, alvaraFinal: 132144.30,
    ipiIcmsBase: 127419.28, ipiIcmsBonus: 16564.51, ipiIcmsFinal: 110854.77,
  },
  {
    id: 20, marca: 'Nissan', modelo: 'Kait', versao: 'Exclusive Flex CVT',
    motor: 'Flex', cambio: 'CVT', tipo: 'Flex', ano: 'MY26',
    precoPublico: 154990,
    alvaraBonus: 10849.30, alvaraFinal: 144140.70,
    ipiIcmsBase: 129985.14, ipiIcmsBonus: 9098.96, ipiIcmsFinal: 120886.18,
  },

  // ── NISSAN — Kicks ─────────────────────────────────────────────────────
  {
    id: 21, marca: 'Nissan', modelo: 'Kicks', versao: 'Sense 1.0T Flex DCT',
    motor: '1.0 Turbo Flex', cambio: 'DCT', tipo: 'Flex', ano: 'MY26',
    precoPublico: 170840,
    alvaraBonus: 25626.00, alvaraFinal: 145214.00,
    ipiIcmsBase: 144487.47, ipiIcmsBonus: 21673.12, ipiIcmsFinal: 122814.35,
  },
  {
    id: 22, marca: 'Nissan', modelo: 'Kicks', versao: 'Advance 1.0T Flex DCT',
    motor: '1.0 Turbo Flex', cambio: 'DCT', tipo: 'Flex', ano: 'MY26',
    precoPublico: 182140,
    alvaraBonus: 25499.60, alvaraFinal: 156640.40,
    ipiIcmsBase: 154044.41, ipiIcmsBonus: 21566.22, ipiIcmsFinal: 132478.19,
  },
  {
    id: 23, marca: 'Nissan', modelo: 'Kicks', versao: 'Exclusive 1.0T Flex DCT',
    motor: '1.0 Turbo Flex', cambio: 'DCT', tipo: 'Flex', ano: 'MY26',
    precoPublico: 189340,
    alvaraBonus: 17797.96, alvaraFinal: 171542.04,
    ipiIcmsBase: 160133.79, ipiIcmsBonus: 15052.58, ipiIcmsFinal: 145081.21,
  },
  {
    id: 24, marca: 'Nissan', modelo: 'Kicks', versao: 'Platinum 1.0T Flex DCT',
    motor: '1.0 Turbo Flex', cambio: 'DCT', tipo: 'Flex', ano: 'MY26',
    precoPublico: 199000,
    alvaraBonus: 17711.00, alvaraFinal: 181289.00,
    ipiIcmsBase: 168303.71, ipiIcmsBonus: 14979.03, ipiIcmsFinal: 153324.68,
  },

  // ── NISSAN — Versa ─────────────────────────────────────────────────────
  {
    id: 25, marca: 'Nissan', modelo: 'Versa', versao: 'Sense 1.6 Flex CVT',
    motor: '1.6 Flex', cambio: 'CVT', tipo: 'Flex', ano: 'MY26',
    precoPublico: 117990,
    alvaraBonus: 10619.10, alvaraFinal: 107370.90,
    ipiIcmsBase: 97677.51, ipiIcmsBonus: 8790.98, ipiIcmsFinal: 88886.53,
  },
  {
    id: 26, marca: 'Nissan', modelo: 'Versa', versao: 'Advance 1.6 Flex CVT',
    motor: '1.6 Flex', cambio: 'CVT', tipo: 'Flex', ano: 'MY26',
    precoPublico: 129290,
    alvaraBonus: 11636.10, alvaraFinal: 117653.90,
    ipiIcmsBase: 107032.17, ipiIcmsBonus: 9632.90, ipiIcmsFinal: 97399.27,
  },
  {
    id: 27, marca: 'Nissan', modelo: 'Versa', versao: 'Exclusive 1.6 Flex CVT',
    motor: '1.6 Flex', cambio: 'CVT', tipo: 'Flex', ano: 'MY26',
    precoPublico: 147390,
    alvaraBonus: 14739.00, alvaraFinal: 132651.00,
    ipiIcmsBase: 122016.18, ipiIcmsBonus: 12201.62, ipiIcmsFinal: 109814.56,
  },

  // ── BYD ────────────────────────────────────────────────────────────────
  {
    id: 28, marca: 'BYD', modelo: 'Dolphin Mini', versao: 'GL Elétrico',
    motor: 'Elétrico', cambio: 'Automático', tipo: 'Elétrico', ano: '25/26',
    precoPublico: 118990,
    alvaraBonus: 11899.00, alvaraFinal: 107091.00,
    ipiIcmsBase: 118990, ipiIcmsBonus: 15000.00, ipiIcmsFinal: 103990.00,
  },
  {
    id: 29, marca: 'BYD', modelo: 'King', versao: 'GL 209cv Híbrido',
    motor: 'Híbrido', cambio: 'Automático', tipo: 'Híbrido', ano: '25/26',
    precoPublico: 169990,
    alvaraBonus: 25498.50, alvaraFinal: 144491.50,
    ipiIcmsBase: 169990, ipiIcmsBonus: 42000.00, ipiIcmsFinal: 127990.00,
  },
  {
    id: 30, marca: 'BYD', modelo: 'Song Pro', versao: 'GL DM-i Híbrido',
    motor: 'DM-i Híbrido', cambio: 'Automático', tipo: 'Híbrido', ano: '25/26',
    precoPublico: 189990,
    alvaraBonus: 29999.42, alvaraFinal: 159990.58,
    ipiIcmsBase: 189990, ipiIcmsBonus: 47000.00, ipiIcmsFinal: 142990.00,
  },
  {
    id: 31, marca: 'BYD', modelo: 'Song Pro', versao: 'GS DM-i Híbrido',
    motor: 'DM-i Híbrido', cambio: 'Automático', tipo: 'Híbrido', ano: '25/26',
    precoPublico: 199990,
    alvaraBonus: 0, alvaraFinal: 199990.00,
    ipiIcmsBase: 199990, ipiIcmsBonus: 42000.00, ipiIcmsFinal: 157990.00,
  },

  // ── CHEVROLET — Onix Plus ──────────────────────────────────────────────
  {
    id: 32, marca: 'Chevrolet', modelo: 'Onix Plus', versao: '1.0 Flex Manual',
    motor: '1.0 Flex', cambio: 'Manual', tipo: 'Flex', ano: '2026',
    precoPublico: 109940,
    alvaraBonus: 16491.00, alvaraFinal: 93449.00,
    ipiIcmsBase: 96718.50, ipiIcmsBonus: 14507.78, ipiIcmsFinal: 82210.73,
  },
  {
    id: 33, marca: 'Chevrolet', modelo: 'Onix Plus', versao: '1.0 Turbo Flex Auto',
    motor: '1.0 Turbo Flex', cambio: 'Automático', tipo: 'Flex', ano: '2026',
    precoPublico: 122140,
    alvaraBonus: 18321.00, alvaraFinal: 103819.00,
    ipiIcmsBase: 101706.50, ipiIcmsBonus: 15255.98, ipiIcmsFinal: 86450.53,
  },
  {
    id: 34, marca: 'Chevrolet', modelo: 'Onix Plus', versao: 'LT 1.0 Turbo Flex Auto',
    motor: '1.0 Turbo Flex', cambio: 'Automático', tipo: 'Flex', ano: '2026',
    precoPublico: 127340,
    alvaraBonus: 19101.00, alvaraFinal: 108239.00,
    ipiIcmsBase: 106035.50, ipiIcmsBonus: 15905.33, ipiIcmsFinal: 90130.18,
  },
  {
    id: 35, marca: 'Chevrolet', modelo: 'Onix Plus', versao: 'LTZ 1.0 Turbo 116CV Flex Auto',
    motor: '1.0 Turbo Flex', cambio: 'Automático', tipo: 'Flex', ano: '2026',
    precoPublico: 133340,
    alvaraBonus: 20001.00, alvaraFinal: 113339.00,
    ipiIcmsBase: 111030.50, ipiIcmsBonus: 16654.58, ipiIcmsFinal: 94375.93,
  },
  {
    id: 36, marca: 'Chevrolet', modelo: 'Onix Plus', versao: 'Premier 1.0 Turbo 116CV Flex Auto',
    motor: '1.0 Turbo Flex', cambio: 'Automático', tipo: 'Flex', ano: '2026',
    precoPublico: 140340,
    alvaraBonus: 21051.00, alvaraFinal: 119289.00,
    ipiIcmsBase: 116857.50, ipiIcmsBonus: 17528.63, ipiIcmsFinal: 99328.88,
  },

  // ── CHEVROLET — Spin ───────────────────────────────────────────────────
  {
    id: 37, marca: 'Chevrolet', modelo: 'Spin', versao: '1.8 Flex Auto',
    motor: '1.8 Flex', cambio: 'Automático', tipo: 'Flex', ano: '2026',
    precoPublico: 136390,
    alvaraBonus: 23186.30, alvaraFinal: 113203.70,
    ipiIcmsBase: 112405.00, ipiIcmsBonus: 19108.85, ipiIcmsFinal: 93296.15,
  },
  {
    id: 38, marca: 'Chevrolet', modelo: 'Spin', versao: 'LT 1.8 Flex Auto',
    motor: '1.8 Flex', cambio: 'Automático', tipo: 'Flex', ano: '2026',
    precoPublico: 143990,
    alvaraBonus: 23758.35, alvaraFinal: 120231.65,
    ipiIcmsBase: 118668.00, ipiIcmsBonus: 19580.22, ipiIcmsFinal: 99087.78,
  },
  {
    id: 39, marca: 'Chevrolet', modelo: 'Spin', versao: 'LTZ 1.8 Flex Auto',
    motor: '1.8 Flex', cambio: 'Automático', tipo: 'Flex', ano: '2026',
    precoPublico: 153990,
    alvaraBonus: 25408.35, alvaraFinal: 128581.65,
    ipiIcmsBase: 126908.00, ipiIcmsBonus: 20939.82, ipiIcmsFinal: 105968.18,
  },
  {
    id: 40, marca: 'Chevrolet', modelo: 'Spin', versao: 'Premier 1.8 Flex Auto',
    motor: '1.8 Flex', cambio: 'Automático', tipo: 'Flex', ano: '2026',
    precoPublico: 163990,
    alvaraBonus: 27058.35, alvaraFinal: 136931.65,
    ipiIcmsBase: 136530.00, ipiIcmsBonus: 22527.45, ipiIcmsFinal: 114002.55,
  },

  // ── CHEVROLET — Tracker ────────────────────────────────────────────────
  {
    id: 41, marca: 'Chevrolet', modelo: 'Tracker', versao: 'LT 1.0 Turbo 115CV Flex Auto',
    motor: '1.0 Turbo Flex', cambio: 'Automático', tipo: 'Flex', ano: '2026',
    precoPublico: 146440,
    alvaraBonus: 8786.40, alvaraFinal: 137653.60,
    ipiIcmsBase: 120710.50, ipiIcmsBonus: 7242.63, ipiIcmsFinal: 113467.87,
  },
  {
    id: 42, marca: 'Chevrolet', modelo: 'Tracker', versao: 'LTZ 1.0 Turbo 115CV Flex Auto',
    motor: '1.0 Turbo Flex', cambio: 'Automático', tipo: 'Flex', ano: '2026',
    precoPublico: 161740,
    alvaraBonus: 9704.40, alvaraFinal: 152035.60,
    ipiIcmsBase: 133318.50, ipiIcmsBonus: 7999.11, ipiIcmsFinal: 125319.39,
  },
  {
    id: 43, marca: 'Chevrolet', modelo: 'Tracker', versao: 'Premier 1.2 Turbo 141CV Flex Auto',
    motor: '1.2 Turbo Flex', cambio: 'Automático', tipo: 'Flex', ano: '2026',
    precoPublico: 178940,
    alvaraBonus: 10736.40, alvaraFinal: 168203.60,
    ipiIcmsBase: 146386.50, ipiIcmsBonus: 8783.19, ipiIcmsFinal: 137603.31,
  },
  {
    id: 44, marca: 'Chevrolet', modelo: 'Tracker', versao: 'RS 1.2 Turbo 141CV Flex Auto',
    motor: '1.2 Turbo Flex', cambio: 'Automático', tipo: 'Flex', ano: '2026',
    precoPublico: 179940,
    alvaraBonus: 10796.40, alvaraFinal: 169143.60,
    ipiIcmsBase: 147204.50, ipiIcmsBonus: 8832.27, ipiIcmsFinal: 138372.23,
  },

  // ── HONDA — City HB ────────────────────────────────────────────────────
  {
    id: 49, marca: 'Honda', modelo: 'City HB', versao: 'LX',
    motor: '1.5 Flex', cambio: 'CVT', tipo: 'Flex', ano: '2026',
    precoPublico: 119700,
    alvaraBonus: null, alvaraFinal: null,
    ipiIcmsFinal: 94084.20,
  },
  {
    id: 50, marca: 'Honda', modelo: 'City HB', versao: 'EX',
    motor: '1.5 Flex', cambio: 'CVT', tipo: 'Flex', ano: '2026',
    precoPublico: 138000,
    alvaraBonus: null, alvaraFinal: null,
    ipiIcmsFinal: 108623.28,
  },
  {
    id: 51, marca: 'Honda', modelo: 'City HB', versao: 'EXL',
    motor: '1.5 Flex', cambio: 'CVT', tipo: 'Flex', ano: '2026',
    precoPublico: 145400,
    alvaraBonus: null, alvaraFinal: null,
    ipiIcmsFinal: 114448.00,
  },
  {
    id: 52, marca: 'Honda', modelo: 'City HB', versao: 'Touring',
    motor: '1.5 Flex', cambio: 'CVT', tipo: 'Flex', ano: '2026',
    precoPublico: 153900,
    alvaraBonus: null, alvaraFinal: null,
    ipiIcmsFinal: 121138.57,
  },

  // ── HONDA — City SD ────────────────────────────────────────────────────
  {
    id: 53, marca: 'Honda', modelo: 'City SD', versao: 'LX',
    motor: '1.5 Flex', cambio: 'CVT', tipo: 'Flex', ano: '2026',
    precoPublico: 119700,
    alvaraBonus: null, alvaraFinal: null,
    ipiIcmsFinal: 94084.20,
  },
  {
    id: 54, marca: 'Honda', modelo: 'City SD', versao: 'EX',
    motor: '1.5 Flex', cambio: 'CVT', tipo: 'Flex', ano: '2026',
    precoPublico: 139000,
    alvaraBonus: null, alvaraFinal: null,
    ipiIcmsFinal: 109410.40,
  },
  {
    id: 55, marca: 'Honda', modelo: 'City SD', versao: 'EXL',
    motor: '1.5 Flex', cambio: 'CVT', tipo: 'Flex', ano: '2026',
    precoPublico: 146400,
    alvaraBonus: null, alvaraFinal: null,
    ipiIcmsFinal: 115235.13,
  },
  {
    id: 56, marca: 'Honda', modelo: 'City SD', versao: 'Touring',
    motor: '1.5 Flex', cambio: 'CVT', tipo: 'Flex', ano: '2026',
    precoPublico: 154900,
    alvaraBonus: null, alvaraFinal: null,
    ipiIcmsFinal: 121925.69,
  },

  // ── HONDA — WR-V ───────────────────────────────────────────────────────
  {
    id: 57, marca: 'Honda', modelo: 'WR-V', versao: 'EX',
    motor: '1.5 Turbo Flex', cambio: 'CVT', tipo: 'Flex', ano: '2026',
    precoPublico: 149600,
    alvaraBonus: null, alvaraFinal: null,
    ipiIcmsFinal: 124048.32,
  },
  {
    id: 58, marca: 'Honda', modelo: 'WR-V', versao: 'EXL',
    motor: '1.5 Turbo Flex', cambio: 'CVT', tipo: 'Flex', ano: '2026',
    precoPublico: 154600,
    alvaraBonus: null, alvaraFinal: null,
    ipiIcmsFinal: 128194.32,
  },

  // ── HONDA — HR-V ───────────────────────────────────────────────────────
  {
    id: 59, marca: 'Honda', modelo: 'HR-V', versao: 'EX',
    motor: '1.5 Turbo Flex', cambio: 'CVT', tipo: 'Flex', ano: '2026',
    precoPublico: 168900,
    alvaraBonus: null, alvaraFinal: null,
    ipiIcmsFinal: 132945.45,
  },
  {
    id: 60, marca: 'Honda', modelo: 'HR-V', versao: 'EXL',
    motor: '1.5 Turbo Flex', cambio: 'CVT', tipo: 'Flex', ano: '2026',
    precoPublico: 176800,
    alvaraBonus: null, alvaraFinal: null,
    ipiIcmsFinal: 139163.74,
  },
  {
    id: 61, marca: 'Honda', modelo: 'HR-V', versao: 'Advance',
    motor: '1.5 Turbo Flex', cambio: 'CVT', tipo: 'Flex', ano: '2026',
    precoPublico: 205800,
    alvaraBonus: null, alvaraFinal: null,
    ipiIcmsFinal: 159152.00,
  },
  {
    id: 62, marca: 'Honda', modelo: 'HR-V', versao: 'Touring',
    motor: '1.5 Turbo Flex', cambio: 'CVT', tipo: 'Flex', ano: '2026',
    precoPublico: 216500,
    alvaraBonus: null, alvaraFinal: null,
    ipiIcmsFinal: 167426.67,
  },

  // ── CHEVROLET — Montana ────────────────────────────────────────────────
  // {
  //   id: 45, marca: 'Chevrolet', modelo: 'Montana', versao: '1.2 Turbo 141CV Flex Manual',
  //   motor: '1.2 Turbo Flex', cambio: 'Manual', tipo: 'Flex', ano: '2026',
  //   precoPublico: 145490,
  //   alvaraBonus: 11639.20, alvaraFinal: 133850.80,
  //   ipiIcmsBase: 124163.00, ipiIcmsBonus: 9933.04, ipiIcmsFinal: 114229.96,
  // },
  // {
  //   id: 46, marca: 'Chevrolet', modelo: 'Montana', versao: 'LT 1.2 Turbo 141CV Flex Manual',
  //   motor: '1.2 Turbo Flex', cambio: 'Manual', tipo: 'Flex', ano: '2026',
  //   precoPublico: 151690,
  //   alvaraBonus: 12135.20, alvaraFinal: 139554.80,
  //   ipiIcmsBase: 129454.00, ipiIcmsBonus: 10356.32, ipiIcmsFinal: 119097.68,
  // },
  // {
  //   id: 47, marca: 'Chevrolet', modelo: 'Montana', versao: 'LTZ 1.2 Turbo 141CV Flex Auto',
  //   motor: '1.2 Turbo Flex', cambio: 'Automático', tipo: 'Flex', ano: '2026',
  //   precoPublico: 168990,
  //   alvaraBonus: 13519.20, alvaraFinal: 155470.80,
  //   ipiIcmsBase: 142736.00, ipiIcmsBonus: 11418.88, ipiIcmsFinal: 131317.12,
  // },
  // {
  //   id: 48, marca: 'Chevrolet', modelo: 'Montana', versao: 'Premier 1.2 Turbo 141CV Flex Auto',
  //   motor: '1.2 Turbo Flex', cambio: 'Automático', tipo: 'Flex', ano: '2026',
  //   precoPublico: 176990,
  //   alvaraBonus: 14159.20, alvaraFinal: 162830.80,
  //   ipiIcmsBase: 149493.00, ipiIcmsBonus: 11959.44, ipiIcmsFinal: 137533.56,
  // },
];

// ─── Detalhes técnicos por modelo ──────────────────────────────────────────
// Chave: "Marca_Modelo"
const TECH_DETAILS = {
  'Toyota_Corolla Sedan': {
    consumo: {
      Flex:    { cidade: 11.0, estrada: 14.5, unidade: 'km/l' },
      Híbrido: { cidade: 15.5, estrada: 20.0, unidade: 'km/l' },
    },
    portaMalas: 470,
    potencia: { '2.0 Flex': 177, '1.8 Híbrido': 122 },
    notaTaxi: 5,
    justificativa: 'Referência nacional para táxi executivo — confiável, econômico e bem visto pelos passageiros.',
    pontosFortres: [
      'Confiabilidade comprovada por taxistas em todo o Brasil',
      'Versão híbrida reduz custo de combustível em até 35% vs Flex',
      'Peças e assistência técnica amplamente disponíveis',
    ],
    pontosAtencao: [
      'Preço de entrada mais elevado que a maioria dos concorrentes',
      'Bateria de alta tensão do híbrido pode precisar de substituição após 10+ anos',
    ],
    desvalorizacao3anos: 22,
    custoPorKm: { Flex: 0.30, Híbrido: 0.20 },
  },

  'Toyota_Corolla Cross': {
    consumo: {
      Flex:    { cidade: 10.5, estrada: 13.0, unidade: 'km/l' },
      Híbrido: { cidade: 14.5, estrada: 17.5, unidade: 'km/l' },
    },
    portaMalas: 373,
    potencia: { '2.0 Flex': 177, '2.0 Flex AWD': 177, '2.0 Híbrido': 196 },
    notaTaxi: 4,
    justificativa: 'SUV compacto com alto padrão percebido — adequado para táxi premium em cidades maiores.',
    pontosFortres: [
      'Visual moderno e interior bem avaliado pelos passageiros',
      'Confiabilidade Toyota acima da média do segmento',
      'Versão híbrida com excelente eficiência no trânsito urbano',
    ],
    pontosAtencao: [
      'Porta-malas menor que sedans (373L) pode limitar uso',
      'Consumo do 2.0 Flex pode ser elevado em uso urbano intenso',
    ],
    desvalorizacao3anos: 26,
    custoPorKm: { Flex: 0.33, Híbrido: 0.22 },
  },

  'Hyundai_HB20S': {
    consumo: {
      Flex:  { cidade: 12.5, estrada: 15.5, unidade: 'km/l' },
      Turbo: { cidade: 11.5, estrada: 14.5, unidade: 'km/l' },
    },
    portaMalas: 492,
    potencia: { '1.0 Flex': 80, '1.0 Turbo Flex': 120 },
    notaTaxi: 4,
    justificativa: 'Sedan compacto com porta-malas referência da categoria e custo de manutenção baixo.',
    pontosFortres: [
      'Porta-malas de 492L, maior da categoria sedan compacto',
      'Manutenção barata e rede Hyundai bem distribuída',
      'Bom conforto interno e acabamento para o preço',
    ],
    pontosAtencao: [
      'Motor 1.0 aspirado pode ser insuficiente em subidas e rodovias',
      'Acabamento menos refinado que concorrentes japoneses',
    ],
    desvalorizacao3anos: 30,
    custoPorKm: { default: 0.28 },
  },

  'Hyundai_Creta': {
    consumo: {
      default: { cidade: 11.0, estrada: 13.5, unidade: 'km/l' },
    },
    portaMalas: 422,
    potencia: { '1.0 Turbo Flex': 120 },
    notaTaxi: 4,
    justificativa: 'SUV compacto popular com boa aceitação pelos passageiros — adequado para táxi de aplicativo premium.',
    pontosFortres: [
      'Visual moderno com alto valor percebido pelo passageiro',
      'Motor turbo com desempenho equilibrado para o dia a dia',
      'Boa reputação de confiabilidade no mercado brasileiro',
    ],
    pontosAtencao: [
      'Consumo do turbo varia bastante conforme o estilo de condução',
      'Manutenção ligeiramente mais cara que sedans compactos',
    ],
    desvalorizacao3anos: 28,
    custoPorKm: { default: 0.32 },
  },

  'Nissan_Kait': {
    consumo: {
      default: { cidade: 12.0, estrada: 14.5, unidade: 'km/l' },
    },
    portaMalas: 350,
    potencia: { Flex: 115 },
    notaTaxi: 3,
    justificativa: 'Modelo novo no Brasil — ainda sem histórico de confiabilidade para uso intenso como táxi.',
    pontosFortres: [
      'Câmbio CVT suave, ideal para trânsito urbano pesado',
      'Design moderno atrai passageiros',
      'Bom desconto de isenção fiscal para o preço',
    ],
    pontosAtencao: [
      'Modelo recente sem histórico comprovado em uso intensivo',
      'Rede de assistência Nissan menos abrangente que Toyota/GM',
    ],
    desvalorizacao3anos: 35,
    custoPorKm: { default: 0.29 },
  },

  'Nissan_Kicks': {
    consumo: {
      default: { cidade: 11.5, estrada: 13.5, unidade: 'km/l' },
    },
    portaMalas: 432,
    potencia: { '1.0 Turbo Flex': 116 },
    notaTaxi: 4,
    justificativa: 'SUV compacto com design atrativo e bom espaço interno — competitivo com isenção fiscal.',
    pontosFortres: [
      'Interior espaçoso e confortável para a categoria',
      'DCT eficiente para uso misto urbano/rodoviário',
      'Grande bônus de isenção nas versões de entrada',
    ],
    pontosAtencao: [
      'DCT pode apresentar solavancos no trânsito lento — atenção ao desgaste',
      'Concessionárias Nissan menos frequentes em cidades do interior',
    ],
    desvalorizacao3anos: 32,
    custoPorKm: { default: 0.31 },
  },

  'Nissan_Versa': {
    consumo: {
      default: { cidade: 11.5, estrada: 14.0, unidade: 'km/l' },
    },
    portaMalas: 480,
    potencia: { '1.6 Flex': 113 },
    notaTaxi: 4,
    justificativa: 'Sedan compacto equilibrado com porta-malas generoso e conforto adequado para uso intenso.',
    pontosFortres: [
      'Porta-malas de 480L, excelente para a categoria',
      'Motor 1.6 robusto e comprovado para uso intenso',
      'CVT suave e econômico no trânsito urbano',
    ],
    pontosAtencao: [
      'Motor 1.6 mais antigo que as novas gerações turbo do segmento',
      'Acabamento interno simples nas versões de entrada',
    ],
    desvalorizacao3anos: 30,
    custoPorKm: { default: 0.29 },
  },

  'BYD_Dolphin Mini': {
    consumo: {
      Elétrico: { cidade: 8.0, estrada: 7.0, unidade: 'km/kWh', autonomia: 320 },
    },
    portaMalas: 308,
    potencia: { Elétrico: 95 },
    notaTaxi: 4,
    justificativa: 'Elétrico compacto com custo operacional muito baixo — ideal para uso intenso na cidade.',
    pontosFortres: [
      'Custo de energia ~70% menor que gasolina para a mesma distância',
      'Manutenção reduzida (sem troca de óleo, freios menos desgastados)',
      'Isenções fiscais significativas reduzem muito o preço de entrada',
    ],
    pontosAtencao: [
      'Autonomia de ~320km exige planejamento de recarga em dias intensos',
      'Porta-malas de 308L limita passageiros com muita bagagem',
    ],
    desvalorizacao3anos: 38,
    custoPorKm: { Elétrico: 0.15 },
  },

  'BYD_King': {
    consumo: {
      Híbrido: { cidade: 22.0, estrada: 18.0, unidade: 'km/l' },
    },
    portaMalas: 440,
    potencia: { Híbrido: 209 },
    notaTaxi: 4,
    justificativa: 'Híbrido plug-in com alto desempenho e eficiência excepcional — diferencial para táxi executivo.',
    pontosFortres: [
      'Eficiência excepcional no trânsito urbano com modo elétrico',
      '209cv proporciona desempenho e conforto de alto nível',
      'Grande desconto no modo IPI+ICMS torna o preço muito atrativo',
    ],
    pontosAtencao: [
      'Rede de serviços BYD em expansão mas ainda limitada em cidades menores',
      'Tecnologia DM-i nova no Brasil — durabilidade em longo prazo sendo estabelecida',
    ],
    desvalorizacao3anos: 35,
    custoPorKm: { Híbrido: 0.18 },
  },

  'BYD_Song Pro': {
    consumo: {
      Híbrido: { cidade: 20.0, estrada: 17.0, unidade: 'km/l' },
    },
    portaMalas: 450,
    potencia: { 'DM-i Híbrido': 150 },
    notaTaxi: 4,
    justificativa: 'SUV híbrido plug-in espaçoso com excelente eficiência para uso misto cidade/rodovia.',
    pontosFortres: [
      'Excelente eficiência com tecnologia DM-i em uso urbano',
      'Interior espaçoso e bem equipado para a categoria SUV médio',
      'Grande desconto no modo IPI+ICMS',
    ],
    pontosAtencao: [
      'Assistência técnica BYD em expansão — verificar cobertura na sua cidade',
      'Versão GS sem bônus no modo Alvará — GL é a melhor opção',
    ],
    desvalorizacao3anos: 33,
    custoPorKm: { Híbrido: 0.18 },
  },

  'Chevrolet_Onix Plus': {
    consumo: {
      Flex:  { cidade: 12.5, estrada: 15.5, unidade: 'km/l' },
      Turbo: { cidade: 11.5, estrada: 15.0, unidade: 'km/l' },
    },
    portaMalas: 500,
    potencia: { '1.0 Flex': 82, '1.0 Turbo Flex': 116 },
    notaTaxi: 5,
    justificativa: 'O carro mais popular entre taxistas no Brasil — TCO baixíssimo, rede ampla, porta-malas excelente.',
    pontosFortres: [
      'Maior rede de concessionárias e oficinas do Brasil',
      'Porta-malas de 500L, referência no segmento',
      'Peças mais baratas do mercado — custo total de propriedade imbatível',
    ],
    pontosAtencao: [
      'Motor 1.0 turbo requer trocas de óleo rigorosas em uso intenso',
      'Acabamento interno simples comparado aos concorrentes coreanos',
    ],
    desvalorizacao3anos: 28,
    custoPorKm: { default: 0.27 },
  },

  'Chevrolet_Spin': {
    consumo: {
      default: { cidade: 10.5, estrada: 13.0, unidade: 'km/l' },
    },
    portaMalas: 550,
    potencia: { '1.8 Flex': 113 },
    notaTaxi: 4,
    justificativa: 'Única minivan com isenção — até 7 passageiros, ideal para táxi executivo familiar ou transfer.',
    pontosFortres: [
      'Capacidade para até 7 passageiros — único na lista',
      'Espaço interno generoso para bagagem e conforto dos passageiros',
      'Motor 1.8 robusto e comprovado para uso intenso',
    ],
    pontosAtencao: [
      'Consumo do 1.8 mais elevado que os turbos modernos',
      'Design envelhecido comparado a concorrentes mais recentes',
    ],
    desvalorizacao3anos: 30,
    custoPorKm: { default: 0.33 },
  },

  'Chevrolet_Tracker': {
    consumo: {
      default: { cidade: 11.0, estrada: 13.5, unidade: 'km/l' },
    },
    portaMalas: 393,
    potencia: { '1.0 Turbo Flex': 115, '1.2 Turbo Flex': 141 },
    notaTaxi: 4,
    justificativa: 'SUV moderno com bom desempenho e alta aceitação pelos passageiros — bem posicionado com isenção.',
    pontosFortres: [
      'Design moderno e interior de qualidade percebida pelo passageiro',
      'Motor 1.2T 141cv oferece desempenho superior na categoria',
      'Boa reputação de confiabilidade Chevrolet no Brasil',
    ],
    pontosAtencao: [
      'Porta-malas de 393L, abaixo dos sedans concorrentes',
      'Manutenção ligeiramente mais cara que o Onix Plus',
    ],
    desvalorizacao3anos: 30,
    custoPorKm: { default: 0.30 },
  },

  'Chevrolet_Montana': {
    consumo: {
      default: { cidade: 10.0, estrada: 12.5, unidade: 'km/l' },
    },
    portaMalas: 875,
    portaMalasLabel: 'caçamba',
    potencia: { '1.2 Turbo Flex': 141 },
    notaTaxi: 3,
    justificativa: 'Picape compacta — incomum para táxi, mas pode ser atrativa para transfers com muita bagagem.',
    pontosFortres: [
      'Caçamba de 875L — capacidade de carga incomparável',
      'Motor 1.2T moderno com bom desempenho e eficiência',
      'Dupla utilidade: táxi + veículo de carga',
    ],
    pontosAtencao: [
      'Formato picape não é associado ao táxi convencional pelos passageiros',
      'Consumo mais elevado que sedans e SUVs comparáveis',
    ],
    desvalorizacao3anos: 25,
    custoPorKm: { default: 0.32 },
  },

  'Honda_City HB': {
    consumo: {
      Flex: { cidade: 12.5, estrada: 15.5, unidade: 'km/l' },
    },
    portaMalas: 289,
    potencia: { '1.5 Flex': 120 },
    notaTaxi: 4,
    justificativa: 'Hatchback compacto com excelente custo-benefício — boa aceitação em cidades com perfil urbano intenso.',
    pontosFortres: [
      'Motor 1.5 Flex econômico e confiável para uso diário intenso',
      'CVT suave reduz desgaste em trânsito pesado',
      'Manutenção Honda bem distribuída em todo o Brasil',
    ],
    pontosAtencao: [
      'Porta-malas de 289L, um dos menores da lista',
      'Apenas preço IPI+ICMS disponível — sem modalidade Alvará',
    ],
    desvalorizacao3anos: 28,
    custoPorKm: { default: 0.28 },
  },

  'Honda_City SD': {
    consumo: {
      Flex: { cidade: 12.5, estrada: 15.5, unidade: 'km/l' },
    },
    portaMalas: 519,
    potencia: { '1.5 Flex': 120 },
    notaTaxi: 5,
    justificativa: 'Sedan compacto com um dos maiores porta-malas da categoria e excelente custo operacional.',
    pontosFortres: [
      'Porta-malas de 519L — referência entre sedans compactos',
      'Confiabilidade Honda comprovada para uso intenso',
      'CVT eficiente no trânsito urbano pesado',
    ],
    pontosAtencao: [
      'Apenas preço IPI+ICMS disponível — sem modalidade Alvará',
      'Acabamento interno simples nas versões de entrada',
    ],
    desvalorizacao3anos: 27,
    custoPorKm: { default: 0.28 },
  },

  'Honda_WR-V': {
    consumo: {
      Flex: { cidade: 11.0, estrada: 13.5, unidade: 'km/l' },
    },
    portaMalas: 458,
    potencia: { '1.5 Turbo Flex': 173 },
    notaTaxi: 4,
    justificativa: 'SUV compacto com motor turbo potente e boa relação custo-benefício — sem bônus de fábrica mas preço competitivo.',
    pontosFortres: [
      'Motor 1.5 Turbo 173cv — melhor desempenho da categoria compacta',
      'Porta-malas de 458L adequado para táxi',
      'Visual moderno com alto valor percebido pelo passageiro',
    ],
    pontosAtencao: [
      'Sem bônus de fábrica — apenas isenção IPI+ICMS',
      'Apenas preço IPI+ICMS disponível — sem modalidade Alvará',
    ],
    desvalorizacao3anos: 30,
    custoPorKm: { default: 0.31 },
  },

  'Honda_HR-V': {
    consumo: {
      Flex: { cidade: 10.5, estrada: 13.0, unidade: 'km/l' },
    },
    portaMalas: 375,
    potencia: { '1.5 Turbo Flex': 173 },
    notaTaxi: 4,
    justificativa: 'SUV médio com motor turbo e interior premium — adequado para táxi executivo de aplicativo.',
    pontosFortres: [
      'Interior espaçoso e acabamento de qualidade percebida pelos passageiros',
      'Motor 1.5 Turbo com bom equilíbrio entre desempenho e consumo',
      'Marca Honda com alta confiabilidade e boa rede de assistência',
    ],
    pontosAtencao: [
      'Porta-malas de 375L abaixo dos sedans concorrentes',
      'Apenas preço IPI+ICMS disponível — sem modalidade Alvará',
    ],
    desvalorizacao3anos: 29,
    custoPorKm: { default: 0.31 },
  },
};
