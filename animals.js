/* ==========================================================
   KERTAS RIA — 10 PAPERCRAFT SVG ANIMALS, HABITATS & BADGES
   All animals share viewBox="0 0 400 320" so every puzzle
   part locks seamlessly into layered cut-paper art.
========================================================== */

window.GAME_DATA = (() => {
  const ANIMALS = [
    /* ======================================================
       LEVEL 1: SAPI (Hewan Ternak — 2 Potongan)
    ====================================================== */
    {
      id: 'sapi',
      level: 1,
      name: 'Sapi',
      category: 'ternak',
      categoryLabel: 'Hewan Ternak',
      soundType: 'cow',
      onomatopoeia: 'Mooo!',
      fact: 'Mooo! Sapi suka makan rumput hijau dan menghasilkan susu yang sehat!',
      narrationComplete: 'Horee! Ini Sapi! Mooo! Sapi suka makan rumput hijau dan menghasilkan susu yang sehat!',
      parts: [
        {
          id: 'sapi-body',
          label: 'Badan',
          z: 1,
          bbox: [148, 126, 206, 162],
          outlinePath: 'M165,146 C165,134 295,134 316,158 C332,176 332,226 312,240 L306,278 L278,278 L274,242 L214,242 L208,278 L180,278 L178,236 C158,224 156,170 165,146 Z',
          svg: `
            <g class="paper-part">
              <!-- Tail -->
              <path d="M316,176 Q344,186 338,218" fill="none" stroke="#FFF8EB" stroke-width="10" stroke-linecap="round"/>
              <path d="M336,210 C350,218 352,238 338,242 C325,238 326,220 336,210 Z" fill="#3B3030"/>
              <!-- Back Legs -->
              <rect x="206" y="218" width="26" height="58" rx="11" fill="#EFE4D2"/>
              <rect x="206" y="260" width="26" height="16" rx="6" fill="#463838"/>
              <rect x="286" y="218" width="26" height="58" rx="11" fill="#EFE4D2"/>
              <rect x="286" y="260" width="26" height="16" rx="6" fill="#463838"/>
              <!-- Pink Udder -->
              <ellipse cx="258" cy="236" rx="22" ry="15" fill="#FF9BC0"/>
              <circle cx="249" cy="248" r="5" fill="#FF79AB"/>
              <circle cx="264" cy="248" r="5" fill="#FF79AB"/>
              <!-- Main Paper Body -->
              <rect x="160" y="136" width="166" height="104" rx="48" fill="#FFFBF2"/>
              <!-- Paper Fold Shading (Bottom Half) -->
              <path d="M162,190 L324,190 C324,222 302,240 278,240 L208,240 C180,240 162,218 162,190 Z" fill="#F0E5D1" opacity="0.65"/>
              <!-- Cow Spots (Cutout Paper Patches) -->
              <path d="M210,137 C235,135 256,156 246,180 C236,202 200,198 196,175 C192,155 198,139 210,137 Z" fill="#3C3238"/>
              <path d="M276,144 C298,144 316,162 310,185 C302,202 278,195 274,176 C270,160 264,145 276,144 Z" fill="#3C3238"/>
              <ellipse cx="256" cy="212" rx="17" ry="12" fill="#3C3238"/>
              <!-- Front Legs -->
              <rect x="178" y="220" width="28" height="60" rx="12" fill="#FFFBF2"/>
              <rect x="178" y="264" width="28" height="17" rx="7" fill="#3C3238"/>
              <rect x="268" y="220" width="28" height="60" rx="12" fill="#FFFBF2"/>
              <rect x="268" y="264" width="28" height="17" rx="7" fill="#3C3238"/>
            </g>`
        },
        {
          id: 'sapi-head',
          label: 'Kepala',
          z: 2,
          bbox: [50, 62, 152, 152],
          outlinePath: 'M82,92 C82,70 168,70 172,96 C192,102 192,126 172,130 L170,174 C170,196 146,206 124,206 C100,206 76,194 76,172 L76,130 C56,126 56,102 82,92 Z',
          svg: `
            <g class="paper-part">
              <!-- Golden Bell -->
              <path d="M138,190 L166,184 L158,206 L142,206 Z" fill="#FF5768"/>
              <circle cx="151" cy="204" r="10" fill="#FFD43B"/>
              <circle cx="151" cy="209" r="3.5" fill="#C98A00"/>
              <!-- Horns -->
              <path d="M90,94 C78,72 86,64 100,76 C106,82 104,92 98,96 Z" fill="#F2B84B"/>
              <path d="M158,94 C170,72 162,64 148,76 C142,82 144,92 150,96 Z" fill="#F2B84B"/>
              <!-- Ears -->
              <ellipse cx="72" cy="112" rx="22" ry="13" transform="rotate(-18 72 112)" fill="#FFFBF2"/>
              <ellipse cx="72" cy="113" rx="13" ry="7" transform="rotate(-18 72 113)" fill="#FF9BC0"/>
              <ellipse cx="178" cy="112" rx="22" ry="13" transform="rotate(18 178 112)" fill="#3C3238"/>
              <ellipse cx="178" cy="113" rx="13" ry="7" transform="rotate(18 178 113)" fill="#FF9BC0"/>
              <!-- Main Head Paper Shape -->
              <rect x="78" y="84" width="94" height="96" rx="42" fill="#FFFBF2"/>
              <!-- Paper Fold Center Crease -->
              <path d="M125,84 L130,84 C154,84 172,102 172,126 L172,140 C172,162 154,180 130,180 L125,180 Z" fill="#F2E7D3" opacity="0.45"/>
              <!-- Eye Spot -->
              <path d="M126,85 C154,85 172,104 172,130 C166,144 140,144 134,126 C128,110 120,94 126,85 Z" fill="#3C3238"/>
              <!-- Big Cute Eyes -->
              <circle cx="104" cy="126" r="10.5" fill="#231D29"/>
              <circle cx="101" cy="122" r="4" fill="#FFFFFF"/>
              <circle cx="146" cy="126" r="10.5" fill="#231D29"/>
              <circle cx="143" cy="122" r="4" fill="#FFFFFF"/>
              <!-- Big Pink Snout -->
              <rect x="70" y="144" width="110" height="54" rx="27" fill="#FFA4C4"/>
              <rect x="74" y="168" width="102" height="28" rx="18" fill="#FF8BB5" opacity="0.55"/>
              <!-- Nostrils & Smile -->
              <ellipse cx="102" cy="166" rx="7" ry="5.5" fill="#B54971"/>
              <ellipse cx="148" cy="166" rx="7" ry="5.5" fill="#B54971"/>
              <path d="M108,181 Q125,193 142,181" fill="none" stroke="#9A365B" stroke-width="4.5" stroke-linecap="round"/>
            </g>`
        }
      ]
    },

    /* ======================================================
       LEVEL 2: IKAN BADUT (Hewan Laut — 2 Potongan)
    ====================================================== */
    {
      id: 'ikan',
      level: 2,
      name: 'Ikan',
      category: 'laut',
      categoryLabel: 'Hewan Laut',
      soundType: 'fish',
      onomatopoeia: 'Blub blub!',
      fact: 'Blub blub! Ikan berenang lincah di air memakai sirip dan ekornya!',
      narrationComplete: 'Horee! Ini Ikan! Blub blub! Ikan berenang lincah di air memakai sirip dan ekornya!',
      parts: [
        {
          id: 'ikan-tail',
          label: 'Ekor',
          z: 1,
          bbox: [194, 80, 166, 160],
          outlinePath: 'M200,96 C238,104 268,128 286,144 L340,94 C354,116 354,204 340,226 L286,176 C268,192 238,216 200,224 Z',
          svg: `
            <g class="paper-part">
              <!-- Top & Bottom Back Fins -->
              <path d="M214,104 Q244,74 266,112 Z" fill="#FF5E2B"/>
              <path d="M218,216 Q244,244 266,204 Z" fill="#FF5E2B"/>
              <!-- Wide Paper Fan Tail -->
              <path d="M276,158 L342,96 C356,120 356,200 342,224 L276,162 Z" fill="#FF6B2B"/>
              <path d="M286,160 L342,160 C354,180 350,206 342,222 L282,164 Z" fill="#E64F14" opacity="0.45"/>
              <path d="M326,112 C336,136 336,184 326,208" fill="none" stroke="#FFFDF7" stroke-width="9" stroke-linecap="round"/>
              <!-- Rear Fish Body -->
              <path d="M196,94 C244,98 284,126 292,160 C284,194 244,222 196,226 Z" fill="#FF7A1F"/>
              <!-- Paper Fold Lower Half -->
              <path d="M196,160 L292,160 C284,194 244,222 196,226 Z" fill="#EB5E00" opacity="0.38"/>
              <!-- Crisp White Clownfish Stripe -->
              <path d="M226,99 C244,126 244,194 226,221 L248,214 C264,190 264,130 248,106 Z" fill="#FFFDF7"/>
              <path d="M226,99 C244,126 244,194 226,221" fill="none" stroke="#2B2233" stroke-width="4"/>
            </g>`
        },
        {
          id: 'ikan-head',
          label: 'Kepala',
          z: 2,
          bbox: [50, 62, 174, 196],
          outlinePath: 'M56,160 C56,104 128,84 206,92 L206,228 C128,236 56,216 56,160 Z',
          svg: `
            <g class="paper-part">
              <!-- Top Dorsal Fin -->
              <path d="M118,98 C134,58 186,60 198,96 Z" fill="#FF5E2B"/>
              <path d="M134,94 C146,72 174,72 184,94" fill="none" stroke="#FFFDF7" stroke-width="6" stroke-linecap="round"/>
              <!-- Bottom Fin -->
              <path d="M130,222 C146,254 182,252 192,222 Z" fill="#FF5E2B"/>
              <!-- Main Front Fish Body -->
              <path d="M56,160 C56,104 126,86 206,94 L206,226 C126,234 56,216 56,160 Z" fill="#FF8424"/>
              <!-- Fold Shading -->
              <path d="M56,160 L206,160 L206,226 C126,234 56,216 56,160 Z" fill="#EB6000" opacity="0.32"/>
              <!-- Front White Stripe -->
              <path d="M148,92 C164,128 164,192 148,228 L174,227 C190,192 190,128 174,93 Z" fill="#FFFDF7"/>
              <path d="M148,92 C164,128 164,192 148,228" fill="none" stroke="#2B2233" stroke-width="4"/>
              <!-- Side Pectoral Fin (Layered) -->
              <path d="M150,164 C180,152 198,176 184,198 C170,210 144,192 150,164 Z" fill="#FFB238"/>
              <!-- Big Glossy Eye -->
              <circle cx="106" cy="142" r="18" fill="#FFFDF7"/>
              <circle cx="103" cy="142" r="11" fill="#231D29"/>
              <circle cx="99" cy="138" r="4.5" fill="#FFFFFF"/>
              <!-- Rosy Cheek & Cute Smile -->
              <ellipse cx="114" cy="172" rx="12" ry="8" fill="#FF5C8A" opacity="0.65"/>
              <path d="M62,172 Q82,190 98,178" fill="none" stroke="#8A2B00" stroke-width="5" stroke-linecap="round"/>
              <!-- Cute Bubbles -->
              <circle cx="48" cy="128" r="7" fill="#B8F2FF" opacity="0.85"/>
              <circle cx="38" cy="108" r="4.5" fill="#E3FAFF" opacity="0.85"/>
            </g>`
        }
      ]
    },

    /* ======================================================
       LEVEL 3: BEBEK (Hewan Burung — 2 Potongan)
    ====================================================== */
    {
      id: 'bebek',
      level: 3,
      name: 'Bebek',
      category: 'burung',
      categoryLabel: 'Hewan Burung',
      soundType: 'duck',
      onomatopoeia: 'Kwek kwek!',
      fact: 'Kwek kwek! Bebek suka berenang di kolam dengan kaki berselaput!',
      narrationComplete: 'Horee! Ini Bebek! Kwek kwek! Bebek suka berenang di kolam dengan kaki berselaput!',
      parts: [
        {
          id: 'bebek-body',
          label: 'Badan',
          z: 1,
          bbox: [122, 134, 224, 156],
          outlinePath: 'M132,162 C156,148 266,158 318,140 C338,162 324,234 268,248 L256,280 L196,280 L188,248 C142,240 124,200 132,162 Z',
          svg: `
            <g class="paper-part">
              <!-- Webbed Orange Feet -->
              <path d="M188,236 L180,274 L154,280 L212,280 L204,236 Z" fill="#FF8019"/>
              <path d="M248,236 L240,274 L216,280 L274,280 L264,236 Z" fill="#FF9829"/>
              <!-- Main Sunshine Yellow Body -->
              <path d="M132,174 C132,144 190,148 244,158 C286,162 314,142 330,136 C342,172 322,244 246,248 C176,252 132,226 132,174 Z" fill="#FFE02E"/>
              <!-- Lower Fold Shade -->
              <path d="M138,196 L324,188 C312,226 280,246 242,248 C184,250 144,228 138,196 Z" fill="#F5C300" opacity="0.48"/>
              <!-- Layered Cut-Paper Wing -->
              <path d="M188,168 C236,158 286,174 282,204 C278,226 226,232 192,214 C176,204 176,174 188,168 Z" fill="#FFF078"/>
              <path d="M214,184 Q248,184 268,198" fill="none" stroke="#F0B800" stroke-width="4.5" stroke-linecap="round"/>
              <path d="M206,200 Q238,204 256,214" fill="none" stroke="#F0B800" stroke-width="4.5" stroke-linecap="round"/>
            </g>`
        },
        {
          id: 'bebek-head',
          label: 'Kepala',
          z: 2,
          bbox: [56, 48, 152, 138],
          outlinePath: 'M100,66 C138,52 186,74 188,116 C190,152 162,178 130,178 C100,178 88,158 84,146 L60,138 C58,120 76,112 92,110 C90,88 92,74 100,66 Z',
          svg: `
            <g class="paper-part">
              <!-- Head Feather Tuft -->
              <path d="M138,68 C134,48 152,46 154,66 C164,52 176,60 164,74 Z" fill="#FFD414"/>
              <!-- Duck Bill (Orange Layered Papercraft) -->
              <path d="M108,116 C82,114 60,122 60,136 C60,148 84,152 110,146 Z" fill="#FF7A14"/>
              <path d="M62,135 Q86,142 108,136" fill="none" stroke="#C94F00" stroke-width="3.5" stroke-linecap="round"/>
              <!-- Round Yellow Head -->
              <circle cx="144" cy="116" r="52" fill="#FFE438"/>
              <!-- Soft Fold Half -->
              <path d="M144,64 A52,52 0 0,1 144,168 Z" fill="#F7C900" opacity="0.28"/>
              <!-- Neck Overlap -->
              <path d="M122,156 L172,154 L178,180 L124,180 Z" fill="#FFE02E"/>
              <!-- Cute Eye & Cheek -->
              <circle cx="128" cy="108" r="12" fill="#231D29"/>
              <circle cx="124" cy="104" r="4.5" fill="#FFFFFF"/>
              <ellipse cx="146" cy="130" rx="13" ry="8.5" fill="#FF7A9C" opacity="0.62"/>
            </g>`
        }
      ]
    },

    /* ======================================================
       LEVEL 4: AYAM (Hewan Ternak — 3 Potongan)
    ====================================================== */
    {
      id: 'ayam',
      level: 4,
      name: 'Ayam',
      category: 'ternak',
      categoryLabel: 'Hewan Ternak',
      soundType: 'chicken',
      onomatopoeia: 'Kukuruyuk!',
      fact: 'Kukuruyuk! Ayam bangun pagi hari dan suka makan biji-bijian!',
      narrationComplete: 'Horee! Ini Ayam! Kukuruyuk! Ayam bangun pagi hari dan suka makan biji-bijian!',
      parts: [
        {
          id: 'ayam-body',
          label: 'Badan',
          z: 1,
          bbox: [118, 134, 178, 156],
          outlinePath: 'M126,154 C146,138 258,142 284,174 C294,218 258,248 206,248 L206,282 L170,282 L170,246 C130,236 118,190 126,154 Z',
          svg: `
            <g class="paper-part">
              <!-- Chicken Legs -->
              <path d="M180,236 L180,276 M180,276 L160,282 M180,276 L180,286 M180,276 L196,282" stroke="#FF8C1A" stroke-width="9" stroke-linecap="round"/>
              <path d="M226,236 L226,276 M226,276 L208,282 M226,276 L226,286 M226,276 L244,282" stroke="#FF9F2E" stroke-width="9" stroke-linecap="round"/>
              <!-- Plump White-Cream Body -->
              <path d="M124,166 C126,136 248,136 280,174 C294,212 262,250 206,250 C152,250 122,216 124,166 Z" fill="#FFFDF5"/>
              <!-- Warm Paper Fold Belly -->
              <path d="M132,198 L280,194 C272,232 246,250 206,250 C162,250 138,228 132,198 Z" fill="#F2E2C4" opacity="0.65"/>
              <!-- Scalloped Collar Trim -->
              <path d="M128,158 Q144,174 160,158 Q176,174 192,158" fill="none" stroke="#FFCC4D" stroke-width="7" stroke-linecap="round"/>
            </g>`
        },
        {
          id: 'ayam-tail',
          label: 'Sayap & Ekor',
          z: 2,
          bbox: [190, 82, 168, 152],
          outlinePath: 'M200,176 C224,158 258,162 270,176 C284,120 318,86 346,102 C358,134 344,186 306,204 C276,226 218,232 198,204 Z',
          svg: `
            <g class="paper-part">
              <!-- Multi-Layered Papercraft Tail Feathers -->
              <path d="M266,184 C272,118 308,82 328,96 C336,126 312,170 282,192 Z" fill="#FF4D5E"/>
              <path d="M276,192 C294,132 332,102 350,118 C354,148 326,184 290,200 Z" fill="#FF9824"/>
              <path d="M282,202 C308,158 344,142 354,160 C350,186 318,208 286,210 Z" fill="#29C76F"/>
              <!-- Layered Folded Wing -->
              <path d="M196,178 C222,158 272,166 276,196 C278,222 230,232 200,214 C188,204 188,186 196,178 Z" fill="#FFE082"/>
              <path d="M206,192 Q238,190 260,202" fill="none" stroke="#E5A924" stroke-width="4.5" stroke-linecap="round"/>
              <path d="M206,208 Q232,210 250,216" fill="none" stroke="#E5A924" stroke-width="4.5" stroke-linecap="round"/>
            </g>`
        },
        {
          id: 'ayam-head',
          label: 'Kepala',
          z: 3,
          bbox: [66, 44, 128, 138],
          outlinePath: 'M100,72 C110,46 156,48 164,74 C182,88 184,136 168,170 L114,170 C106,146 98,136 74,124 C74,108 92,104 100,98 Z',
          svg: `
            <g class="paper-part">
              <!-- Red Comb (Jengger) -->
              <path d="M110,82 C104,54 126,48 134,68 C142,46 164,52 162,76 C174,64 184,78 168,94 Z" fill="#FF3B4E"/>
              <!-- Beak -->
              <polygon points="104,110 70,122 104,134" fill="#FFB81C"/>
              <polygon points="104,122 70,122 104,134" fill="#E68A00" opacity="0.5"/>
              <!-- Wattle -->
              <ellipse cx="106" cy="144" rx="11" ry="15" fill="#FF3B4E"/>
              <!-- Head & Neck -->
              <path d="M102,114 C102,82 128,72 152,78 C176,84 184,122 178,168 L116,168 C114,144 102,134 102,114 Z" fill="#FFFDF5"/>
              <path d="M144,76 C172,82 184,118 178,168 L144,168 Z" fill="#F2E4CB" opacity="0.4"/>
              <!-- Eye & Cheek -->
              <circle cx="126" cy="108" r="10.5" fill="#231D29"/>
              <circle cx="123" cy="104" r="4" fill="#FFFFFF"/>
              <ellipse cx="144" cy="126" rx="11" ry="7.5" fill="#FF82A9" opacity="0.65"/>
            </g>`
        }
      ]
    },

    /* ======================================================
       LEVEL 5: GAJAH (Hewan Darat — 3 Potongan)
    ====================================================== */
    {
      id: 'gajah',
      level: 5,
      name: 'Gajah',
      category: 'darat',
      categoryLabel: 'Hewan Darat',
      soundType: 'elephant',
      onomatopoeia: 'Preeet!',
      fact: 'Preeet! Gajah bertubuh besar dan punya belalai panjang untuk minum air!',
      narrationComplete: 'Horee! Ini Gajah! Preeet! Gajah bertubuh besar dan punya belalai panjang untuk minum air!',
      parts: [
        {
          id: 'gajah-body',
          label: 'Badan',
          z: 1,
          bbox: [152, 102, 206, 186],
          outlinePath: 'M162,126 C188,104 316,104 334,158 L334,278 L286,278 L286,232 L226,232 L226,278 L174,278 L166,222 Z',
          svg: `
            <g class="paper-part">
              <!-- Little Tail -->
              <path d="M328,170 Q352,186 346,216" fill="none" stroke="#4D9EFF" stroke-width="9" stroke-linecap="round"/>
              <ellipse cx="346" cy="220" rx="8" ry="12" fill="#2E7AE0"/>
              <!-- Back Legs -->
              <rect x="206" y="206" width="38" height="72" rx="16" fill="#4690F2"/>
              <rect x="294" y="206" width="38" height="72" rx="16" fill="#4690F2"/>
              <!-- Big Rounded Paper Body -->
              <rect x="158" y="108" width="176" height="128" rx="60" fill="#63B3FF"/>
              <path d="M162,174 L334,174 C334,212 308,236 274,236 L216,236 C182,236 162,210 162,174 Z" fill="#4B9BF0" opacity="0.45"/>
              <!-- Front Pillar Legs -->
              <rect x="174" y="204" width="44" height="78" rx="18" fill="#63B3FF"/>
              <rect x="272" y="204" width="44" height="78" rx="18" fill="#63B3FF"/>
              <!-- Cute White Paper Toenails -->
              <path d="M180,282 A8,8 0 0,1 194,282 M198,282 A8,8 0 0,1 212,282" fill="#FFFDF7"/>
              <path d="M278,282 A8,8 0 0,1 292,282 M296,282 A8,8 0 0,1 310,282" fill="#FFFDF7"/>
            </g>`
        },
        {
          id: 'gajah-head',
          label: 'Kepala & Belalai',
          z: 2,
          bbox: [44, 68, 160, 178],
          outlinePath: 'M88,92 C112,68 184,74 196,120 C200,158 176,184 136,184 C112,184 102,216 74,234 C50,242 46,216 62,198 C80,180 78,128 88,92 Z',
          svg: `
            <g class="paper-part">
              <!-- Raised Playful Trunk -->
              <path d="M98,150 C88,186 78,218 62,212 C52,208 54,194 64,196" fill="none" stroke="#63B3FF" stroke-width="28" stroke-linecap="round"/>
              <path d="M78,176 Q88,180 96,176 M70,194 Q80,198 86,192" fill="none" stroke="#3D8BE0" stroke-width="3.5" stroke-linecap="round"/>
              <!-- Ivory Tusk -->
              <path d="M108,162 C92,184 72,184 68,172 C80,170 92,162 100,150 Z" fill="#FFFDF5"/>
              <!-- Main Elephant Head -->
              <circle cx="144" cy="128" r="56" fill="#70BCFF"/>
              <path d="M144,72 A56,56 0 0,1 144,184 Z" fill="#52A1F5" opacity="0.32"/>
              <!-- Cute Hair Tuft -->
              <path d="M138,74 Q142,56 150,72 Q158,58 160,76" fill="none" stroke="#4D9EFF" stroke-width="6" stroke-linecap="round"/>
              <!-- Big Friendly Eye & Cheek -->
              <circle cx="118" cy="118" r="11" fill="#231D29"/>
              <circle cx="115" cy="114" r="4" fill="#FFFFFF"/>
              <ellipse cx="126" cy="142" rx="12" ry="8" fill="#FF87B2" opacity="0.62"/>
            </g>`
        },
        {
          id: 'gajah-ear',
          label: 'Telinga',
          z: 3,
          bbox: [142, 74, 96, 126],
          outlinePath: 'M152,110 C158,78 214,74 228,116 C236,154 214,194 182,190 C154,186 146,144 152,110 Z',
          svg: `
            <g class="paper-part">
              <!-- Outer Papercraft Ear -->
              <path d="M154,114 C158,76 218,74 230,118 C238,158 216,194 182,190 C156,186 148,148 154,114 Z" fill="#52A4FA"/>
              <!-- Inner Pink Paper Cutout -->
              <path d="M168,120 C172,96 208,96 216,124 C220,150 206,174 184,172 C168,170 164,142 168,120 Z" fill="#FFA6C9"/>
              <!-- Paper Fold Crease -->
              <path d="M174,116 Q192,134 182,164" fill="none" stroke="#E87DA8" stroke-width="3.5" stroke-linecap="round" opacity="0.5"/>
            </g>`
        }
      ]
    },

    /* ======================================================
       LEVEL 6: KURA-KURA (Hewan Laut — 3 Potongan)
    ====================================================== */
    {
      id: 'kurakura',
      level: 6,
      name: 'Kura-kura',
      category: 'laut',
      categoryLabel: 'Hewan Laut',
      soundType: 'turtle',
      onomatopoeia: 'Plung plung!',
      fact: 'Plung plung! Kura-kura punya tempurung keras sebagai rumah pelindungnya!',
      narrationComplete: 'Horee! Ini Kura-kura! Plung plung! Kura-kura punya tempurung keras sebagai rumah pelindungnya!',
      parts: [
        {
          id: 'kura-feet',
          label: 'Kaki & Perut',
          z: 1,
          bbox: [108, 184, 240, 100],
          outlinePath: 'M116,196 L312,196 L342,206 L314,228 L302,276 L262,276 L252,232 L182,232 L172,276 L132,276 L124,226 Z',
          svg: `
            <g class="paper-part">
              <!-- Pointy Tail -->
              <polygon points="304,202 346,208 308,226" fill="#6EDB44"/>
              <!-- Chunky Legs / Flippers -->
              <rect x="132" y="212" width="42" height="66" rx="18" fill="#6EDB44"/>
              <rect x="262" y="212" width="42" height="66" rx="18" fill="#6EDB44"/>
              <rect x="164" y="218" width="32" height="54" rx="14" fill="#52BD2B"/>
              <rect x="240" y="218" width="32" height="54" rx="14" fill="#52BD2B"/>
              <!-- Warm Yellow Underbelly Rim -->
              <rect x="116" y="194" width="204" height="36" rx="18" fill="#FFE052"/>
              <rect x="122" y="212" width="192" height="16" rx="8" fill="#F0B924" opacity="0.5"/>
            </g>`
        },
        {
          id: 'kura-shell',
          label: 'Tempurung',
          z: 2,
          bbox: [106, 68, 224, 146],
          outlinePath: 'M114,204 C114,110 166,74 218,74 C270,74 322,110 322,204 Z',
          svg: `
            <g class="paper-part">
              <!-- Main Emerald Dome Shell -->
              <path d="M114,202 C114,106 168,74 218,74 C268,74 322,106 322,202 Z" fill="#1EB854"/>
              <!-- Fold Shading Right Side -->
              <path d="M218,74 C268,74 322,106 322,202 L218,202 Z" fill="#13943F" opacity="0.35"/>
              <!-- Papercraft Hexagonal Shell Tiles -->
              <polygon points="218,92 248,110 248,144 218,162 188,144 188,110" fill="#7BF054"/>
              <polygon points="154,124 180,138 180,174 154,186 132,172 132,138" fill="#46D660"/>
              <polygon points="282,124 304,138 304,172 282,186 256,174 256,138" fill="#46D660"/>
              <polygon points="218,168 250,178 250,196 186,196 186,178" fill="#FFE052" opacity="0.88"/>
              <!-- Shell Rim Lip -->
              <rect x="108" y="190" width="220" height="20" rx="10" fill="#158F40"/>
            </g>`
        },
        {
          id: 'kura-head',
          label: 'Kepala',
          z: 3,
          bbox: [44, 106, 108, 114],
          outlinePath: 'M52,146 C52,116 96,108 118,128 C130,142 128,176 144,196 L112,212 C94,198 92,178 76,176 C56,174 52,162 52,146 Z',
          svg: `
            <g class="paper-part">
              <!-- Curved Neck -->
              <path d="M90,158 C96,192 114,204 140,198" fill="none" stroke="#6EDB44" stroke-width="32" stroke-linecap="round"/>
              <!-- Cute Head -->
              <circle cx="88" cy="146" r="38" fill="#7BE84F"/>
              <path d="M88,108 A38,38 0 0,1 88,184 Z" fill="#5CC932" opacity="0.28"/>
              <!-- Shiny Eye & Smile -->
              <circle cx="76" cy="138" r="10" fill="#231D29"/>
              <circle cx="73" cy="134" r="3.8" fill="#FFFFFF"/>
              <ellipse cx="92" cy="154" rx="10" ry="6.5" fill="#FF7EA5" opacity="0.65"/>
              <path d="M56,156 Q70,170 84,160" fill="none" stroke="#287314" stroke-width="4.5" stroke-linecap="round"/>
            </g>`
        }
      ]
    },

    /* ======================================================
       LEVEL 7: SINGA (Hewan Darat — 4 Potongan)
    ====================================================== */
    {
      id: 'singa',
      level: 7,
      name: 'Singa',
      category: 'darat',
      categoryLabel: 'Hewan Darat',
      soundType: 'lion',
      onomatopoeia: 'Roaarr!',
      fact: 'Roaarr! Singa punya rambut lebat seperti mahkota dan dikenal sebagai raja hutan!',
      narrationComplete: 'Horee! Ini Singa! Roaarr! Singa punya rambut lebat seperti mahkota dan dikenal sebagai raja hutan!',
      parts: [
        {
          id: 'singa-body',
          label: 'Badan',
          z: 1,
          bbox: [158, 140, 174, 146],
          outlinePath: 'M166,154 L302,154 C324,154 328,224 308,238 L302,278 L270,278 L266,242 L214,242 L210,278 L174,278 L166,220 Z',
          svg: `
            <g class="paper-part">
              <!-- Back Legs -->
              <rect x="206" y="218" width="28" height="60" rx="12" fill="#E69B1E"/>
              <rect x="284" y="218" width="28" height="60" rx="12" fill="#E69B1E"/>
              <!-- Golden Lion Body -->
              <rect x="166" y="148" width="154" height="94" rx="44" fill="#FFB82E"/>
              <path d="M172,196 L318,196 C316,226 296,242 272,242 L212,242 C186,242 172,222 172,196 Z" fill="#F09E14" opacity="0.45"/>
              <!-- Cream Belly Patch -->
              <ellipse cx="242" cy="222" rx="44" ry="18" fill="#FFF0B8"/>
              <!-- Front Legs & Paws -->
              <rect x="176" y="216" width="32" height="64" rx="14" fill="#FFB82E"/>
              <rect x="266" y="216" width="32" height="64" rx="14" fill="#FFB82E"/>
              <ellipse cx="192" cy="276" rx="18" ry="10" fill="#FFE08A"/>
              <ellipse cx="282" cy="276" rx="18" ry="10" fill="#FFE08A"/>
            </g>`
        },
        {
          id: 'singa-tail',
          label: 'Ekor',
          z: 2,
          bbox: [302, 114, 72, 110],
          outlinePath: 'M310,186 C344,186 352,158 348,136 C362,126 368,144 362,164 C354,192 332,208 310,206 Z',
          svg: `
            <g class="paper-part">
              <path d="M312,192 C346,192 356,166 346,144" fill="none" stroke="#F5A623" stroke-width="11" stroke-linecap="round"/>
              <!-- Paper Leaf Tuft -->
              <path d="M346,118 C366,126 368,150 348,156 C330,152 330,128 346,118 Z" fill="#D94E1F"/>
              <path d="M346,118 C356,128 356,146 348,156" fill="none" stroke="#B3340B" stroke-width="3" opacity="0.5"/>
            </g>`
        },
        {
          id: 'singa-mane',
          label: 'Surai',
          z: 3,
          bbox: [56, 44, 180, 180],
          outlinePath: 'M146,50 L166,68 L194,62 L202,88 L228,100 L220,126 L232,152 L212,172 L208,200 L180,202 L162,220 L138,210 L112,218 L96,196 L70,192 L72,164 L58,142 L74,120 L68,94 L94,84 L106,60 L132,68 Z',
          svg: `
            <g class="paper-part">
              <!-- Outer Terracotta Paper Starburst Mane -->
              <polygon points="146,48 166,68 194,60 202,88 228,98 220,126 232,152 212,172 208,200 180,202 162,220 138,210 112,218 96,196 70,192 72,164 58,142 74,120 68,94 94,84 106,60 132,68" fill="#E6531C"/>
              <!-- Inner Bright Orange Paper Mane Ring -->
              <circle cx="146" cy="134" r="68" fill="#FF7B1C"/>
              <path d="M146,66 A68,68 0 0,1 146,202 Z" fill="#E6620C" opacity="0.32"/>
            </g>`
        },
        {
          id: 'singa-face',
          label: 'Wajah',
          z: 4,
          bbox: [88, 74, 116, 116],
          outlinePath: 'M100,98 C100,76 192,76 192,98 C200,124 196,184 146,184 C96,184 92,124 100,98 Z',
          svg: `
            <g class="paper-part">
              <!-- Round Lion Ears -->
              <circle cx="106" cy="94" r="16" fill="#FFB82E"/>
              <circle cx="106" cy="94" r="9" fill="#FF8DA6"/>
              <circle cx="186" cy="94" r="16" fill="#FFB82E"/>
              <circle cx="186" cy="94" r="9" fill="#FF8DA6"/>
              <!-- Main Face Disc -->
              <circle cx="146" cy="134" r="50" fill="#FFD147"/>
              <path d="M146,84 A50,50 0 0,1 146,184 Z" fill="#F5BA24" opacity="0.28"/>
              <!-- Cute Muzzle -->
              <ellipse cx="146" cy="152" rx="28" ry="20" fill="#FFF4C9"/>
              <!-- Eyes -->
              <circle cx="126" cy="124" r="9.5" fill="#231D29"/>
              <circle cx="123" cy="120" r="3.5" fill="#FFFFFF"/>
              <circle cx="166" cy="124" r="9.5" fill="#231D29"/>
              <circle cx="163" cy="120" r="3.5" fill="#FFFFFF"/>
              <!-- Heart Nose & Happy Smile -->
              <polygon points="136,142 156,142 146,154" fill="#8C3614"/>
              <path d="M146,154 L146,162 M132,160 Q146,172 160,160" fill="none" stroke="#8C3614" stroke-width="4" stroke-linecap="round"/>
              <!-- Whiskers -->
              <path d="M104,148 L122,150 M104,158 L122,156 M170,150 L188,148 M170,156 L188,158" stroke="#9C4D1E" stroke-width="3" stroke-linecap="round"/>
            </g>`
        }
      ]
    },

    /* ======================================================
       LEVEL 8: BURUNG HANTU (Hewan Burung — 4 Potongan)
    ====================================================== */
    {
      id: 'burunghantu',
      level: 8,
      name: 'Burung Hantu',
      category: 'burung',
      categoryLabel: 'Hewan Burung',
      soundType: 'owl',
      onomatopoeia: 'Huu huu!',
      fact: 'Huu huu! Burung hantu bermata besar dan suka terbang di malam hari!',
      narrationComplete: 'Horee! Ini Burung Hantu! Huu huu! Burung hantu bermata besar dan suka terbang di malam hari!',
      parts: [
        {
          id: 'owl-body',
          label: 'Badan',
          z: 1,
          bbox: [128, 134, 144, 156],
          outlinePath: 'M136,146 L264,146 C272,216 248,266 200,266 C152,266 128,216 136,146 Z',
          svg: `
            <g class="paper-part">
              <!-- Yellow Feet -->
              <path d="M172,254 L164,280 M172,254 L174,282 M172,254 L184,280" stroke="#FFB81C" stroke-width="9" stroke-linecap="round"/>
              <path d="M228,254 L216,280 M228,254 L226,282 M228,254 L236,280" stroke="#FFB81C" stroke-width="9" stroke-linecap="round"/>
              <!-- Plum Purple Body -->
              <ellipse cx="200" cy="204" rx="66" ry="64" fill="#8C4CE8"/>
              <path d="M200,140 A66,64 0 0,1 200,268 Z" fill="#7032CC" opacity="0.3"/>
              <!-- Cream Belly Oval -->
              <ellipse cx="200" cy="212" rx="46" ry="44" fill="#FFF2D6"/>
              <!-- Scalloped Paper Feather Pattern -->
              <path d="M172,196 Q184,208 196,196 Q208,208 220,196" fill="none" stroke="#E0A94F" stroke-width="5" stroke-linecap="round"/>
              <path d="M168,216 Q180,228 192,216 Q204,228 216,216 Q228,228 234,218" fill="none" stroke="#E0A94F" stroke-width="5" stroke-linecap="round"/>
              <path d="M180,236 Q192,248 204,236 Q216,248 224,236" fill="none" stroke="#E0A94F" stroke-width="5" stroke-linecap="round"/>
            </g>`
        },
        {
          id: 'owl-wing-l',
          label: 'Sayap Kiri',
          z: 2,
          bbox: [74, 140, 82, 120],
          outlinePath: 'M144,152 C104,148 76,184 86,232 C100,256 136,248 148,220 Z',
          svg: `
            <g class="paper-part">
              <path d="M146,150 C102,148 74,186 86,234 C100,258 138,248 150,218 Z" fill="#FF5CA8"/>
              <path d="M138,168 C108,168 92,194 98,224 C108,240 132,232 140,212 Z" fill="#A65CFF"/>
            </g>`
        },
        {
          id: 'owl-wing-r',
          label: 'Sayap Kanan',
          z: 2,
          bbox: [244, 140, 82, 120],
          outlinePath: 'M256,152 C296,148 324,184 314,232 C300,256 264,248 252,220 Z',
          svg: `
            <g class="paper-part">
              <path d="M254,150 C298,148 326,186 314,234 C300,258 262,248 250,218 Z" fill="#FF5CA8"/>
              <path d="M262,168 C292,168 308,194 302,224 C292,240 268,232 260,212 Z" fill="#A65CFF"/>
            </g>`
        },
        {
          id: 'owl-head',
          label: 'Kepala',
          z: 3,
          bbox: [114, 40, 172, 132],
          outlinePath: 'M132,48 L164,70 L236,70 L268,48 L272,118 C272,152 240,168 200,168 C160,168 128,152 128,118 Z',
          svg: `
            <g class="paper-part">
              <!-- Pointed Ear Tufts -->
              <polygon points="128,96 130,46 172,72" fill="#7032CC"/>
              <polygon points="272,96 270,46 228,72" fill="#7032CC"/>
              <!-- Main Head -->
              <ellipse cx="200" cy="114" rx="74" ry="54" fill="#9D5CFF"/>
              <path d="M200,60 A74,54 0 0,1 200,168 Z" fill="#813FE6" opacity="0.28"/>
              <!-- Big Iconic Owl Eye Spectacles -->
              <circle cx="170" cy="114" r="30" fill="#FFFDF7"/>
              <circle cx="230" cy="114" r="30" fill="#FFFDF7"/>
              <circle cx="172" cy="114" r="18" fill="#FFD230"/>
              <circle cx="228" cy="114" r="18" fill="#FFD230"/>
              <circle cx="172" cy="114" r="11" fill="#231D29"/>
              <circle cx="228" cy="114" r="11" fill="#231D29"/>
              <circle cx="168" cy="109" r="4.5" fill="#FFFFFF"/>
              <circle cx="224" cy="109" r="4.5" fill="#FFFFFF"/>
              <!-- Golden Diamond Beak -->
              <polygon points="200,122 214,138 200,154 186,138" fill="#FF981A"/>
              <polygon points="200,122 214,138 200,154" fill="#E07500" opacity="0.4"/>
            </g>`
        }
      ]
    },

    /* ======================================================
       LEVEL 9: PAUS (Hewan Laut — 4 Potongan)
    ====================================================== */
    {
      id: 'paus',
      level: 9,
      name: 'Paus',
      category: 'laut',
      categoryLabel: 'Hewan Laut',
      soundType: 'whale',
      onomatopoeia: 'Wuuush!',
      fact: 'Wuuush! Paus adalah hewan laut raksasa yang menyemburkan air dari atas kepalanya!',
      narrationComplete: 'Horee! Ini Paus! Wuuush! Paus adalah hewan laut raksasa yang menyemburkan air dari atas kepalanya!',
      parts: [
        {
          id: 'paus-tail',
          label: 'Ekor',
          z: 1,
          bbox: [262, 118, 112, 134],
          outlinePath: 'M270,192 C298,190 314,174 322,158 C306,130 330,118 352,140 C366,124 374,148 350,174 C336,210 304,238 270,234 Z',
          svg: `
            <g class="paper-part">
              <!-- Curved Tail Stem -->
              <path d="M268,214 C308,214 328,192 332,162" fill="none" stroke="#1E88FF" stroke-width="32" stroke-linecap="round"/>
              <!-- Bifurcated Tail Flukes -->
              <path d="M332,166 C306,154 294,126 318,122 C336,124 342,144 338,162 Z" fill="#1570E0"/>
              <path d="M332,166 C354,146 376,144 366,168 C358,184 340,180 332,166 Z" fill="#299CFF"/>
            </g>`
        },
        {
          id: 'paus-belly',
          label: 'Perut',
          z: 2,
          bbox: [64, 180, 224, 92],
          outlinePath: 'M74,192 L280,192 C274,238 228,262 168,262 C110,262 76,232 74,192 Z',
          svg: `
            <g class="paper-part">
              <!-- Cream Striped Whale Belly -->
              <path d="M72,188 L280,188 C274,238 226,262 168,262 C112,262 74,230 72,188 Z" fill="#E3F6FF"/>
              <!-- Pleated Paper Belly Grooves -->
              <path d="M108,192 Q112,232 130,254 M140,192 Q144,236 156,260 M172,192 Q176,236 184,260 M204,192 Q206,232 212,254" fill="none" stroke="#99D8FF" stroke-width="5" stroke-linecap="round"/>
              <!-- Cute Front Flipper -->
              <path d="M180,214 C216,214 234,244 214,264 C194,268 172,244 180,214 Z" fill="#1570E0"/>
            </g>`
        },
        {
          id: 'paus-back',
          label: 'Punggung',
          z: 3,
          bbox: [154, 102, 146, 114],
          outlinePath: 'M162,108 C228,108 286,144 290,206 L162,206 Z',
          svg: `
            <g class="paper-part">
              <path d="M160,108 C228,108 286,144 290,204 L160,204 Z" fill="#2192FF"/>
              <!-- Fold Highlight -->
              <path d="M174,124 C218,124 256,144 270,176" fill="none" stroke="#6EC4FF" stroke-width="8" stroke-linecap="round" opacity="0.6"/>
            </g>`
        },
        {
          id: 'paus-head',
          label: 'Kepala & Air',
          z: 4,
          bbox: [44, 34, 142, 186],
          outlinePath: 'M52,174 C52,118 104,104 176,106 L176,208 L70,208 C54,202 52,188 52,174 Z',
          svg: `
            <g class="paper-part">
              <!-- Playful Papercraft Water Spout -->
              <path d="M126,110 C124,78 106,52 84,56 C76,58 78,72 90,72" fill="none" stroke="#7AE8FF" stroke-width="11" stroke-linecap="round"/>
              <path d="M128,110 C130,76 150,48 170,56 C178,60 174,72 162,72" fill="none" stroke="#7AE8FF" stroke-width="11" stroke-linecap="round"/>
              <circle cx="80" cy="44" r="6" fill="#C4F7FF"/>
              <circle cx="176" cy="44" r="6" fill="#C4F7FF"/>
              <circle cx="128" cy="42" r="7" fill="#99EEFF"/>
              <!-- Whale Front Head -->
              <path d="M52,176 C52,118 102,106 176,108 L176,204 L68,204 C56,200 52,190 52,176 Z" fill="#2CA0FF"/>
              <!-- Big Friendly Eye -->
              <circle cx="104" cy="158" r="12" fill="#231D29"/>
              <circle cx="100" cy="154" r="4.5" fill="#FFFFFF"/>
              <!-- Rosy Cheek & Wide Happy Smile -->
              <ellipse cx="124" cy="176" rx="12" ry="7.5" fill="#FF85B3" opacity="0.65"/>
              <path d="M56,192 Q92,208 136,194" fill="none" stroke="#0C4A94" stroke-width="5" stroke-linecap="round"/>
            </g>`
        }
      ]
    },

    /* ======================================================
       LEVEL 10: JERAPAH (Hewan Darat — 5 Potongan)
    ====================================================== */
    {
      id: 'jerapah',
      level: 10,
      name: 'Jerapah',
      category: 'darat',
      categoryLabel: 'Hewan Darat',
      soundType: 'giraffe',
      onomatopoeia: 'Hummm!',
      fact: 'Hummm! Jerapah punya leher sangat panjang untuk makan daun di pucuk pohon!',
      narrationComplete: 'Horee! Ini Jerapah! Hummm! Jerapah punya leher sangat panjang untuk makan daun di pucuk pohon!',
      parts: [
        {
          id: 'jerapah-legs-back',
          label: 'Kaki Belakang',
          z: 1,
          bbox: [242, 184, 90, 114],
          outlinePath: 'M252,198 L302,198 L306,290 L282,290 L276,236 L270,290 L248,290 Z',
          svg: `
            <g class="paper-part">
              <!-- Tufted Tail -->
              <path d="M294,196 Q324,206 320,236" fill="none" stroke="#FFB824" stroke-width="8" stroke-linecap="round"/>
              <ellipse cx="320" cy="242" rx="7" ry="11" fill="#8C4818"/>
              <!-- Back Tall Legs -->
              <rect x="252" y="198" width="22" height="90" rx="9" fill="#F0A818"/>
              <rect x="252" y="274" width="22" height="16" rx="5" fill="#6E3510"/>
              <rect x="280" y="198" width="24" height="92" rx="10" fill="#FFD13B"/>
              <rect x="280" y="276" width="24" height="16" rx="5" fill="#6E3510"/>
            </g>`
        },
        {
          id: 'jerapah-legs-front',
          label: 'Kaki Depan',
          z: 1,
          bbox: [152, 192, 68, 106],
          outlinePath: 'M158,198 L212,198 L212,290 L188,290 L184,236 L178,290 L158,290 Z',
          svg: `
            <g class="paper-part">
              <!-- Front Tall Legs -->
              <rect x="184" y="198" width="22" height="90" rx="9" fill="#F0A818"/>
              <rect x="184" y="274" width="22" height="16" rx="5" fill="#6E3510"/>
              <rect x="158" y="198" width="24" height="92" rx="10" fill="#FFD13B"/>
              <rect x="158" y="276" width="24" height="16" rx="5" fill="#6E3510"/>
            </g>`
        },
        {
          id: 'jerapah-body',
          label: 'Badan',
          z: 2,
          bbox: [148, 138, 168, 88],
          outlinePath: 'M154,154 C166,142 288,144 306,166 C316,198 296,220 264,220 L182,220 C156,220 148,188 154,154 Z',
          svg: `
            <g class="paper-part">
              <!-- Sunny Yellow Body -->
              <rect x="154" y="144" width="154" height="74" rx="36" fill="#FFD43B"/>
              <path d="M158,184 L306,184 C304,206 286,218 266,218 L190,218 C168,218 158,204 158,184 Z" fill="#F2B418" opacity="0.42"/>
              <!-- Geometric Papercraft Spots -->
              <rect x="184" y="156" width="26" height="22" rx="9" fill="#C9641C"/>
              <rect x="228" y="152" width="30" height="24" rx="10" fill="#C9641C"/>
              <rect x="268" y="168" width="24" height="22" rx="8" fill="#C9641C"/>
              <rect x="210" y="186" width="24" height="18" rx="7" fill="#C9641C"/>
            </g>`
        },
        {
          id: 'jerapah-neck',
          label: 'Leher Panjang',
          z: 3,
          bbox: [118, 66, 76, 126],
          outlinePath: 'M126,72 L162,72 L188,182 L148,184 Z',
          svg: `
            <g class="paper-part">
              <!-- Zigzag Orange Paper Mane -->
              <polygon points="158,74 176,84 162,96 180,108 166,120 184,132 170,144 188,156 172,166 156,166" fill="#D9681A"/>
              <!-- Long Giraffe Neck -->
              <polygon points="128,72 160,72 184,182 146,184" fill="#FFD43B"/>
              <!-- Neck Spots -->
              <rect x="138" y="92" width="18" height="16" rx="6" fill="#C9641C"/>
              <rect x="150" y="120" width="20" height="18" rx="7" fill="#C9641C"/>
              <rect x="148" y="148" width="20" height="16" rx="6" fill="#C9641C"/>
            </g>`
        },
        {
          id: 'jerapah-head',
          label: 'Kepala',
          z: 4,
          bbox: [64, 22, 114, 80],
          outlinePath: 'M70,66 C74,48 112,42 128,28 L158,28 C166,46 174,56 164,82 L94,90 C74,90 66,80 70,66 Z',
          svg: `
            <g class="paper-part">
              <!-- Cute Pom-Pom Ossicones (Horns) -->
              <line x1="126" y1="50" x2="120" y2="30" stroke="#F0A818" stroke-width="7" stroke-linecap="round"/>
              <circle cx="120" cy="28" r="8" fill="#8C4818"/>
              <line x1="144" y1="50" x2="148" y2="30" stroke="#F0A818" stroke-width="7" stroke-linecap="round"/>
              <circle cx="148" cy="28" r="8" fill="#8C4818"/>
              <!-- Leafy Paper Ear -->
              <ellipse cx="160" cy="54" rx="16" ry="9" transform="rotate(-14 160 54)" fill="#FFD43B"/>
              <ellipse cx="160" cy="54" rx="9" ry="4.5" transform="rotate(-14 160 54)" fill="#FF9AB8"/>
              <!-- Head & Tan Muzzle -->
              <rect x="96" y="44" width="66" height="48" rx="24" fill="#FFD43B"/>
              <rect x="68" y="54" width="52" height="36" rx="18" fill="#FFE8A3"/>
              <!-- Eye, Cheek & Happy Smile -->
              <circle cx="122" cy="64" r="8.5" fill="#231D29"/>
              <circle cx="120" cy="61" r="3" fill="#FFFFFF"/>
              <ellipse cx="134" cy="76" rx="8.5" ry="5.5" fill="#FF85A9" opacity="0.65"/>
              <circle cx="82" cy="68" r="3.5" fill="#8C4818"/>
              <path d="M74,80 Q86,88 98,80" fill="none" stroke="#8C4818" stroke-width="3.5" stroke-linecap="round"/>
            </g>`
        }
      ]
    }
  ];

  // Gabungkan 20 hewan tambahan (Karnivora, Omnivora, Herbivora, Amfibi -> Level 11-30)
  if (Array.isArray(window.EXTRA_ANIMALS)) {
    ANIMALS.push(...window.EXTRA_ANIMALS);
  }

  /* ==========================================================
     PAPERCRAFT HABITAT DIORAMA BACKDROPS (8 HABITAT)
  ========================================================== */
  const HABITATS = {
    ternak: `
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
        <circle cx="130" cy="110" r="64" fill="#FFE14D" stroke="#FFFDF5" stroke-width="8"/>
        <g fill="#FFFDF9" opacity="0.92">
          <rect x="260" y="75" width="150" height="46" rx="23"/>
          <circle cx="305" cy="72" r="32"/><circle cx="355" cy="78" r="26"/>
          <rect x="860" y="60" width="170" height="50" rx="25"/>
          <circle cx="910" cy="56" r="36"/><circle cx="965" cy="64" r="28"/>
        </g>
        <ellipse cx="260" cy="480" rx="420" ry="170" fill="#63E06D"/>
        <ellipse cx="940" cy="495" rx="460" ry="185" fill="#4AD45B"/>
        <g transform="translate(56, 300) scale(0.85)">
          <polygon points="60,10 125,65 125,145 -5,145 -5,65" fill="#FF4D5E" stroke="#FFFDF5" stroke-width="6"/>
          <rect x="38" y="88" width="44" height="57" rx="4" fill="#FFFDF5"/>
          <line x1="38" y1="88" x2="82" y2="145" stroke="#FF4D5E" stroke-width="5"/>
          <line x1="82" y1="88" x2="38" y2="145" stroke="#FF4D5E" stroke-width="5"/>
        </g>
        <ellipse cx="600" cy="660" rx="760" ry="180" fill="#2FC24E"/>
      </svg>`,
    darat: `
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
        <circle cx="1050" cy="115" r="72" fill="#FFF07A" stroke="#FFFDF5" stroke-width="8"/>
        <g fill="#FFFDF5" opacity="0.88">
          <rect x="160" y="70" width="160" height="44" rx="22"/>
          <circle cx="210" cy="66" r="30"/><circle cx="255" cy="72" r="24"/>
        </g>
        <ellipse cx="320" cy="490" rx="480" ry="170" fill="#89DE54"/>
        <ellipse cx="920" cy="510" rx="460" ry="175" fill="#68CC42"/>
        <g transform="translate(48, 250)">
          <rect x="44" y="110" width="24" height="110" rx="8" fill="#A66530"/>
          <circle cx="56" cy="84" r="56" fill="#29BD58" stroke="#FFFDF5" stroke-width="5"/>
          <circle cx="94" cy="104" r="38" fill="#46D66B"/>
        </g>
        <ellipse cx="600" cy="670" rx="780" ry="170" fill="#4AB835"/>
      </svg>`,
    laut: `
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
        <path d="M0,260 Q150,210 300,260 T600,260 T900,260 T1200,260 L1200,700 L0,700 Z" fill="#1794E6" opacity="0.55"/>
        <path d="M0,420 Q180,365 360,420 T720,420 T1080,420 T1200,420 L1200,700 L0,700 Z" fill="#0F6FC9" opacity="0.6"/>
        <g fill="#B8F4FF" opacity="0.55">
          <circle cx="110" cy="180" r="18"/><circle cx="145" cy="130" r="11"/>
          <circle cx="1070" cy="210" r="22"/><circle cx="1020" cy="150" r="13"/>
          <circle cx="620" cy="110" r="14"/>
        </g>
        <path d="M40,700 L40,560 Q40,520 75,545 Q105,515 115,570 L115,700 Z" fill="#FF6B8B" opacity="0.85"/>
        <path d="M1080,700 L1080,550 Q1115,510 1145,555 Q1175,525 1185,580 L1185,700 Z" fill="#FF9E3D" opacity="0.85"/>
        <ellipse cx="600" cy="710" rx="760" ry="120" fill="#FFE08A"/>
      </svg>`,
    burung: `
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
        <path d="M120,660 A480,480 0 0,1 1080,660" fill="none" stroke="#FF6B7B" stroke-width="28" opacity="0.45"/>
        <path d="M148,660 A452,452 0 0,1 1052,660" fill="none" stroke="#FFB83B" stroke-width="28" opacity="0.45"/>
        <path d="M176,660 A424,424 0 0,1 1024,660" fill="none" stroke="#FFE54D" stroke-width="28" opacity="0.45"/>
        <path d="M204,660 A396,396 0 0,1 996,660" fill="none" stroke="#4EE37D" stroke-width="28" opacity="0.45"/>
        <g fill="#FFFDF9" opacity="0.92">
          <rect x="70" y="120" width="180" height="54" rx="27"/>
          <circle cx="122" cy="116" r="38"/><circle cx="176" cy="124" r="30"/>
          <rect x="920" y="100" width="190" height="56" rx="28"/>
          <circle cx="976" cy="96" r="40"/><circle cx="1032" cy="106" r="32"/>
          <ellipse cx="200" cy="680" rx="280" ry="90"/>
          <ellipse cx="620" cy="700" rx="340" ry="100"/>
          <ellipse cx="1040" cy="680" rx="280" ry="90"/>
        </g>
      </svg>`,
    karnivora: `
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
        <circle cx="1020" cy="120" r="76" fill="#FFE066" stroke="#FFFDF5" stroke-width="8"/>
        <polygon points="80,480 280,210 490,480" fill="#E87A3E" opacity="0.55"/>
        <polygon points="680,490 920,190 1160,490" fill="#D9622B" opacity="0.5"/>
        <ellipse cx="320" cy="540" rx="500" ry="170" fill="#F29F3D"/>
        <ellipse cx="900" cy="560" rx="480" ry="170" fill="#E08224"/>
        <ellipse cx="600" cy="690" rx="780" ry="150" fill="#C96918"/>
      </svg>`,
    omnivora: `
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
        <circle cx="140" cy="110" r="64" fill="#FFF080" stroke="#FFFDF5" stroke-width="8"/>
        <g fill="#FFFDF9" opacity="0.88">
          <rect x="820" y="74" width="170" height="48" rx="24"/>
          <circle cx="870" cy="70" r="34"/><circle cx="924" cy="78" r="26"/>
        </g>
        <ellipse cx="280" cy="510" rx="450" ry="170" fill="#9E77F5"/>
        <ellipse cx="920" cy="520" rx="460" ry="175" fill="#7D54E0"/>
        <ellipse cx="600" cy="680" rx="780" ry="165" fill="#4DD176"/>
      </svg>`,
    herbivora: `
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
        <circle cx="150" cy="105" r="68" fill="#FFE65C" stroke="#FFFDF5" stroke-width="8"/>
        <g fill="#FFFDF9" opacity="0.92">
          <rect x="340" y="68" width="160" height="46" rx="23"/>
          <circle cx="388" cy="64" r="32"/><circle cx="438" cy="70" r="24"/>
          <rect x="880" y="80" width="160" height="46" rx="23"/>
          <circle cx="930" cy="76" r="30"/><circle cx="980" cy="82" r="24"/>
        </g>
        <ellipse cx="260" cy="500" rx="460" ry="175" fill="#6EE66E"/>
        <ellipse cx="940" cy="510" rx="460" ry="175" fill="#46D65B"/>
        <g transform="translate(1030, 250)">
          <rect x="44" y="110" width="24" height="110" rx="8" fill="#8C5427"/>
          <circle cx="56" cy="80" r="56" fill="#22B854" stroke="#FFFDF5" stroke-width="5"/>
        </g>
        <ellipse cx="600" cy="680" rx="780" ry="160" fill="#28B54A"/>
      </svg>`,
    amfibi: `
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
        <g fill="#FFFDF9" opacity="0.88">
          <rect x="140" y="70" width="160" height="46" rx="23"/>
          <circle cx="188" cy="66" r="32"/><circle cx="240" cy="72" r="24"/>
        </g>
        <!-- Layered Lily Pond & Reeds -->
        <ellipse cx="300" cy="490" rx="460" ry="170" fill="#32D6B8"/>
        <ellipse cx="900" cy="500" rx="480" ry="170" fill="#1EC2B8"/>
        <!-- Cute Paper Lily Pads -->
        <ellipse cx="140" cy="590" rx="86" ry="28" fill="#2FD46A" stroke="#FFFDF5" stroke-width="5"/>
        <ellipse cx="1050" cy="580" rx="92" ry="30" fill="#2FD46A" stroke="#FFFDF5" stroke-width="5"/>
        <circle cx="1065" cy="566" r="18" fill="#FF75B5"/>
        <ellipse cx="600" cy="690" rx="780" ry="140" fill="#18A4B8"/>
      </svg>`
  };

  /* ==========================================================
     10 PAPERCRAFT ACHIEVEMENT BADGES (MEDALI)
  ========================================================== */
  const BADGES = [
    {
      id: 'first-win',
      icon: '🌟',
      title: 'Pemula Hebat',
      desc: 'Selesaikan puzzle pertamamu!',
      check: (completedIds) => ({ done: completedIds.length >= 1, cur: Math.min(completedIds.length, 1), max: 1 })
    },
    {
      id: 'cat-ternak',
      icon: '🐄',
      title: 'Sahabat Peternakan',
      desc: 'Kumpulkan semua Hewan Ternak',
      check: (completedIds) => {
        const ids = ANIMALS.filter(a => a.category === 'ternak').map(a => a.id);
        const cur = ids.filter(id => completedIds.includes(id)).length;
        return { done: cur === ids.length, cur, max: ids.length };
      }
    },
    {
      id: 'cat-laut',
      icon: '🐟',
      title: 'Penjelajah Laut',
      desc: 'Kumpulkan semua Hewan Laut',
      check: (completedIds) => {
        const ids = ANIMALS.filter(a => a.category === 'laut').map(a => a.id);
        const cur = ids.filter(id => completedIds.includes(id)).length;
        return { done: cur === ids.length, cur, max: ids.length };
      }
    },
    {
      id: 'cat-darat',
      icon: '🦁',
      title: 'Petualang Darat',
      desc: 'Kumpulkan semua Hewan Darat',
      check: (completedIds) => {
        const ids = ANIMALS.filter(a => a.category === 'darat').map(a => a.id);
        const cur = ids.filter(id => completedIds.includes(id)).length;
        return { done: cur === ids.length, cur, max: ids.length };
      }
    },
    {
      id: 'cat-burung',
      icon: '🦉',
      title: 'Teman Burung',
      desc: 'Kumpulkan semua Hewan Burung',
      check: (completedIds) => {
        const ids = ANIMALS.filter(a => a.category === 'burung').map(a => a.id);
        const cur = ids.filter(id => completedIds.includes(id)).length;
        return { done: cur === ids.length, cur, max: ids.length };
      }
    },
    {
      id: 'cat-karnivora',
      icon: '🐯',
      title: 'Ahli Karnivora',
      desc: 'Kumpulkan semua Hewan Karnivora',
      check: (completedIds) => {
        const ids = ANIMALS.filter(a => a.category === 'karnivora').map(a => a.id);
        const cur = ids.filter(id => completedIds.includes(id)).length;
        return { done: cur === ids.length, cur, max: ids.length };
      }
    },
    {
      id: 'cat-omnivora',
      icon: '🐻',
      title: 'Sahabat Omnivora',
      desc: 'Kumpulkan semua Hewan Omnivora',
      check: (completedIds) => {
        const ids = ANIMALS.filter(a => a.category === 'omnivora').map(a => a.id);
        const cur = ids.filter(id => completedIds.includes(id)).length;
        return { done: cur === ids.length, cur, max: ids.length };
      }
    },
    {
      id: 'cat-herbivora',
      icon: '🐼',
      title: 'Pecinta Herbivora',
      desc: 'Kumpulkan semua Hewan Herbivora',
      check: (completedIds) => {
        const ids = ANIMALS.filter(a => a.category === 'herbivora').map(a => a.id);
        const cur = ids.filter(id => completedIds.includes(id)).length;
        return { done: cur === ids.length, cur, max: ids.length };
      }
    },
    {
      id: 'cat-amfibi',
      icon: '🐸',
      title: 'Penjelajah Amfibi',
      desc: 'Kumpulkan semua Hewan Amfibi',
      check: (completedIds) => {
        const ids = ANIMALS.filter(a => a.category === 'amfibi').map(a => a.id);
        const cur = ids.filter(id => completedIds.includes(id)).length;
        return { done: cur === ids.length, cur, max: ids.length };
      }
    },
    {
      id: 'master-all',
      icon: '👑',
      title: 'Juara Puzzle Hewan',
      desc: 'Selesaikan seluruh 30 level!',
      check: (completedIds) => ({ done: completedIds.length >= ANIMALS.length, cur: completedIds.length, max: ANIMALS.length })
    }
  ];

  /* ==========================================================
     STICKERS FOR ANIMAL ALBUM (BOUGHT WITH COINS)
  ========================================================== */
  const STICKERS = [
    { id: 'crown', emoji: '👑', cost: 5 },
    { id: 'bow', emoji: '🎀', cost: 5 },
    { id: 'glasses', emoji: '🕶️', cost: 5 },
    { id: 'balloon', emoji: '🎈', cost: 5 },
    { id: 'rainbow', emoji: '🌈', cost: 5 },
    { id: 'star', emoji: '✨', cost: 5 }
  ];

  /* ==========================================================
     3 TINGKAT KESULITAN & PENYESUAIAN LEVEL HEWAN (1–30)
     Lumayan (Standar): L4–L5 = 4 potong, L6–L7 = 5 potong,
                        L8 = 6 potong, L9–L10 = 8 potong
  ========================================================== */
  const DIFFICULTIES = {
    mudah: {
      id: 'mudah',
      label: 'Mudah Banget',
      shortLabel: 'Mudah',
      emoji: '🟢',
      desc: '2–5 potongan besar & panduan jelas',
      snapMult: 1.22,
      slotOpacity: 0.36,
      autoHintMs: 7000,
      coinBonus: 0,
      mpSpeedBonus: 30
    },
    lumayan: {
      id: 'lumayan',
      label: 'Lumayan',
      shortLabel: 'Lumayan',
      emoji: '🟡',
      desc: 'L4–5: 4, L6–7: 5, L8: 6, L9–10: 8 potong',
      snapMult: 1.0,
      slotOpacity: 0.22,
      autoHintMs: 10000,
      coinBonus: 5,
      mpSpeedBonus: 50
    },
    susah: {
      id: 'susah',
      label: 'Susah Banget',
      shortLabel: 'Susah',
      emoji: '🔴',
      desc: '6–15 potongan jigsaw menantang!',
      snapMult: 0.78,
      slotOpacity: 0.08,
      autoHintMs: 0,
      coinBonus: 12,
      mpSpeedBonus: 80
    }
  };

  const EASY_GROUPS = {
    ayam: [
      { id: 'ayam-easy-body', label: 'Badan & Sayap', partIds: ['ayam-body', 'ayam-tail'], z: 1 },
      { id: 'ayam-easy-head', label: 'Kepala', partIds: ['ayam-head'], z: 2 }
    ],
    gajah: [
      { id: 'gajah-easy-body', label: 'Badan', partIds: ['gajah-body'], z: 1 },
      { id: 'gajah-easy-head', label: 'Kepala & Telinga', partIds: ['gajah-head', 'gajah-ear'], z: 2 }
    ],
    singa: [
      { id: 'singa-easy-body', label: 'Badan', partIds: ['singa-body'], z: 1 },
      { id: 'singa-easy-tail', label: 'Ekor', partIds: ['singa-tail'], z: 2 },
      { id: 'singa-easy-head', label: 'Kepala & Surai', partIds: ['singa-mane', 'singa-face'], z: 3 }
    ],
    burunghantu: [
      { id: 'owl-easy-body', label: 'Badan', partIds: ['owl-body'], z: 1 },
      { id: 'owl-easy-wings', label: 'Sayap', partIds: ['owl-wing-l', 'owl-wing-r'], z: 2 },
      { id: 'owl-easy-head', label: 'Kepala', partIds: ['owl-head'], z: 3 }
    ],
    paus: [
      { id: 'paus-easy-tail', label: 'Ekor', partIds: ['paus-tail'], z: 1 },
      { id: 'paus-easy-belly', label: 'Perut', partIds: ['paus-belly'], z: 2 },
      { id: 'paus-easy-top', label: 'Kepala & Punggung', partIds: ['paus-back', 'paus-head'], z: 3 }
    ],
    jerapah: [
      { id: 'jerapah-easy-legs', label: 'Kaki', partIds: ['jerapah-legs-back', 'jerapah-legs-front'], z: 1 },
      { id: 'jerapah-easy-body', label: 'Badan', partIds: ['jerapah-body'], z: 2 },
      { id: 'jerapah-easy-top', label: 'Kepala & Leher', partIds: ['jerapah-neck', 'jerapah-head'], z: 3 }
    ]
  };

  function getPlanForLevel(level, difficultyId = 'lumayan') {
    if (difficultyId === 'mudah') {
      if (level <= 3) return { mode: 'anatomical' };               // 2 potong
      if (level <= 5) return { mode: 'anatomical' };               // 3 potong (Ayam, Gajah)
      if (level <= 8) return { mode: 'jigsaw', cols: 2, rows: 2 }; // 4 potong
      if (level <= 10) return { mode: 'jigsaw5' };                 // 5 potong
      if (level <= 15) return { mode: 'anatomical' };              // Karnivora: 2 potong
      if (level <= 20) return { mode: 'jigsaw', cols: 3, rows: 1 };// Omnivora: 3 potong
      if (level <= 25) return { mode: 'jigsaw', cols: 2, rows: 2 };// Herbivora: 4 potong
      return { mode: 'jigsaw5' };                                  // Amfibi: 5 potong
    }

    if (difficultyId === 'susah') {
      if (level <= 3) return { mode: 'jigsaw', cols: 3, rows: 2 }; // 6 potong
      if (level <= 5) return { mode: 'jigsaw', cols: 4, rows: 2 }; // 8 potong
      if (level <= 7) return { mode: 'jigsaw', cols: 3, rows: 3 }; // 9 potong
      if (level <= 10) return { mode: 'jigsaw', cols: 4, rows: 3 };// 12 potong
      if (level <= 15) return { mode: 'jigsaw', cols: 4, rows: 2 };// Karnivora: 8 potong
      if (level <= 20) return { mode: 'jigsaw', cols: 3, rows: 3 };// Omnivora: 9 potong
      if (level <= 25) return { mode: 'jigsaw', cols: 4, rows: 3 };// Herbivora: 12 potong
      return { mode: 'jigsaw', cols: 5, rows: 3 };                 // Amfibi: 15 potong
    }

    // Default: 'lumayan' — Mengikuti persis permintaan level user:
    // L1=2, L2–L3=3, L4–L5=4, L6–L7=5, L8=6, L9–L10=8, lalu bertahap 4->5->6->8 untuk L11–L30
    if (level === 1) return { mode: 'anatomical' };                // 2 potong
    if (level <= 3) return { mode: 'jigsaw', cols: 3, rows: 1 };   // 3 potong
    if (level <= 5) return { mode: 'jigsaw', cols: 2, rows: 2 };   // L4–L5 = 4 potong
    if (level <= 7) return { mode: 'jigsaw5' };                    // L6–L7 = 5 potong
    if (level === 8) return { mode: 'jigsaw', cols: 3, rows: 2 };  // L8 = 6 potong
    if (level <= 10) return { mode: 'jigsaw', cols: 4, rows: 2 };  // L9–L10 = 8 potong
    if (level <= 15) return { mode: 'jigsaw', cols: 2, rows: 2 };  // Karnivora (L11–15) = 4 potong
    if (level <= 20) return { mode: 'jigsaw5' };                   // Omnivora (L16–20) = 5 potong
    if (level <= 25) return { mode: 'jigsaw', cols: 3, rows: 2 };  // Herbivora (L21–25) = 6 potong
    return { mode: 'jigsaw', cols: 4, rows: 2 };                   // Amfibi (L26–30) = 8 potong
  }

  let uniqueClipCounter = 0;

  const TILE_TINTS = {
    ternak:    '#FFF7E0',
    laut:      '#E3F7FF',
    darat:     '#F4FCE3',
    burung:    '#F4ECFF',
    karnivora: '#FFF0E0',
    omnivora:  '#F3ECFF',
    herbivora: '#EAFCE6',
    amfibi:    '#E3FAF7'
  };

  function mergeBboxes(parts) {
    let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
    parts.forEach(p => {
      x1 = Math.min(x1, p.bbox[0]);
      y1 = Math.min(y1, p.bbox[1]);
      x2 = Math.max(x2, p.bbox[0] + p.bbox[2]);
      y2 = Math.max(y2, p.bbox[1] + p.bbox[3]);
    });
    return [x1, y1, x2 - x1, y2 - y1];
  }

  function buildEasyGroupPieces(animal) {
    const groups = EASY_GROUPS[animal.id];
    if (!groups) return animal.parts.map(p => ({ ...p, isJigsaw: false }));
    return groups.map(g => {
      const subParts = g.partIds
        .map(pid => animal.parts.find(p => p.id === pid))
        .filter(Boolean)
        .sort((a, b) => a.z - b.z);
      return {
        id: g.id,
        label: g.label,
        z: g.z,
        bbox: mergeBboxes(subParts),
        outlinePath: subParts.map(p => p.outlinePath).join(' '),
        svg: subParts.map(p => p.svg).join(''),
        isJigsaw: false
      };
    });
  }

  /* Interlocking Papercraft Jigsaw Edge Helper */
  function jigsawEdge(x1, y1, x2, y2, dir) {
    if (dir === 0) return `L ${x2.toFixed(1)},${y2.toFixed(1)}`;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const ux = dx / len;
    const uy = dy / len;
    const nx = uy * dir;
    const ny = -ux * dir;
    const tab = Math.min(len * 0.22, 18);

    const p = (t, n) => `${(x1 + dx * t + nx * n).toFixed(1)},${(y1 + dy * t + ny * n).toFixed(1)}`;
    return [
      `L ${p(0.35, 0)}`,
      `C ${p(0.37, -tab * 0.2)} ${p(0.28, tab * 0.95)} ${p(0.5, tab)}`,
      `C ${p(0.72, tab * 0.95)} ${p(0.63, -tab * 0.2)} ${p(0.65, 0)}`,
      `L ${x2.toFixed(1)},${y2.toFixed(1)}`
    ].join(' ');
  }

  /* Special Balanced 5-Piece Jigsaw (2 wide pieces on top + 3 pieces on bottom) */
  function buildJigsaw5Pieces(animal) {
    const X0 = 32, Y0 = 16, W = 348, H = 288;
    const midY = Y0 + H / 2; // 160
    const padTab = 26;

    const sortedAnimalParts = [...animal.parts].sort((a, b) => a.z - b.z);
    const fullAnimalInner = sortedAnimalParts.map(p => p.svg).join('');
    const bgTint = TILE_TINTS[animal.category] || '#FFF9EB';

    const topSign = animal.level % 2 === 0 ? 1 : -1;
    const botSign1 = animal.level % 2 === 0 ? -1 : 1;
    const botSign2 = -botSign1;

    const specs = [
      // Top row: 2 wide pieces
      { x1: X0, y1: Y0, x2: X0 + W / 2, y2: midY, rDir: topSign, lDir: 0 },
      { x1: X0 + W / 2, y1: Y0, x2: X0 + W, y2: midY, rDir: 0, lDir: -topSign },
      // Bottom row: 3 pieces
      { x1: X0, y1: midY, x2: X0 + W / 3, y2: Y0 + H, rDir: botSign1, lDir: 0 },
      { x1: X0 + W / 3, y1: midY, x2: X0 + (W * 2) / 3, y2: Y0 + H, rDir: botSign2, lDir: -botSign1 },
      { x1: X0 + (W * 2) / 3, y1: midY, x2: X0 + W, y2: Y0 + H, rDir: 0, lDir: -botSign2 }
    ];

    return specs.map((s, idx) => {
      const d = [
        `M ${s.x1.toFixed(1)},${s.y1.toFixed(1)}`,
        `L ${s.x2.toFixed(1)},${s.y1.toFixed(1)}`,
        jigsawEdge(s.x2, s.y1, s.x2, s.y2, s.rDir),
        `L ${s.x1.toFixed(1)},${s.y2.toFixed(1)}`,
        jigsawEdge(s.x1, s.y2, s.x1, s.y1, s.lDir),
        'Z'
      ].join(' ');

      const bx = Math.max(4, Math.floor(s.x1 - padTab));
      const by = Math.max(4, Math.floor(s.y1 - 8));
      const bx2 = Math.min(396, Math.ceil(s.x2 + padTab));
      const by2 = Math.min(316, Math.ceil(s.y2 + 8));

      return {
        id: `${animal.id}-j5-${idx}`,
        label: `Potongan ${idx + 1}`,
        z: idx + 1,
        bbox: [bx, by, bx2 - bx, by2 - by],
        targetCenter: [(s.x1 + s.x2) / 2, (s.y1 + s.y2) / 2],
        outlinePath: d,
        tilePath: d,
        tileTint: bgTint,
        fullAnimalInner,
        isJigsaw: true
      };
    });
  }

  function buildJigsawPieces(animal, cols, rows) {
    const X0 = 32, Y0 = 16, W = 348, H = 288;
    const cw = W / cols;
    const ch = H / rows;
    const padTab = Math.min(cw, ch) * 0.24;

    const hTabs = [];
    for (let r = 0; r < rows - 1; r++) {
      hTabs[r] = [];
      for (let c = 0; c < cols; c++) {
        hTabs[r][c] = ((animal.level + r * 3 + c * 5) % 2 === 0) ? 1 : -1;
      }
    }
    const vTabs = [];
    for (let r = 0; r < rows; r++) {
      vTabs[r] = [];
      for (let c = 0; c < cols - 1; c++) {
        vTabs[r][c] = ((animal.level + r * 5 + c * 3) % 2 === 0) ? 1 : -1;
      }
    }

    const sortedAnimalParts = [...animal.parts].sort((a, b) => a.z - b.z);
    const fullAnimalInner = sortedAnimalParts.map(p => p.svg).join('');

    const pieces = [];
    const bgTint = TILE_TINTS[animal.category] || '#FFF9EB';

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x1 = X0 + c * cw;
        const y1 = Y0 + r * ch;
        const x2 = x1 + cw;
        const y2 = y1 + ch;

        const topDir    = r === 0 ? 0 : -hTabs[r - 1][c];
        const rightDir  = c === cols - 1 ? 0 : vTabs[r][c];
        const bottomDir = r === rows - 1 ? 0 : hTabs[r][c];
        const leftDir   = c === 0 ? 0 : -vTabs[r][c - 1];

        const d = [
          `M ${x1.toFixed(1)},${y1.toFixed(1)}`,
          jigsawEdge(x1, y1, x2, y1, topDir),
          jigsawEdge(x2, y1, x2, y2, rightDir),
          jigsawEdge(x2, y2, x1, y2, bottomDir),
          jigsawEdge(x1, y2, x1, y1, leftDir),
          'Z'
        ].join(' ');

        const bx = Math.max(4, Math.floor(x1 - padTab));
        const by = Math.max(4, Math.floor(y1 - padTab));
        const bx2 = Math.min(396, Math.ceil(x2 + padTab));
        const by2 = Math.min(316, Math.ceil(y2 + padTab));

        pieces.push({
          id: `${animal.id}-j-${r}-${c}`,
          label: `Potongan ${r * cols + c + 1}`,
          z: r * cols + c + 1,
          bbox: [bx, by, bx2 - bx, by2 - by],
          targetCenter: [x1 + cw / 2, y1 + ch / 2],
          outlinePath: d,
          tilePath: d,
          tileTint: bgTint,
          fullAnimalInner,
          isJigsaw: true
        });
      }
    }
    return pieces;
  }

  function getPuzzlePieces(animal, difficultyId = 'lumayan') {
    const plan = getPlanForLevel(animal.level, difficultyId);
    if (plan.mode === 'easyGroups') return buildEasyGroupPieces(animal);
    if (plan.mode === 'jigsaw5') return buildJigsaw5Pieces(animal);
    if (plan.mode === 'jigsaw') return buildJigsawPieces(animal, plan.cols, plan.rows);
    return animal.parts.map(p => ({ ...p, isJigsaw: false }));
  }

  function getPieceCount(animal, difficultyId = 'lumayan') {
    const plan = getPlanForLevel(animal.level, difficultyId);
    if (plan.mode === 'jigsaw5') return 5;
    if (plan.mode === 'jigsaw') return plan.cols * plan.rows;
    if (plan.mode === 'easyGroups' && EASY_GROUPS[animal.id]) return EASY_GROUPS[animal.id].length;
    return animal.parts.length;
  }

  /* Helper: Render a puzzle part's inner SVG with unique clipPath IDs (safe for simultaneous split-screen!) */
  function renderPartInner(part) {
    if (!part.isJigsaw) return part.svg;
    const cid = `jp-clip-${++uniqueClipCounter}`;
    return `
      <defs><clipPath id="${cid}"><path d="${part.tilePath}" /></clipPath></defs>
      <g clip-path="url(#${cid})">
        <rect x="0" y="0" width="400" height="320" fill="${part.tileTint}" />
        ${part.fullAnimalInner}
      </g>
      <path d="${part.tilePath}" fill="none" stroke="#FFFDF7" stroke-width="3.6" stroke-linejoin="round" />
      <path d="${part.tilePath}" fill="none" stroke="rgba(90,65,35,0.22)" stroke-width="1.2" stroke-linejoin="round" />
    `;
  }

  /* Helper: Render full assembled animal SVG */
  function renderFullAnimalSVG(animal, useCutoutFilter = true) {
    const sorted = [...animal.parts].sort((a, b) => a.z - b.z);
    const filterAttr = useCutoutFilter ? ' filter="url(#paper-cutout-border)"' : '';
    const inner = sorted.map(p => `<g data-part="${p.id}"${filterAttr}>${p.svg}</g>`).join('');
    return `<svg viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  }

  function getPartViewBox(part, pad = 14) {
    const [x, y, w, h] = part.bbox;
    const vx = Math.max(0, x - pad);
    const vy = Math.max(0, y - pad);
    const vw = Math.min(400 - vx, w + pad * 2);
    const vh = Math.min(320 - vy, h + pad * 2);
    return { vx, vy, vw, vh };
  }

  /* Helper: Render a single puzzle part nicely framed in its own viewBox */
  function renderPartSVG(part, pad = 14) {
    const { vx, vy, vw, vh } = getPartViewBox(part, pad);
    const filterAttr = part.isJigsaw ? ' filter="url(#papercraft-shadow)"' : ' filter="url(#paper-cutout-border)"';
    return `<svg viewBox="${vx} ${vy} ${vw} ${vh}" xmlns="http://www.w3.org/2000/svg">
      <g${filterAttr}>${renderPartInner(part)}</g>
    </svg>`;
  }

  return {
    ANIMALS,
    HABITATS,
    BADGES,
    STICKERS,
    DIFFICULTIES,
    getPuzzlePieces,
    getPieceCount,
    getPartViewBox,
    renderPartInner,
    renderFullAnimalSVG,
    renderPartSVG
  };
})();
