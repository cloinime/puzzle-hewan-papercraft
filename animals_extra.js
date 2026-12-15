/* ==========================================================
   KERTAS RIA — 20 HEWAN PAPERCRAFT TAMBAHAN (LEVEL 11–30)
   4 Kategori Baru (masing-masing 5 hewan):
     - Karnivora (L11–L15): Harimau, Buaya, Hiu, Serigala, Elang
     - Omnivora  (L16–L20): Beruang, Monyet, Babi, Landak, Rakun
     - Herbivora (L21–L25): Panda, Kelinci, Rusa, Zebra, Koala
     - Amfibi    (L26–L30): Katak, Kodok, Salamander, Axolotl, Kadal Air
   All animals share viewBox="0 0 400 320".
========================================================== */

window.EXTRA_ANIMALS = [
  /* ========================================================
     KARNIVORA (LEVEL 11–15)
  ======================================================== */
  {
    id: 'harimau',
    level: 11,
    name: 'Harimau',
    category: 'karnivora',
    categoryLabel: 'Karnivora',
    soundType: 'tiger',
    onomatopoeia: 'Auum!',
    fact: 'Auum! Harimau adalah kucing besar pemakan daging dengan loreng oranye hitam yang gagah!',
    narrationComplete: 'Horee! Ini Harimau! Auum! Harimau adalah kucing besar pemakan daging dengan loreng oranye hitam!',
    parts: [
      {
        id: 'harimau-body',
        label: 'Badan & Ekor',
        z: 1,
        bbox: [152, 134, 214, 152],
        outlinePath: 'M162,150 L312,150 C332,150 332,222 310,238 L306,278 L274,278 L270,240 L212,240 L206,278 L174,278 L166,220 Z',
        svg: `
          <g class="paper-part">
            <!-- Striped Curved Tail -->
            <path d="M312,184 Q356,174 352,138" fill="none" stroke="#FF851B" stroke-width="14" stroke-linecap="round"/>
            <path d="M332,174 L340,184 M346,158 L358,162 M348,142 L358,142" stroke="#241D26" stroke-width="5" stroke-linecap="round"/>
            <!-- Back Legs -->
            <rect x="206" y="216" width="28" height="62" rx="12" fill="#E66F0A"/>
            <rect x="284" y="216" width="28" height="62" rx="12" fill="#E66F0A"/>
            <!-- Main Orange Body -->
            <rect x="162" y="144" width="158" height="96" rx="44" fill="#FF8C1A"/>
            <path d="M168,194 L318,194 C316,224 296,240 272,240 L206,240 C182,240 168,220 168,194 Z" fill="#F07300" opacity="0.4"/>
            <ellipse cx="240" cy="224" rx="46" ry="16" fill="#FFF4DE"/>
            <!-- Bold Black Tiger Stripes -->
            <polygon points="204,144 218,144 211,182" fill="#241D26"/>
            <polygon points="234,144 250,144 242,188" fill="#241D26"/>
            <polygon points="266,144 282,144 274,182" fill="#241D26"/>
            <polygon points="294,154 312,162 292,178" fill="#241D26"/>
            <!-- Front Legs -->
            <rect x="174" y="214" width="32" height="66" rx="14" fill="#FF8C1A"/>
            <rect x="268" y="214" width="32" height="66" rx="14" fill="#FF8C1A"/>
            <ellipse cx="190" cy="276" rx="18" ry="9" fill="#FFF4DE"/>
            <ellipse cx="284" cy="276" rx="18" ry="9" fill="#FFF4DE"/>
          </g>`
      },
      {
        id: 'harimau-head',
        label: 'Kepala',
        z: 2,
        bbox: [58, 62, 152, 138],
        outlinePath: 'M82,82 C88,66 184,66 190,82 C206,114 202,192 136,192 C70,192 66,114 82,82 Z',
        svg: `
          <g class="paper-part">
            <!-- Round Ears -->
            <circle cx="90" cy="84" r="20" fill="#FF8C1A"/>
            <circle cx="90" cy="84" r="10" fill="#FFF4DE"/>
            <circle cx="182" cy="84" r="20" fill="#FF8C1A"/>
            <circle cx="182" cy="84" r="10" fill="#FFF4DE"/>
            <!-- Main Face -->
            <ellipse cx="136" cy="134" rx="64" ry="56" fill="#FF9829"/>
            <path d="M136,78 A64,56 0 0,1 136,190 Z" fill="#F07B0C" opacity="0.25"/>
            <!-- White Cheeks & Muzzle -->
            <ellipse cx="116" cy="158" rx="28" ry="22" fill="#FFFDF7"/>
            <ellipse cx="156" cy="158" rx="28" ry="22" fill="#FFFDF7"/>
            <!-- Forehead & Cheek Stripes -->
            <polygon points="128,78 144,78 136,104" fill="#241D26"/>
            <polygon points="108,82 120,80 116,100" fill="#241D26"/>
            <polygon points="152,80 164,82 156,100" fill="#241D26"/>
            <polygon points="73,128 96,134 74,144" fill="#241D26"/>
            <polygon points="199,128 176,134 198,144" fill="#241D26"/>
            <!-- Eyes & Nose -->
            <circle cx="114" cy="126" r="10" fill="#231D29"/>
            <circle cx="111" cy="122" r="3.8" fill="#FFFFFF"/>
            <circle cx="158" cy="126" r="10" fill="#231D29"/>
            <circle cx="155" cy="122" r="3.8" fill="#FFFFFF"/>
            <polygon points="125,146 147,146 136,158" fill="#FF6384"/>
            <path d="M136,158 L136,166 M120,164 Q136,176 152,164" fill="none" stroke="#241D26" stroke-width="4" stroke-linecap="round"/>
          </g>`
      }
    ]
  },

  {
    id: 'buaya',
    level: 12,
    name: 'Buaya',
    category: 'karnivora',
    categoryLabel: 'Karnivora',
    soundType: 'croc',
    onomatopoeia: 'Krak krak!',
    fact: 'Krak krak! Buaya adalah pemakan daging yang suka berenang di sungai dan punya kulit bersisik kuat!',
    narrationComplete: 'Horee! Ini Buaya! Krak krak! Buaya suka berenang di sungai dan punya kulit bersisik kuat!',
    parts: [
      {
        id: 'buaya-body',
        label: 'Badan & Ekor',
        z: 1,
        bbox: [158, 128, 214, 136],
        outlinePath: 'M166,154 L286,154 L366,184 L366,216 L284,234 L268,256 L176,256 L166,226 Z',
        svg: `
          <g class="paper-part">
            <!-- Bumpy Dorsal Scales -->
            <polygon points="180,152 196,132 212,152" fill="#138A3E"/>
            <polygon points="212,152 228,132 244,152" fill="#138A3E"/>
            <polygon points="244,154 260,136 276,156" fill="#138A3E"/>
            <polygon points="280,162 294,148 308,168" fill="#138A3E"/>
            <polygon points="312,172 324,160 336,178" fill="#138A3E"/>
            <!-- Tail & Main Body -->
            <path d="M166,152 L276,152 C314,158 346,176 368,196 C346,220 310,232 270,232 L166,232 Z" fill="#27C95E"/>
            <!-- Yellow-Lime Striped Belly -->
            <path d="M168,204 L350,204 C330,222 302,232 268,232 L168,232 Z" fill="#B8F566"/>
            <!-- Chunky Legs -->
            <rect x="178" y="216" width="38" height="42" rx="14" fill="#1FB250"/>
            <rect x="256" y="216" width="38" height="42" rx="14" fill="#1FB250"/>
            <!-- Spots -->
            <circle cx="212" cy="180" r="10" fill="#19A348"/>
            <circle cx="250" cy="184" r="9" fill="#19A348"/>
            <circle cx="288" cy="190" r="8" fill="#19A348"/>
          </g>`
      },
      {
        id: 'buaya-head',
        label: 'Kepala',
        z: 2,
        bbox: [44, 108, 152, 134],
        outlinePath: 'M52,172 C52,154 114,152 126,118 C144,112 184,122 186,154 L186,232 L68,232 C54,224 52,196 52,172 Z',
        svg: `
          <g class="paper-part">
            <!-- Long Crocodile Snout & Head -->
            <path d="M52,176 C52,154 112,152 132,146 L186,146 L186,232 L68,232 C54,222 52,198 52,176 Z" fill="#2FD46A"/>
            <path d="M56,204 L186,204 L186,232 L68,232 C58,224 56,214 56,204 Z" fill="#B8F566"/>
            <!-- Cute Raised Eye Bumps -->
            <circle cx="136" cy="138" r="24" fill="#2FD46A"/>
            <circle cx="164" cy="138" r="22" fill="#25BA59"/>
            <circle cx="134" cy="136" r="14" fill="#FFFDF7"/>
            <circle cx="131" cy="136" r="8.5" fill="#231D29"/>
            <circle cx="128" cy="132" r="3.5" fill="#FFFFFF"/>
            <!-- Goofy Happy Smile with White Paper Teeth -->
            <path d="M56,198 Q112,216 154,196" fill="none" stroke="#137033" stroke-width="4.5" stroke-linecap="round"/>
            <polygon points="74,202 82,216 90,204" fill="#FFFDF7"/>
            <polygon points="100,206 108,220 116,206" fill="#FFFDF7"/>
            <polygon points="124,204 132,217 140,201" fill="#FFFDF7"/>
            <circle cx="68" cy="172" r="5" fill="#137033"/>
            <ellipse cx="144" cy="176" rx="11" ry="7" fill="#FF85A9" opacity="0.6"/>
          </g>`
      }
    ]
  },

  {
    id: 'hiu',
    level: 13,
    name: 'Hiu',
    category: 'karnivora',
    categoryLabel: 'Karnivora',
    soundType: 'shark',
    onomatopoeia: 'Syuung!',
    fact: 'Syuung! Hiu adalah ikan karnivora perenang super cepat di lautan luas!',
    narrationComplete: 'Horee! Ini Hiu! Syuung! Hiu adalah ikan karnivora perenang super cepat di lautan luas!',
    parts: [
      {
        id: 'hiu-tail',
        label: 'Ekor & Sirip',
        z: 1,
        bbox: [192, 66, 178, 178],
        outlinePath: 'M198,118 C222,118 274,132 300,154 L356,96 C362,134 342,164 334,174 L358,224 L300,192 C270,210 224,220 198,220 Z',
        svg: `
          <g class="paper-part">
            <!-- Iconic Shark Dorsal Fin -->
            <path d="M196,124 C208,68 242,64 252,126 Z" fill="#2A7DE1"/>
            <!-- Crescent Shark Tail -->
            <path d="M294,166 L358,92 C366,128 346,158 332,172 L356,226 C334,218 312,202 294,186 Z" fill="#2A7DE1"/>
            <!-- Rear Body -->
            <path d="M194,116 C244,120 286,142 310,168 C286,198 244,218 194,220 Z" fill="#3B93F7"/>
            <path d="M194,176 L306,170 C282,198 242,218 194,220 Z" fill="#EBF7FF"/>
          </g>`
      },
      {
        id: 'hiu-head',
        label: 'Kepala',
        z: 2,
        bbox: [44, 108, 174, 134],
        outlinePath: 'M48,168 C68,122 134,112 206,116 L206,222 C134,226 66,214 48,168 Z',
        svg: `
          <g class="paper-part">
            <!-- Front Streamlined Head -->
            <path d="M46,168 C64,122 132,112 208,116 L208,220 C134,224 70,212 46,168 Z" fill="#469DFF"/>
            <!-- Crisp White Belly -->
            <path d="M52,176 C84,184 148,176 208,176 L208,220 C134,224 74,212 52,176 Z" fill="#F2FAFF"/>
            <!-- Side Fin -->
            <path d="M158,184 C188,194 202,226 176,238 C154,234 146,204 158,184 Z" fill="#2A7DE1"/>
            <!-- Gill Slits -->
            <path d="M168,144 L168,168 M180,144 L180,168 M192,146 L192,166" stroke="#1E62B8" stroke-width="4" stroke-linecap="round"/>
            <!-- Friendly Big Eye & Cheek -->
            <circle cx="114" cy="148" r="14" fill="#FFFDF7"/>
            <circle cx="111" cy="148" r="8.5" fill="#231D29"/>
            <circle cx="108" cy="144" r="3.5" fill="#FFFFFF"/>
            <ellipse cx="128" cy="168" rx="11" ry="7" fill="#FF85B3" opacity="0.6"/>
            <!-- Cute Friendly Smile -->
            <path d="M62,184 Q92,202 122,190" fill="none" stroke="#1E62B8" stroke-width="4.5" stroke-linecap="round"/>
            <polygon points="78,190 85,200 92,192" fill="#FFFFFF"/>
            <polygon points="96,193 103,202 110,192" fill="#FFFFFF"/>
          </g>`
      }
    ]
  },

  {
    id: 'serigala',
    level: 14,
    name: 'Serigala',
    category: 'karnivora',
    categoryLabel: 'Karnivora',
    soundType: 'wolf',
    onomatopoeia: 'Auuuu!',
    fact: 'Auuuu! Serigala adalah karnivora pintar yang hidup berkelompok dan suka melolong di malam hari!',
    narrationComplete: 'Horee! Ini Serigala! Auuuu! Serigala adalah hewan pintar yang suka hidup berkelompok!',
    parts: [
      {
        id: 'serigala-body',
        label: 'Badan & Ekor',
        z: 1,
        bbox: [154, 126, 214, 158],
        outlinePath: 'M162,148 L308,148 C326,154 328,224 306,236 L300,278 L272,278 L266,240 L212,240 L206,278 L174,278 L166,220 Z',
        svg: `
          <g class="paper-part">
            <!-- Fluffy Bushy Tail -->
            <path d="M306,184 C346,184 366,148 352,126 C332,130 318,154 304,168 Z" fill="#64748B"/>
            <path d="M348,128 C358,136 356,152 344,158 C338,148 340,134 348,128 Z" fill="#F8FAFC"/>
            <!-- Back Legs -->
            <rect x="206" y="216" width="26" height="62" rx="11" fill="#526075"/>
            <rect x="282" y="216" width="26" height="62" rx="11" fill="#526075"/>
            <!-- Main Wolf Body -->
            <rect x="162" y="146" width="152" height="94" rx="44" fill="#708299"/>
            <path d="M168,196 L312,196 C308,224 290,240 266,240 L206,240 C182,240 168,220 168,196 Z" fill="#E2E8F0"/>
            <!-- Front Legs -->
            <rect x="174" y="214" width="28" height="66" rx="12" fill="#708299"/>
            <rect x="266" y="214" width="28" height="66" rx="12" fill="#708299"/>
            <ellipse cx="188" cy="276" rx="16" ry="8" fill="#F8FAFC"/>
            <ellipse cx="280" cy="276" rx="16" ry="8" fill="#F8FAFC"/>
          </g>`
      },
      {
        id: 'serigala-head',
        label: 'Kepala',
        z: 2,
        bbox: [56, 46, 152, 150],
        outlinePath: 'M86,52 L114,82 L160,82 L188,52 L192,136 C192,174 166,190 136,190 C106,190 78,174 78,136 Z',
        svg: `
          <g class="paper-part">
            <!-- Pointed Wolf Ears -->
            <polygon points="84,112 88,48 124,84" fill="#64748B"/>
            <polygon points="94,102 96,64 116,86" fill="#FF9EB8"/>
            <polygon points="188,112 184,48 148,84" fill="#64748B"/>
            <polygon points="178,102 176,64 156,86" fill="#FF9EB8"/>
            <!-- Fluffy Neck Collar -->
            <polygon points="94,162 136,194 178,162" fill="#F1F5F9"/>
            <!-- Main Face -->
            <ellipse cx="136" cy="130" rx="58" ry="50" fill="#7B8EA8"/>
            <!-- Cream Cheek Fur -->
            <path d="M80,138 C98,128 118,144 136,144 C154,144 174,128 192,138 C188,168 164,180 136,180 C108,180 84,168 80,138 Z" fill="#F8FAFC"/>
            <!-- Eyes & Nose -->
            <circle cx="114" cy="122" r="9.5" fill="#231D29"/>
            <circle cx="111" cy="118" r="3.5" fill="#FFFFFF"/>
            <circle cx="158" cy="122" r="9.5" fill="#231D29"/>
            <circle cx="155" cy="118" r="3.5" fill="#FFFFFF"/>
            <polygon points="126,144 146,144 136,156" fill="#231D29"/>
            <path d="M136,156 L136,164 M124,162 Q136,172 148,162" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
          </g>`
      }
    ]
  },

  {
    id: 'elang',
    level: 15,
    name: 'Elang',
    category: 'karnivora',
    categoryLabel: 'Karnivora',
    soundType: 'eagle',
    onomatopoeia: 'Kiiik!',
    fact: 'Kiiik! Elang adalah burung karnivora yang terbang tinggi di langit dan punya penglihatan super tajam!',
    narrationComplete: 'Horee! Ini Elang! Kiiik! Elang terbang tinggi di langit dan punya penglihatan super tajam!',
    parts: [
      {
        id: 'elang-wings',
        label: 'Sayap Lebar',
        z: 1,
        bbox: [44, 72, 314, 152],
        outlinePath: 'M48,118 C100,82 152,118 200,144 C248,118 300,82 352,118 C346,182 288,208 200,194 C112,208 54,182 48,118 Z',
        svg: `
          <g class="paper-part">
            <!-- Left Spread Papercraft Wing -->
            <path d="M196,150 C148,108 92,76 48,104 C50,148 80,192 142,202 L198,186 Z" fill="#8C4E24"/>
            <path d="M188,160 C148,132 102,116 64,132 C72,164 102,190 148,196 Z" fill="#A86232"/>
            <!-- Right Spread Papercraft Wing -->
            <path d="M204,150 C252,108 308,76 352,104 C350,148 320,192 258,202 L202,186 Z" fill="#8C4E24"/>
            <path d="M212,160 C252,132 298,116 336,132 C328,164 298,190 252,196 Z" fill="#A86232"/>
          </g>`
      },
      {
        id: 'elang-body',
        label: 'Kepala & Badan',
        z: 2,
        bbox: [138, 52, 124, 232],
        outlinePath: 'M164,58 C186,48 232,58 238,100 L248,216 L228,278 L172,278 L152,216 L160,114 Z',
        svg: `
          <g class="paper-part">
            <!-- Fan Tail Feathers -->
            <polygon points="174,230 226,230 242,280 158,280" fill="#FFFDF7"/>
            <!-- Golden Talons -->
            <path d="M180,236 L170,264 M180,236 L186,264 M220,236 L214,264 M220,236 L230,264" stroke="#FFB81C" stroke-width="8" stroke-linecap="round"/>
            <!-- Brown Body -->
            <ellipse cx="200" cy="186" rx="48" ry="62" fill="#7A401B"/>
            <!-- Crisp White Bald-Eagle Head -->
            <circle cx="200" cy="100" r="44" fill="#FFFDF7"/>
            <path d="M160,126 Q180,146 200,130 Q220,146 240,126 L234,110 L166,110 Z" fill="#FFFDF7"/>
            <!-- Golden Hooked Beak -->
            <path d="M188,104 L212,104 L200,134 Z" fill="#FFB81C"/>
            <path d="M200,104 L212,104 L200,134 Z" fill="#E69200" opacity="0.45"/>
            <!-- Determined Friendly Eyes -->
            <circle cx="182" cy="94" r="9" fill="#231D29"/>
            <circle cx="180" cy="91" r="3.2" fill="#FFFFFF"/>
            <circle cx="218" cy="94" r="9" fill="#231D29"/>
            <circle cx="216" cy="91" r="3.2" fill="#FFFFFF"/>
            <ellipse cx="174" cy="110" rx="8" ry="5" fill="#FF8DA6" opacity="0.55"/>
            <ellipse cx="226" cy="110" rx="8" ry="5" fill="#FF8DA6" opacity="0.55"/>
          </g>`
      }
    ]
  },

  /* ========================================================
     OMNIVORA (LEVEL 16–20)
  ======================================================== */
  {
    id: 'beruang',
    level: 16,
    name: 'Beruang',
    category: 'omnivora',
    categoryLabel: 'Omnivora',
    soundType: 'bear',
    onomatopoeia: 'Grrr humm!',
    fact: 'Grrr humm! Beruang adalah hewan omnivora yang suka makan buah beri, madu manis, dan ikan!',
    narrationComplete: 'Horee! Ini Beruang! Beruang adalah hewan omnivora yang suka makan madu manis, buah beri, dan ikan!',
    parts: [
      {
        id: 'beruang-body',
        label: 'Badan',
        z: 1,
        bbox: [112, 134, 176, 158],
        outlinePath: 'M122,162 C122,140 278,140 278,162 C288,218 268,284 232,284 L168,284 C132,284 112,218 122,162 Z',
        svg: `
          <g class="paper-part">
            <!-- Round Cozy Arms -->
            <ellipse cx="132" cy="196" rx="22" ry="34" transform="rotate(18 132 196)" fill="#8C522B"/>
            <ellipse cx="268" cy="196" rx="22" ry="34" transform="rotate(-18 268 196)" fill="#8C522B"/>
            <!-- Plump Bear Body -->
            <ellipse cx="200" cy="212" rx="70" ry="68" fill="#A06035"/>
            <ellipse cx="200" cy="218" rx="44" ry="44" fill="#F2CFA0"/>
            <!-- Big Bear Paws -->
            <ellipse cx="162" cy="268" rx="28" ry="20" fill="#8C522B"/>
            <ellipse cx="162" cy="270" rx="15" ry="11" fill="#F2CFA0"/>
            <ellipse cx="238" cy="268" rx="28" ry="20" fill="#8C522B"/>
            <ellipse cx="238" cy="270" rx="15" ry="11" fill="#F2CFA0"/>
          </g>`
      },
      {
        id: 'beruang-head',
        label: 'Kepala',
        z: 2,
        bbox: [122, 42, 156, 130],
        outlinePath: 'M132,74 C132,48 268,48 268,74 C274,116 260,168 200,168 C140,168 126,116 132,74 Z',
        svg: `
          <g class="paper-part">
            <!-- Round Bear Ears -->
            <circle cx="148" cy="68" r="24" fill="#8C522B"/>
            <circle cx="148" cy="68" r="13" fill="#F2CFA0"/>
            <circle cx="252" cy="68" r="24" fill="#8C522B"/>
            <circle cx="252" cy="68" r="13" fill="#F2CFA0"/>
            <!-- Main Bear Head -->
            <ellipse cx="200" cy="114" rx="64" ry="54" fill="#A86639"/>
            <path d="M200,60 A64,54 0 0,1 200,168 Z" fill="#8C522B" opacity="0.25"/>
            <!-- Tan Muzzle -->
            <ellipse cx="200" cy="134" rx="30" ry="22" fill="#F7DDB8"/>
            <ellipse cx="200" cy="124" rx="12" ry="8.5" fill="#3B2314"/>
            <path d="M200,132 L200,140 M186,140 Q200,150 214,140" fill="none" stroke="#3B2314" stroke-width="4" stroke-linecap="round"/>
            <!-- Cute Eyes & Rosy Cheeks -->
            <circle cx="174" cy="108" r="9.5" fill="#231D29"/>
            <circle cx="171" cy="104" r="3.5" fill="#FFFFFF"/>
            <circle cx="226" cy="108" r="9.5" fill="#231D29"/>
            <circle cx="223" cy="104" r="3.5" fill="#FFFFFF"/>
            <ellipse cx="160" cy="126" rx="11" ry="7" fill="#FF82A9" opacity="0.58"/>
            <ellipse cx="240" cy="126" rx="11" ry="7" fill="#FF82A9" opacity="0.58"/>
          </g>`
      }
    ]
  },

  {
    id: 'monyet',
    level: 17,
    name: 'Monyet',
    category: 'omnivora',
    categoryLabel: 'Omnivora',
    soundType: 'monkey',
    onomatopoeia: 'Uu aa uu aa!',
    fact: 'Uu aa uu aa! Monyet hewan omnivora lincah yang suka memanjat pohon dan makan pisang serta kacang!',
    narrationComplete: 'Horee! Ini Monyet! Uu aa uu aa! Monyet lincah memanjat pohon dan suka makan pisang!',
    parts: [
      {
        id: 'monyet-body',
        label: 'Badan & Ekor',
        z: 1,
        bbox: [122, 146, 224, 146],
        outlinePath: 'M132,162 L268,162 C278,220 260,282 200,282 C140,282 122,220 132,162 Z',
        svg: `
          <g class="paper-part">
            <!-- Curly Spiraled Monkey Tail -->
            <path d="M250,236 C300,248 338,214 328,178 C320,156 296,162 302,182" fill="none" stroke="#B56727" stroke-width="14" stroke-linecap="round"/>
            <!-- Arms & Legs -->
            <rect x="130" y="176" width="24" height="62" rx="12" transform="rotate(20 142 207)" fill="#B56727"/>
            <rect x="246" y="176" width="24" height="62" rx="12" transform="rotate(-20 258 207)" fill="#B56727"/>
            <rect x="156" y="230" width="28" height="54" rx="13" fill="#9E561C"/>
            <rect x="216" y="230" width="28" height="54" rx="13" fill="#9E561C"/>
            <!-- Monkey Torso -->
            <ellipse cx="200" cy="208" rx="54" ry="56" fill="#C47431"/>
            <ellipse cx="200" cy="214" rx="34" ry="38" fill="#FFD9A8"/>
          </g>`
      },
      {
        id: 'monyet-head',
        label: 'Kepala',
        z: 2,
        bbox: [104, 48, 192, 128],
        outlinePath: 'M112,110 C112,86 138,54 200,54 C262,54 288,86 288,110 C288,144 252,172 200,172 C148,172 112,144 112,110 Z',
        svg: `
          <g class="paper-part">
            <!-- Big Round Monkey Ears -->
            <circle cx="132" cy="112" r="24" fill="#B56727"/>
            <circle cx="132" cy="112" r="14" fill="#FFD9A8"/>
            <circle cx="268" cy="112" r="24" fill="#B56727"/>
            <circle cx="268" cy="112" r="14" fill="#FFD9A8"/>
            <!-- Main Head -->
            <circle cx="200" cy="112" r="58" fill="#C47431"/>
            <!-- Iconic Heart-Shaped Peach Face Mask -->
            <circle cx="180" cy="106" r="26" fill="#FFE0B5"/>
            <circle cx="220" cy="106" r="26" fill="#FFE0B5"/>
            <ellipse cx="200" cy="136" rx="44" ry="28" fill="#FFE0B5"/>
            <!-- Playful Eyes & Wide Happy Smile -->
            <circle cx="180" cy="106" r="9.5" fill="#231D29"/>
            <circle cx="177" cy="102" r="3.5" fill="#FFFFFF"/>
            <circle cx="220" cy="106" r="9.5" fill="#231D29"/>
            <circle cx="217" cy="102" r="3.5" fill="#FFFFFF"/>
            <circle cx="194" cy="126" r="3.5" fill="#8C4818"/>
            <circle cx="206" cy="126" r="3.5" fill="#8C4818"/>
            <path d="M174,138 Q200,158 226,138" fill="none" stroke="#8C4818" stroke-width="4.5" stroke-linecap="round"/>
            <ellipse cx="164" cy="130" rx="9" ry="6" fill="#FF82A9" opacity="0.6"/>
            <ellipse cx="236" cy="130" rx="9" ry="6" fill="#FF82A9" opacity="0.6"/>
          </g>`
      }
    ]
  },

  {
    id: 'babi',
    level: 18,
    name: 'Babi',
    category: 'omnivora',
    categoryLabel: 'Omnivora',
    soundType: 'pig',
    onomatopoeia: 'Ngok ngok!',
    fact: 'Ngok ngok! Babi adalah hewan omnivora pintar berwarna merah muda dengan ekor keriting lucu!',
    narrationComplete: 'Horee! Ini Babi! Ngok ngok! Babi hewan omnivora yang pintar dan punya ekor keriting lucu!',
    parts: [
      {
        id: 'babi-body',
        label: 'Badan & Ekor',
        z: 1,
        bbox: [152, 128, 206, 156],
        outlinePath: 'M162,142 L310,142 C332,158 332,226 308,242 L302,276 L274,276 L268,244 L212,244 L206,276 L176,276 L166,220 Z',
        svg: `
          <g class="paper-part">
            <!-- Curly Spring Tail -->
            <path d="M318,184 C338,176 348,194 334,202 C324,206 328,188 346,184" fill="none" stroke="#FF79B0" stroke-width="8" stroke-linecap="round"/>
            <!-- Chunky Legs -->
            <rect x="206" y="220" width="26" height="54" rx="11" fill="#F26CA3"/>
            <rect x="282" y="220" width="26" height="54" rx="11" fill="#F26CA3"/>
            <!-- Plump Pink Body -->
            <rect x="160" y="136" width="164" height="108" rx="52" fill="#FF9BC4"/>
            <path d="M164,192 L322,192 C318,224 298,244 270,244 L208,244 C182,244 166,222 164,192 Z" fill="#FF80B4" opacity="0.45"/>
            <rect x="176" y="220" width="28" height="58" rx="12" fill="#FF9BC4"/>
            <rect x="266" y="220" width="28" height="58" rx="12" fill="#FF9BC4"/>
            <rect x="176" y="264" width="28" height="14" rx="5" fill="#B54971"/>
            <rect x="266" y="264" width="28" height="14" rx="5" fill="#B54971"/>
          </g>`
      },
      {
        id: 'babi-head',
        label: 'Kepala',
        z: 2,
        bbox: [56, 70, 148, 136],
        outlinePath: 'M78,80 C102,68 176,72 192,102 C202,142 184,198 130,198 C76,198 62,146 78,80 Z',
        svg: `
          <g class="paper-part">
            <!-- Floppy Pig Ears -->
            <polygon points="82,108 72,72 114,88" fill="#FF79B0"/>
            <polygon points="178,108 188,72 146,88" fill="#FF79B0"/>
            <!-- Round Pink Head -->
            <circle cx="130" cy="142" r="56" fill="#FFA6CB"/>
            <path d="M130,86 A56,56 0 0,1 130,198 Z" fill="#FF89BA" opacity="0.28"/>
            <!-- Iconic Round Button Snout -->
            <ellipse cx="130" cy="156" rx="28" ry="20" fill="#FF79B0"/>
            <ellipse cx="120" cy="156" rx="6" ry="9" fill="#A63462"/>
            <ellipse cx="140" cy="156" rx="6" ry="9" fill="#A63462"/>
            <!-- Eyes & Cheerful Smile -->
            <circle cx="106" cy="128" r="9.5" fill="#231D29"/>
            <circle cx="103" cy="124" r="3.5" fill="#FFFFFF"/>
            <circle cx="154" cy="128" r="9.5" fill="#231D29"/>
            <circle cx="151" cy="124" r="3.5" fill="#FFFFFF"/>
            <path d="M114,180 Q130,190 146,180" fill="none" stroke="#A63462" stroke-width="4" stroke-linecap="round"/>
          </g>`
      }
    ]
  },

  {
    id: 'landak',
    level: 19,
    name: 'Landak',
    category: 'omnivora',
    categoryLabel: 'Omnivora',
    soundType: 'hedgehog',
    onomatopoeia: 'Srik srik!',
    fact: 'Srik srik! Landak kecil omnivora punya duri pelindung di punggung dan suka makan serangga serta buah!',
    narrationComplete: 'Horee! Ini Landak! Landak kecil punya duri pelindung di punggung dan suka makan buah dan serangga!',
    parts: [
      {
        id: 'landak-spines',
        label: 'Duri Punggung',
        z: 1,
        bbox: [112, 68, 240, 198],
        outlinePath: 'M122,162 C136,88 214,68 278,94 C324,116 350,168 338,224 L298,256 L142,256 Z',
        svg: `
          <g class="paper-part">
            <!-- Layered Spiky Paper Coat -->
            <polygon points="134,140 156,92 184,104 206,72 236,92 266,74 290,104 322,98 330,136 350,158 334,188 346,216 312,238 148,238" fill="#7D4927"/>
            <polygon points="154,148 176,108 202,122 226,96 254,118 282,106 302,138 326,154 316,192 324,224 160,224" fill="#9E5E34"/>
            <!-- Little Feet -->
            <ellipse cx="186" cy="248" rx="22" ry="12" fill="#E6B88A"/>
            <ellipse cx="268" cy="248" rx="22" ry="12" fill="#E6B88A"/>
          </g>`
      },
      {
        id: 'landak-face',
        label: 'Wajah Lucu',
        z: 2,
        bbox: [50, 128, 174, 128],
        outlinePath: 'M56,214 C72,158 128,134 196,136 C216,176 214,236 168,246 L78,246 C58,242 52,228 56,214 Z',
        svg: `
          <g class="paper-part">
            <!-- Cute Round Ear -->
            <circle cx="156" cy="148" r="18" fill="#F5D3A8"/>
            <circle cx="156" cy="148" r="10" fill="#FF9EBB"/>
            <!-- Pointed Hedgehog Face -->
            <path d="M58,214 C74,162 132,138 194,146 C214,182 212,238 164,244 L84,244 C64,240 54,228 58,214 Z" fill="#FFE3BE"/>
            <!-- Shiny Little Black Nose -->
            <circle cx="62" cy="214" r="11" fill="#2B2233"/>
            <circle cx="59" cy="210" r="3.5" fill="#FFFFFF"/>
            <!-- Bright Eye & Rosy Cheek -->
            <circle cx="118" cy="192" r="10.5" fill="#231D29"/>
            <circle cx="115" cy="188" r="3.8" fill="#FFFFFF"/>
            <ellipse cx="134" cy="214" rx="12" ry="7.5" fill="#FF85A9" opacity="0.65"/>
            <path d="M84,226 Q100,236 114,226" fill="none" stroke="#8C4E24" stroke-width="4" stroke-linecap="round"/>
          </g>`
      }
    ]
  },

  {
    id: 'rakun',
    level: 20,
    name: 'Rakun',
    category: 'omnivora',
    categoryLabel: 'Omnivora',
    soundType: 'raccoon',
    onomatopoeia: 'Cik cik!',
    fact: 'Cik cik! Rakun hewan omnivora cerdik bermasker mata hitam dengan ekor belang yang suka mencuci makanannya!',
    narrationComplete: 'Horee! Ini Rakun! Rakun hewan cerdik bermasker mata hitam dan punya ekor belang lucu!',
    parts: [
      {
        id: 'rakun-body',
        label: 'Badan & Ekor',
        z: 1,
        bbox: [152, 134, 218, 152],
        outlinePath: 'M162,150 L306,150 C324,164 326,226 304,242 L298,278 L268,278 L264,242 L212,242 L206,278 L174,278 L166,220 Z',
        svg: `
          <g class="paper-part">
            <!-- Striped Ringed Raccoon Tail -->
            <path d="M306,184 C346,182 368,148 352,126 C332,128 314,154 302,172 Z" fill="#94A3B8"/>
            <path d="M320,152 L338,166 M332,138 L352,150 M344,128 L358,136" stroke="#231D29" stroke-width="8" stroke-linecap="round"/>
            <!-- Legs -->
            <rect x="206" y="216" width="26" height="60" rx="11" fill="#475569"/>
            <rect x="280" y="216" width="26" height="60" rx="11" fill="#475569"/>
            <!-- Main Grey Body -->
            <rect x="162" y="148" width="152" height="94" rx="44" fill="#94A3B8"/>
            <ellipse cx="238" cy="218" rx="46" ry="20" fill="#E2E8F0"/>
            <rect x="174" y="214" width="28" height="64" rx="12" fill="#334155"/>
            <rect x="264" y="214" width="28" height="64" rx="12" fill="#334155"/>
          </g>`
      },
      {
        id: 'rakun-head',
        label: 'Kepala',
        z: 2,
        bbox: [60, 56, 150, 140],
        outlinePath: 'M82,64 L112,84 L158,84 L188,64 L198,134 C198,172 168,190 135,190 C102,190 72,172 72,134 Z',
        svg: `
          <g class="paper-part">
            <!-- Round-Tipped Ears -->
            <circle cx="90" cy="84" r="22" fill="#64748B"/>
            <circle cx="90" cy="84" r="12" fill="#F8FAFC"/>
            <circle cx="180" cy="84" r="22" fill="#64748B"/>
            <circle cx="180" cy="84" r="12" fill="#F8FAFC"/>
            <!-- Main Raccoon Head -->
            <ellipse cx="135" cy="134" rx="64" ry="52" fill="#94A3B8"/>
            <!-- White Eyebrow & Muzzle Trim -->
            <ellipse cx="135" cy="156" rx="34" ry="24" fill="#F8FAFC"/>
            <!-- Iconic Black Bandit Mask -->
            <ellipse cx="106" cy="130" rx="24" ry="18" transform="rotate(-12 106 130)" fill="#231D29"/>
            <ellipse cx="164" cy="130" rx="24" ry="18" transform="rotate(12 164 130)" fill="#231D29"/>
            <!-- Sparkling Eyes -->
            <circle cx="110" cy="128" r="8.5" fill="#FFFDF7"/>
            <circle cx="110" cy="128" r="5" fill="#231D29"/>
            <circle cx="160" cy="128" r="8.5" fill="#FFFDF7"/>
            <circle cx="160" cy="128" r="5" fill="#231D29"/>
            <!-- Cute Nose & Smile -->
            <ellipse cx="135" cy="148" rx="9" ry="6.5" fill="#231D29"/>
            <path d="M122,162 Q135,172 148,162" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
          </g>`
      }
    ]
  },

  /* ========================================================
     HERBIVORA (LEVEL 21–25)
  ======================================================== */
  {
    id: 'panda',
    level: 21,
    name: 'Panda',
    category: 'herbivora',
    categoryLabel: 'Herbivora',
    soundType: 'panda',
    onomatopoeia: 'Nyam nyam!',
    fact: 'Nyam nyam! Panda adalah hewan herbivora menggemaskan berwarna hitam putih yang sangat suka makan bambu!',
    narrationComplete: 'Horee! Ini Panda! Nyam nyam! Panda berwarna hitam putih dan sangat suka makan daun bambu!',
    parts: [
      {
        id: 'panda-body',
        label: 'Badan & Bambu',
        z: 1,
        bbox: [108, 138, 188, 152],
        outlinePath: 'M122,158 C134,142 266,142 278,158 C292,216 270,284 200,284 C130,284 108,216 122,158 Z',
        svg: `
          <g class="paper-part">
            <!-- Black Arms -->
            <ellipse cx="132" cy="198" rx="22" ry="34" transform="rotate(24 132 198)" fill="#231D29"/>
            <ellipse cx="268" cy="198" rx="22" ry="34" transform="rotate(-24 268 198)" fill="#231D29"/>
            <!-- Plump White Belly -->
            <ellipse cx="200" cy="212" rx="68" ry="64" fill="#FFFDF9"/>
            <path d="M142,172 Q200,192 258,172 L262,196 Q200,214 138,196 Z" fill="#231D29"/>
            <!-- Green Bamboo Stalk Held Happily -->
            <rect x="242" y="160" width="12" height="86" rx="5" transform="rotate(14 248 203)" fill="#2FD46A"/>
            <ellipse cx="268" cy="172" rx="14" ry="7" transform="rotate(-20 268 172)" fill="#4CE882"/>
            <!-- Black Legs -->
            <ellipse cx="162" cy="266" rx="28" ry="20" fill="#231D29"/>
            <ellipse cx="162" cy="268" rx="14" ry="10" fill="#FF9BB8"/>
            <ellipse cx="238" cy="266" rx="28" ry="20" fill="#231D29"/>
            <ellipse cx="238" cy="268" rx="14" ry="10" fill="#FF9BB8"/>
          </g>`
      },
      {
        id: 'panda-head',
        label: 'Kepala',
        z: 2,
        bbox: [122, 42, 156, 130],
        outlinePath: 'M132,74 C132,48 268,48 268,74 C274,116 260,168 200,168 C140,168 126,116 132,74 Z',
        svg: `
          <g class="paper-part">
            <!-- Round Black Ears -->
            <circle cx="148" cy="68" r="24" fill="#231D29"/>
            <circle cx="252" cy="68" r="24" fill="#231D29"/>
            <!-- White Panda Head -->
            <ellipse cx="200" cy="116" rx="64" ry="52" fill="#FFFDF9"/>
            <path d="M200,64 A64,52 0 0,1 200,168 Z" fill="#EFEAE0" opacity="0.45"/>
            <!-- Black Eye Patches -->
            <ellipse cx="172" cy="114" rx="20" ry="16" transform="rotate(-18 172 114)" fill="#231D29"/>
            <ellipse cx="228" cy="114" rx="20" ry="16" transform="rotate(18 228 114)" fill="#231D29"/>
            <circle cx="175" cy="112" r="7" fill="#FFFFFF"/>
            <circle cx="176" cy="112" r="4" fill="#231D29"/>
            <circle cx="225" cy="112" r="7" fill="#FFFFFF"/>
            <circle cx="224" cy="112" r="4" fill="#231D29"/>
            <!-- Nose, Smile & Rosy Cheeks -->
            <ellipse cx="200" cy="132" rx="10" ry="7" fill="#231D29"/>
            <path d="M188,144 Q200,154 212,144" fill="none" stroke="#231D29" stroke-width="4" stroke-linecap="round"/>
            <ellipse cx="158" cy="136" rx="11" ry="7" fill="#FF85B3" opacity="0.62"/>
            <ellipse cx="242" cy="136" rx="11" ry="7" fill="#FF85B3" opacity="0.62"/>
          </g>`
      }
    ]
  },

  {
    id: 'kelinci',
    level: 22,
    name: 'Kelinci',
    category: 'herbivora',
    categoryLabel: 'Herbivora',
    soundType: 'rabbit',
    onomatopoeia: 'Cit cit!',
    fact: 'Cit cit! Kelinci adalah hewan herbivora bertelinga panjang yang suka melompat dan makan wortel segar!',
    narrationComplete: 'Horee! Ini Kelinci! Kelinci bertelinga panjang, suka melompat, dan suka makan wortel segar!',
    parts: [
      {
        id: 'kelinci-body',
        label: 'Badan & Wortel',
        z: 1,
        bbox: [130, 152, 198, 140],
        outlinePath: 'M140,166 L282,166 C306,184 316,256 276,282 L162,282 C132,262 130,196 140,166 Z',
        svg: `
          <g class="paper-part">
            <!-- Fluffy Cotton-Puff Tail -->
            <circle cx="304" cy="236" r="22" fill="#FFFDF9"/>
            <!-- Cozy White Body -->
            <ellipse cx="216" cy="222" rx="76" ry="58" fill="#FFFDF9"/>
            <path d="M148,224 L290,224 C284,260 256,280 216,280 C176,280 152,258 148,224 Z" fill="#EFE7DA" opacity="0.5"/>
            <!-- Cute Carrot Beside Bunny -->
            <polygon points="134,264 166,226 178,242" fill="#FF8019"/>
            <path d="M168,232 Q178,214 186,224 M172,236 Q186,226 190,236" stroke="#2FD46A" stroke-width="5" stroke-linecap="round"/>
            <!-- Big Hopping Feet -->
            <ellipse cx="182" cy="276" rx="30" ry="14" fill="#FFFDF9"/>
            <ellipse cx="256" cy="276" rx="30" ry="14" fill="#FFFDF9"/>
          </g>`
      },
      {
        id: 'kelinci-head',
        label: 'Kepala & Telinga',
        z: 2,
        bbox: [88, 22, 154, 174],
        outlinePath: 'M116,28 L148,28 L166,86 L184,28 L216,28 L224,136 C224,174 196,192 164,192 C122,192 94,168 96,130 Z',
        svg: `
          <g class="paper-part">
            <!-- Tall Iconic Rabbit Ears -->
            <ellipse cx="136" cy="68" rx="18" ry="44" transform="rotate(-12 136 68)" fill="#FFFDF9"/>
            <ellipse cx="136" cy="68" rx="9" ry="30" transform="rotate(-12 136 68)" fill="#FFA8C8"/>
            <ellipse cx="186" cy="68" rx="18" ry="44" transform="rotate(12 186 68)" fill="#FFFDF9"/>
            <ellipse cx="186" cy="68" rx="9" ry="30" transform="rotate(12 186 68)" fill="#FFA8C8"/>
            <!-- Round Bunny Head -->
            <circle cx="160" cy="142" r="52" fill="#FFFDF9"/>
            <path d="M160,90 A52,52 0 0,1 160,194 Z" fill="#F2EAE0" opacity="0.4"/>
            <!-- Bright Eyes, Pink Twitchy Nose & Cheeks -->
            <circle cx="138" cy="134" r="9.5" fill="#231D29"/>
            <circle cx="135" cy="130" r="3.5" fill="#FFFFFF"/>
            <circle cx="182" cy="134" r="9.5" fill="#231D29"/>
            <circle cx="179" cy="130" r="3.5" fill="#FFFFFF"/>
            <polygon points="152,150 168,150 160,159" fill="#FF6E9C"/>
            <path d="M160,159 L160,166 M148,165 Q160,174 172,165" fill="none" stroke="#9A4E69" stroke-width="3.8" stroke-linecap="round"/>
            <ellipse cx="126" cy="154" rx="10" ry="6.5" fill="#FF92B8" opacity="0.65"/>
            <ellipse cx="194" cy="154" rx="10" ry="6.5" fill="#FF92B8" opacity="0.65"/>
          </g>`
      }
    ]
  },

  {
    id: 'rusa',
    level: 23,
    name: 'Rusa',
    category: 'herbivora',
    categoryLabel: 'Herbivora',
    soundType: 'deer',
    onomatopoeia: 'Mbeeek!',
    fact: 'Mbeeek! Rusa adalah hewan herbivora bertanduk bercabang yang berlari cepat dan makan daun serta rumput!',
    narrationComplete: 'Horee! Ini Rusa! Rusa punya tanduk bercabang indah dan suka makan daun serta rumput!',
    parts: [
      {
        id: 'rusa-body',
        label: 'Badan & Kaki',
        z: 1,
        bbox: [152, 138, 198, 152],
        outlinePath: 'M162,152 L310,152 C328,164 328,220 306,232 L300,282 L274,282 L270,236 L210,236 L204,282 L176,282 L166,220 Z',
        svg: `
          <g class="paper-part">
            <!-- Fluffy White Tail -->
            <ellipse cx="326" cy="176" rx="18" ry="12" transform="rotate(-24 326 176)" fill="#FFFDF7"/>
            <!-- Slender Legs -->
            <rect x="204" y="216" width="22" height="66" rx="9" fill="#B87032"/>
            <rect x="282" y="216" width="22" height="66" rx="9" fill="#B87032"/>
            <!-- Warm Cinnamon Body -->
            <rect x="160" y="146" width="158" height="88" rx="42" fill="#D4843E"/>
            <ellipse cx="240" cy="218" rx="48" ry="16" fill="#FFE7C2"/>
            <!-- Cute White Fawn Spots -->
            <circle cx="212" cy="168" r="8" fill="#FFFDF5"/>
            <circle cx="240" cy="162" r="9" fill="#FFFDF5"/>
            <circle cx="268" cy="170" r="8" fill="#FFFDF5"/>
            <circle cx="230" cy="186" r="7" fill="#FFFDF5"/>
            <circle cx="258" cy="188" r="7" fill="#FFFDF5"/>
            <!-- Front Legs -->
            <rect x="176" y="214" width="24" height="68" rx="10" fill="#D4843E"/>
            <rect x="266" y="214" width="24" height="68" rx="10" fill="#D4843E"/>
            <rect x="176" y="268" width="24" height="14" rx="5" fill="#4A2B13"/>
            <rect x="266" y="268" width="24" height="14" rx="5" fill="#4A2B13"/>
          </g>`
      },
      {
        id: 'rusa-head',
        label: 'Kepala & Tanduk',
        z: 2,
        bbox: [60, 24, 152, 166],
        outlinePath: 'M86,28 L188,28 L194,104 L182,182 L124,182 L94,154 L66,136 C64,114 96,94 102,78 Z',
        svg: `
          <g class="paper-part">
            <!-- Branching Papercraft Antlers -->
            <path d="M126,84 L112,34 M118,58 L98,46 M122,70 L138,52" stroke="#8C4E1C" stroke-width="8" stroke-linecap="round"/>
            <path d="M162,84 L176,34 M170,58 L190,46 M166,70 L150,52" stroke="#8C4E1C" stroke-width="8" stroke-linecap="round"/>
            <!-- Neck -->
            <rect x="134" y="128" width="44" height="58" rx="18" fill="#D4843E"/>
            <!-- Ears -->
            <ellipse cx="102" cy="96" rx="20" ry="10" transform="rotate(-24 102 96)" fill="#D4843E"/>
            <ellipse cx="184" cy="96" rx="20" ry="10" transform="rotate(24 184 96)" fill="#D4843E"/>
            <!-- Head & Muzzle -->
            <ellipse cx="144" cy="118" rx="44" ry="38" fill="#DE8E47"/>
            <ellipse cx="102" cy="132" rx="30" ry="20" fill="#FFE7C2"/>
            <!-- Shiny Nose, Eye & Cheek -->
            <circle cx="76" cy="128" r="9.5" fill="#3B2314"/>
            <circle cx="132" cy="112" r="9.5" fill="#231D29"/>
            <circle cx="129" cy="108" r="3.5" fill="#FFFFFF"/>
            <ellipse cx="146" cy="130" rx="10" ry="6.5" fill="#FF85A9" opacity="0.6"/>
            <path d="M84,142 Q98,150 112,142" fill="none" stroke="#7A401B" stroke-width="3.8" stroke-linecap="round"/>
          </g>`
      }
    ]
  },

  {
    id: 'zebra',
    level: 24,
    name: 'Zebra',
    category: 'herbivora',
    categoryLabel: 'Herbivora',
    soundType: 'zebra',
    onomatopoeia: 'Hiiiihaa!',
    fact: 'Hiiiihaa! Zebra adalah hewan herbivora pemakan rumput dengan garis belang hitam putih yang unik!',
    narrationComplete: 'Horee! Ini Zebra! Zebra suka makan rumput di padang sabana dan punya belang hitam putih unik!',
    parts: [
      {
        id: 'zebra-body',
        label: 'Badan Belang',
        z: 1,
        bbox: [152, 134, 206, 152],
        outlinePath: 'M162,148 L310,148 C328,162 328,224 308,240 L302,280 L274,280 L270,242 L212,242 L206,280 L176,280 L166,220 Z',
        svg: `
          <g class="paper-part">
            <!-- Tail -->
            <path d="M316,178 Q348,188 342,222" fill="none" stroke="#FFFDF9" stroke-width="10" stroke-linecap="round"/>
            <ellipse cx="342" cy="226" rx="9" ry="14" fill="#231D29"/>
            <!-- Back Legs -->
            <rect x="206" y="216" width="26" height="62" rx="11" fill="#E8E4DC"/>
            <rect x="282" y="216" width="26" height="62" rx="11" fill="#E8E4DC"/>
            <!-- White Zebra Body -->
            <rect x="160" y="144" width="160" height="96" rx="44" fill="#FFFDF9"/>
            <!-- Crisp Black Stripes -->
            <polygon points="196,144 214,144 205,212" fill="#231D29"/>
            <polygon points="228,144 246,144 237,220" fill="#231D29"/>
            <polygon points="260,144 278,144 269,214" fill="#231D29"/>
            <polygon points="292,152 312,162 290,192" fill="#231D29"/>
            <!-- Front Legs & Hooves -->
            <rect x="176" y="216" width="28" height="64" rx="12" fill="#FFFDF9"/>
            <rect x="266" y="216" width="28" height="64" rx="12" fill="#FFFDF9"/>
            <rect x="176" y="266" width="28" height="14" rx="5" fill="#231D29"/>
            <rect x="266" y="266" width="28" height="14" rx="5" fill="#231D29"/>
          </g>`
      },
      {
        id: 'zebra-head',
        label: 'Kepala & Surai',
        z: 2,
        bbox: [54, 48, 152, 154],
        outlinePath: 'M98,54 L178,54 L196,184 L126,184 L74,154 C54,136 62,102 98,54 Z',
        svg: `
          <g class="paper-part">
            <!-- Upright Striped Zebra Mane -->
            <polygon points="154,60 184,72 172,90 194,106 178,124 198,142 180,164 156,164" fill="#231D29"/>
            <!-- Neck -->
            <path d="M124,104 L172,104 L184,186 L124,186 Z" fill="#FFFDF9"/>
            <polygon points="124,134 176,126 178,140 124,148" fill="#231D29"/>
            <polygon points="124,160 180,152 182,166 124,174" fill="#231D29"/>
            <!-- Ears -->
            <ellipse cx="122" cy="70" rx="11" ry="22" transform="rotate(-14 122 70)" fill="#FFFDF9"/>
            <ellipse cx="154" cy="70" rx="11" ry="22" transform="rotate(14 154 70)" fill="#231D29"/>
            <!-- Head & Snout -->
            <rect x="64" y="84" width="108" height="66" rx="32" fill="#FFFDF9"/>
            <rect x="60" y="96" width="44" height="52" rx="22" fill="#3B3642"/>
            <!-- Stripes on Head -->
            <polygon points="128,84 144,84 136,112" fill="#231D29"/>
            <!-- Eye & Smile -->
            <circle cx="122" cy="112" r="9.5" fill="#231D29"/>
            <circle cx="119" cy="108" r="3.5" fill="#FFFFFF"/>
            <circle cx="76" cy="118" r="4.5" fill="#E2E8F0"/>
            <path d="M68,136 Q84,146 98,136" fill="none" stroke="#FFFDF9" stroke-width="3.8" stroke-linecap="round"/>
          </g>`
      }
    ]
  },

  {
    id: 'koala',
    level: 25,
    name: 'Koala',
    category: 'herbivora',
    categoryLabel: 'Herbivora',
    soundType: 'koala',
    onomatopoeia: 'Mmmm!',
    fact: 'Mmmm! Koala adalah hewan herbivora imut yang suka memeluk pohon dan makan daun eukaliptus!',
    narrationComplete: 'Horee! Ini Koala! Koala imut sekali, suka memeluk pohon, dan makan daun eukaliptus!',
    parts: [
      {
        id: 'koala-body',
        label: 'Badan & Daun',
        z: 1,
        bbox: [112, 146, 178, 146],
        outlinePath: 'M122,162 L278,162 C290,218 268,284 200,284 C132,284 110,218 122,162 Z',
        svg: `
          <g class="paper-part">
            <!-- Round Cozy Koala Body -->
            <ellipse cx="200" cy="216" rx="64" ry="62" fill="#94A3B8"/>
            <ellipse cx="200" cy="222" rx="40" ry="42" fill="#F1F5F9"/>
            <!-- Hugging Arms -->
            <ellipse cx="136" cy="202" rx="22" ry="30" transform="rotate(24 136 202)" fill="#7B8BA1"/>
            <ellipse cx="264" cy="202" rx="22" ry="30" transform="rotate(-24 264 202)" fill="#7B8BA1"/>
            <!-- Eucalyptus Leaf Branch -->
            <path d="M168,224 Q200,206 238,222" fill="none" stroke="#7A4E24" stroke-width="6" stroke-linecap="round"/>
            <ellipse cx="182" cy="208" rx="16" ry="9" transform="rotate(-22 182 208)" fill="#2FD46A"/>
            <ellipse cx="218" cy="206" rx="16" ry="9" transform="rotate(18 218 206)" fill="#4CE882"/>
            <!-- Paws -->
            <ellipse cx="164" cy="268" rx="26" ry="18" fill="#7B8BA1"/>
            <ellipse cx="236" cy="268" rx="26" ry="18" fill="#7B8BA1"/>
          </g>`
      },
      {
        id: 'koala-head',
        label: 'Kepala',
        z: 2,
        bbox: [98, 46, 204, 130],
        outlinePath: 'M106,100 C106,62 152,52 200,52 C248,52 294,62 294,100 C294,144 252,172 200,172 C148,172 106,144 106,100 Z',
        svg: `
          <g class="paper-part">
            <!-- Big Fluffy Koala Ears -->
            <circle cx="134" cy="100" r="34" fill="#8B9BB0"/>
            <circle cx="134" cy="100" r="20" fill="#FFFDF9"/>
            <circle cx="266" cy="100" r="34" fill="#8B9BB0"/>
            <circle cx="266" cy="100" r="20" fill="#FFFDF9"/>
            <!-- Round Koala Head -->
            <ellipse cx="200" cy="116" rx="60" ry="52" fill="#A0B0C4"/>
            <path d="M200,64 A60,52 0 0,1 200,168 Z" fill="#8899B0" opacity="0.26"/>
            <!-- Iconic Big Oval Dark Nose -->
            <ellipse cx="200" cy="122" rx="16" ry="22" fill="#334155"/>
            <ellipse cx="195" cy="114" rx="4.5" ry="7" fill="#64748B" opacity="0.6"/>
            <!-- Sweet Eyes & Cheeks -->
            <circle cx="168" cy="114" r="9.5" fill="#231D29"/>
            <circle cx="165" cy="110" r="3.5" fill="#FFFFFF"/>
            <circle cx="232" cy="114" r="9.5" fill="#231D29"/>
            <circle cx="229" cy="110" r="3.5" fill="#FFFFFF"/>
            <ellipse cx="158" cy="134" rx="11" ry="7" fill="#FF85B3" opacity="0.62"/>
            <ellipse cx="242" cy="134" rx="11" ry="7" fill="#FF85B3" opacity="0.62"/>
            <path d="M188,150 Q200,158 212,150" fill="none" stroke="#334155" stroke-width="3.8" stroke-linecap="round"/>
          </g>`
      }
    ]
  },

  /* ========================================================
     AMFIBI (LEVEL 26–30)
  ======================================================== */
  {
    id: 'katak',
    level: 26,
    name: 'Katak',
    category: 'amfibi',
    categoryLabel: 'Amfibi',
    soundType: 'frog',
    onomatopoeia: 'Krok krok!',
    fact: 'Krok krok! Katak adalah hewan amfibi yang bisa hidup di air dan di darat serta pandai melompat tinggi!',
    narrationComplete: 'Horee! Ini Katak! Krok krok! Katak adalah hewan amfibi yang bisa hidup di air dan di darat!',
    parts: [
      {
        id: 'katak-legs',
        label: 'Badan & Kaki',
        z: 1,
        bbox: [84, 152, 232, 138],
        outlinePath: 'M94,202 C110,164 290,164 306,202 C314,252 294,282 200,282 C106,282 86,252 94,202 Z',
        svg: `
          <g class="paper-part">
            <!-- Springy Folded Hind Frog Legs -->
            <ellipse cx="122" cy="236" rx="34" ry="26" transform="rotate(-18 122 236)" fill="#24B84D"/>
            <ellipse cx="278" cy="236" rx="34" ry="26" transform="rotate(18 278 236)" fill="#24B84D"/>
            <!-- Webbed Feet -->
            <path d="M90,276 L136,276 L124,254 L102,254 Z" fill="#1EA342"/>
            <path d="M264,276 L310,276 L298,254 L276,254 Z" fill="#1EA342"/>
            <!-- Plump Lime Frog Body -->
            <ellipse cx="200" cy="218" rx="76" ry="58" fill="#46DF5C"/>
            <ellipse cx="200" cy="228" rx="50" ry="38" fill="#D9FF8A"/>
            <!-- Front Little Legs -->
            <rect x="156" y="218" width="22" height="60" rx="11" fill="#32C74B"/>
            <rect x="222" y="218" width="22" height="60" rx="11" fill="#32C74B"/>
          </g>`
      },
      {
        id: 'katak-head',
        label: 'Kepala & Mata',
        z: 2,
        bbox: [106, 48, 188, 136],
        outlinePath: 'M122,74 C122,52 170,52 174,82 L226,82 C230,52 278,52 278,74 C290,124 268,176 200,176 C132,176 110,124 122,74 Z',
        svg: `
          <g class="paper-part">
            <!-- Bulging Top Frog Eyes -->
            <circle cx="150" cy="84" r="30" fill="#46DF5C"/>
            <circle cx="250" cy="84" r="30" fill="#46DF5C"/>
            <circle cx="150" cy="84" r="20" fill="#FFFDF7"/>
            <circle cx="250" cy="84" r="20" fill="#FFFDF7"/>
            <circle cx="150" cy="84" r="11" fill="#231D29"/>
            <circle cx="250" cy="84" r="11" fill="#231D29"/>
            <circle cx="146" cy="80" r="4" fill="#FFFFFF"/>
            <circle cx="246" cy="80" r="4" fill="#FFFFFF"/>
            <!-- Wide Smiling Frog Head -->
            <ellipse cx="200" cy="134" rx="82" ry="44" fill="#52EB68"/>
            <ellipse cx="144" cy="142" rx="14" ry="9" fill="#FF7EA5" opacity="0.65"/>
            <ellipse cx="256" cy="142" rx="14" ry="9" fill="#FF7EA5" opacity="0.65"/>
            <!-- Big Joyful Frog Smile -->
            <path d="M142,140 Q200,174 258,140" fill="none" stroke="#187A2B" stroke-width="5.5" stroke-linecap="round"/>
          </g>`
      }
    ]
  },

  {
    id: 'kodok',
    level: 27,
    name: 'Kodok',
    category: 'amfibi',
    categoryLabel: 'Amfibi',
    soundType: 'toad',
    onomatopoeia: 'Kung kong!',
    fact: 'Kung kong! Kodok adalah hewan amfibi bertubuh gemuk dengan kulit berbintik yang suka bernyanyi saat hujan!',
    narrationComplete: 'Horee! Ini Kodok! Kung kong! Kodok hewan amfibi bertubuh gemuk yang suka bernyanyi saat hujan!',
    parts: [
      {
        id: 'kodok-body',
        label: 'Badan Gemuk',
        z: 1,
        bbox: [88, 148, 224, 140],
        outlinePath: 'M98,200 C114,158 286,158 302,200 C312,254 286,282 200,282 C114,282 88,254 98,200 Z',
        svg: `
          <g class="paper-part">
            <!-- Sturdy Toad Legs -->
            <ellipse cx="122" cy="240" rx="34" ry="26" fill="#9E7B2F"/>
            <ellipse cx="278" cy="240" rx="34" ry="26" fill="#9E7B2F"/>
            <!-- Plump Olive-Amber Body -->
            <ellipse cx="200" cy="216" rx="84" ry="62" fill="#B8943B"/>
            <!-- Cream Singing Throat/Belly Pouch -->
            <ellipse cx="200" cy="224" rx="56" ry="42" fill="#FFF0BF"/>
            <!-- Textured Paper Spots -->
            <circle cx="136" cy="198" r="10" fill="#8C6A22"/>
            <circle cx="264" cy="198" r="10" fill="#8C6A22"/>
            <circle cx="146" cy="224" r="8" fill="#8C6A22"/>
            <circle cx="254" cy="224" r="8" fill="#8C6A22"/>
            <rect x="158" y="224" width="24" height="54" rx="11" fill="#A6822E"/>
            <rect x="218" y="224" width="24" height="54" rx="11" fill="#A6822E"/>
          </g>`
      },
      {
        id: 'kodok-head',
        label: 'Kepala',
        z: 2,
        bbox: [106, 56, 188, 128],
        outlinePath: 'M122,82 C126,58 172,62 178,86 L222,86 C228,62 274,58 278,82 C292,130 268,176 200,176 C132,176 108,130 122,82 Z',
        svg: `
          <g class="paper-part">
            <!-- Golden Toad Eyes -->
            <circle cx="152" cy="92" r="28" fill="#B8943B"/>
            <circle cx="248" cy="92" r="28" fill="#B8943B"/>
            <circle cx="152" cy="92" r="18" fill="#FFE066"/>
            <circle cx="248" cy="92" r="18" fill="#FFE066"/>
            <circle cx="152" cy="92" r="10" fill="#231D29"/>
            <circle cx="248" cy="92" r="10" fill="#231D29"/>
            <circle cx="148" cy="88" r="3.8" fill="#FFFFFF"/>
            <circle cx="244" cy="88" r="3.8" fill="#FFFFFF"/>
            <!-- Broad Toad Head -->
            <ellipse cx="200" cy="136" rx="82" ry="42" fill="#C9A447"/>
            <circle cx="192" cy="122" r="4" fill="#6E5216"/>
            <circle cx="208" cy="122" r="4" fill="#6E5216"/>
            <path d="M148,144 Q200,168 252,144" fill="none" stroke="#6E5216" stroke-width="5" stroke-linecap="round"/>
            <ellipse cx="146" cy="144" rx="12" ry="8" fill="#FF85A9" opacity="0.58"/>
            <ellipse cx="254" cy="144" rx="12" ry="8" fill="#FF85A9" opacity="0.58"/>
          </g>`
      }
    ]
  },

  {
    id: 'salamander',
    level: 28,
    name: 'Salamander',
    category: 'amfibi',
    categoryLabel: 'Amfibi',
    soundType: 'salamander',
    onomatopoeia: 'Plip plip!',
    fact: 'Plip plip! Salamander adalah hewan amfibi bertubuh lentur berbintik cerah yang suka tempat sejuk dan berair!',
    narrationComplete: 'Horee! Ini Salamander! Salamander adalah hewan amfibi berbintik kuning cerah yang suka tempat sejuk!',
    parts: [
      {
        id: 'salamander-body',
        label: 'Badan & Ekor',
        z: 1,
        bbox: [148, 128, 224, 146],
        outlinePath: 'M158,162 L278,162 C318,162 356,144 366,174 C360,214 318,228 272,228 L266,266 L176,266 L160,224 Z',
        svg: `
          <g class="paper-part">
            <!-- Long Curving Fire-Orange Tail -->
            <path d="M266,192 C318,196 346,162 358,146 C366,174 344,218 282,222 Z" fill="#FF6B1A"/>
            <!-- Little Legs -->
            <rect x="174" y="216" width="24" height="48" rx="10" fill="#E6540A"/>
            <rect x="250" y="216" width="24" height="48" rx="10" fill="#E6540A"/>
            <!-- Sleek Spotted Body -->
            <rect x="154" y="156" width="142" height="72" rx="34" fill="#FF7B1C"/>
            <!-- Bright Sunny Yellow Spots -->
            <circle cx="192" cy="182" r="12" fill="#FFE63B"/>
            <circle cx="228" cy="176" r="14" fill="#FFE63B"/>
            <circle cx="264" cy="186" r="11" fill="#FFE63B"/>
            <circle cx="308" cy="194" r="9" fill="#FFE63B"/>
            <circle cx="334" cy="178" r="7" fill="#FFE63B"/>
          </g>`
      },
      {
        id: 'salamander-head',
        label: 'Kepala',
        z: 2,
        bbox: [48, 126, 134, 108],
        outlinePath: 'M54,180 C54,142 104,132 174,148 L174,226 C104,234 54,218 54,180 Z',
        svg: `
          <g class="paper-part">
            <!-- Cute Rounded Salamander Head -->
            <ellipse cx="116" cy="180" rx="62" ry="44" fill="#FF8524"/>
            <circle cx="136" cy="156" r="9" fill="#FFE63B"/>
            <!-- Big Expressive Eye & Smile -->
            <circle cx="96" cy="168" r="13" fill="#FFFDF7"/>
            <circle cx="94" cy="168" r="8" fill="#231D29"/>
            <circle cx="91" cy="164" r="3" fill="#FFFFFF"/>
            <ellipse cx="114" cy="192" rx="11" ry="7" fill="#FF5C8A" opacity="0.62"/>
            <path d="M58,192 Q80,210 104,198" fill="none" stroke="#9E3300" stroke-width="4.5" stroke-linecap="round"/>
          </g>`
      }
    ]
  },

  {
    id: 'axolotl',
    level: 29,
    name: 'Axolotl',
    category: 'amfibi',
    categoryLabel: 'Amfibi',
    soundType: 'axolotl',
    onomatopoeia: 'Blub blub!',
    fact: 'Blub blub! Axolotl adalah amfibi air berwarna pink imut dengan insang berbulu seperti mahkota dan selalu tersenyum!',
    narrationComplete: 'Horee! Ini Axolotl! Axolotl adalah amfibi air berwarna pink imut yang selalu tersenyum!',
    parts: [
      {
        id: 'axolotl-body',
        label: 'Badan & Ekor',
        z: 1,
        bbox: [158, 126, 212, 146],
        outlinePath: 'M166,154 L286,154 L364,174 L364,218 L286,232 L268,266 L176,266 L166,226 Z',
        svg: `
          <g class="paper-part">
            <!-- Translucent Pink Tail Fin -->
            <path d="M244,158 C294,142 350,158 366,192 C350,224 294,238 244,224 Z" fill="#FFB8D9"/>
            <path d="M254,174 L352,192 L254,210 Z" fill="#FF94C4"/>
            <!-- Little Pink Legs -->
            <rect x="180" y="216" width="24" height="48" rx="11" fill="#FF94C4"/>
            <rect x="248" y="216" width="24" height="48" rx="11" fill="#FF94C4"/>
            <!-- Soft Pink Body -->
            <rect x="162" y="156" width="128" height="72" rx="36" fill="#FFAFD4"/>
            <ellipse cx="222" cy="214" rx="44" ry="16" fill="#FFE3F1"/>
          </g>`
      },
      {
        id: 'axolotl-head',
        label: 'Kepala & Insang',
        z: 2,
        bbox: [44, 78, 166, 152],
        outlinePath: 'M52,158 C52,108 102,84 156,84 C190,84 204,124 204,160 C204,202 174,224 128,224 C80,224 52,196 52,158 Z',
        svg: `
          <g class="paper-part">
            <!-- Feathery Magenta External Gills (Left & Right) -->
            <path d="M160,126 L194,94 M168,144 L204,132 M168,164 L200,174" stroke="#FF4596" stroke-width="11" stroke-linecap="round"/>
            <path d="M96,126 L62,94 M88,144 L52,132 M88,164 L56,174" stroke="#FF4596" stroke-width="11" stroke-linecap="round"/>
            <!-- Adorable Round Pink Axolotl Head -->
            <ellipse cx="128" cy="164" rx="56" ry="48" fill="#FFB5D8"/>
            <ellipse cx="128" cy="176" rx="42" ry="30" fill="#FFD4E9" opacity="0.65"/>
            <!-- Sparkling Cute Eyes & Iconic Wide Smile -->
            <circle cx="104" cy="158" r="9.5" fill="#231D29"/>
            <circle cx="101" cy="154" r="3.5" fill="#FFFFFF"/>
            <circle cx="152" cy="158" r="9.5" fill="#231D29"/>
            <circle cx="149" cy="154" r="3.5" fill="#FFFFFF"/>
            <ellipse cx="92" cy="174" rx="10" ry="6.5" fill="#FF5C9E" opacity="0.55"/>
            <ellipse cx="164" cy="174" rx="10" ry="6.5" fill="#FF5C9E" opacity="0.55"/>
            <path d="M104,180 Q128,198 152,180" fill="none" stroke="#B8296B" stroke-width="4.5" stroke-linecap="round"/>
          </g>`
      }
    ]
  },

  {
    id: 'kadalair',
    level: 30,
    name: 'Kadal Air',
    category: 'amfibi',
    categoryLabel: 'Amfibi',
    soundType: 'newt',
    onomatopoeia: 'Cip cip!',
    fact: 'Cip cip! Kadal air adalah amfibi warna-warni berperut oranye cerah yang jago berenang di kolam!',
    narrationComplete: 'Horee! Ini Kadal Air! Kadal air adalah amfibi berperut oranye cerah yang jago berenang!',
    parts: [
      {
        id: 'kadalair-body',
        label: 'Badan & Ekor',
        z: 1,
        bbox: [152, 126, 220, 146],
        outlinePath: 'M162,154 L288,154 L366,174 L366,216 L284,230 L268,266 L176,266 L162,224 Z',
        svg: `
          <g class="paper-part">
            <!-- Wavy Teal Dorsal Crest -->
            <path d="M166,156 Q188,130 212,154 Q236,130 260,154 Q284,136 308,162 Q334,150 356,178 L348,194 L166,194 Z" fill="#18B8B0"/>
            <!-- Swim Tail -->
            <path d="M262,164 C308,164 346,176 368,194 C346,216 306,226 262,226 Z" fill="#129E97"/>
            <!-- Little Legs -->
            <rect x="178" y="214" width="24" height="50" rx="10" fill="#0F8781"/>
            <rect x="248" y="214" width="24" height="50" rx="10" fill="#0F8781"/>
            <!-- Main Teal Body & Bright Orange Belly -->
            <rect x="158" y="156" width="136" height="72" rx="34" fill="#1ECAC1"/>
            <path d="M164,198 L292,198 C286,218 268,228 244,228 L194,228 C174,228 166,216 164,198 Z" fill="#FF9824"/>
            <!-- Cute Orange Spots -->
            <circle cx="204" cy="176" r="8" fill="#FFE047"/>
            <circle cx="238" cy="174" r="9" fill="#FFE047"/>
            <circle cx="270" cy="180" r="7" fill="#FFE047"/>
          </g>`
      },
      {
        id: 'kadalair-head',
        label: 'Kepala',
        z: 2,
        bbox: [48, 128, 134, 108],
        outlinePath: 'M54,182 C54,144 104,134 174,150 L174,226 C104,234 54,220 54,182 Z',
        svg: `
          <g class="paper-part">
            <!-- Rounded Teal Newt Head -->
            <ellipse cx="116" cy="182" rx="60" ry="42" fill="#24D6CC"/>
            <path d="M62,198 L174,198 C166,216 144,224 116,224 C86,224 68,214 62,198 Z" fill="#FF9824"/>
            <!-- Bright Eye & Cheerful Smile -->
            <circle cx="96" cy="168" r="13" fill="#FFFDF7"/>
            <circle cx="94" cy="168" r="8" fill="#231D29"/>
            <circle cx="91" cy="164" r="3" fill="#FFFFFF"/>
            <ellipse cx="114" cy="190" rx="10" ry="6.5" fill="#FF6B9D" opacity="0.62"/>
            <path d="M60,194 Q82,210 106,198" fill="none" stroke="#0C615D" stroke-width="4.5" stroke-linecap="round"/>
          </g>`
      }
    ]
  }
];
