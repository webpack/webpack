## tokenizes: tokens

```
comment[0,138|2,136|0,2]/* whitespace[138,140] comment[140,183|142,181|140,142]/* whitespace[183,184] delim[184,185] ident[185,188] whitespace[188,189] left-curly-bracket[189,190] whitespace[190,191] ident[191,202] colon[202,203] whitespace[203,204] ident[204,208] whitespace[208,209] right-curly-bracket[209,210] whitespace[210,211] comment[211,272|213,270|211,213]/* whitespace[272,273] delim[273,274] ident[274,277] whitespace[277,278] left-curly-bracket[278,279] whitespace[279,280] ident[280,301] colon[301,302] whitespace[302,303] dimension[303,306|303,304|304,306]integer semicolon[306,307] whitespace[307,308] ident[308,321] colon[321,322] whitespace[322,323] dimension[323,326|323,324|324,326]integer whitespace[326,327] right-curly-bracket[327,328] whitespace[328,329] comment[329,362|331,360|329,331]/* whitespace[362,363] at-keyword[363,373|364,373] whitespace[373,374] ident[374,378] whitespace[378,379] left-curly-bracket[379,380] whitespace[380,381] ident[381,383] whitespace[383,384] left-curly-bracket[384,385] whitespace[385,386] ident[386,393] colon[393,394] whitespace[394,395] number[395,396]integer whitespace[396,397] right-curly-bracket[397,398] whitespace[398,399] right-curly-bracket[399,400] whitespace[400,401] comment[401,436|403,434|401,403]/* whitespace[436,437] delim[437,438] ident[438,441] colon[441,442] colon[442,443] ident[443,454] whitespace[454,455] left-curly-bracket[455,456] whitespace[456,457] ident[457,462] colon[462,463] whitespace[463,464] hash[464,468|465,468] whitespace[468,469] right-curly-bracket[469,470] whitespace[470,471] end=471
```

## parses: tree

```
Stylesheet[138,471]
  rules[0]: QualifiedRule[184,210] block[189,210]
    prelude[0]: Delim[184,185] value="."
    prelude[1]: Ident[185,188] value="t01"
    prelude[2]: Whitespace[188,189] value=" "
    declarations: Declaration[191,209] name="user-select" name[191,202] value[204,208]
      value: Ident[204,208] value="none"
  rules[1]: QualifiedRule[273,328] block[278,328]
    prelude[0]: Delim[273,274] value="."
    prelude[1]: Ident[274,277] value="t02"
    prelude[2]: Whitespace[277,278] value=" "
    declarations[0]: Declaration[280,306] name="-webkit-border-radius" name[280,301] value[303,306]
      value: Dimension[303,306] name="px" value=5 integer name[304,306] value[303,304]
    declarations[1]: Declaration[308,327] name="border-radius" name[308,321] value[323,326]
      value: Dimension[323,326] name="px" value=5 integer name[324,326] value[323,324]
  rules[2]: AtRule[363,400] name="keyframes" name[364,373] block[379,400]
    prelude[0]: Whitespace[373,374] value=" "
    prelude[1]: Ident[374,378] value="spin"
    prelude[2]: Whitespace[378,379] value=" "
    rules: QualifiedRule[381,398] block[384,398]
      prelude[0]: Ident[381,383] value="to"
      prelude[1]: Whitespace[383,384] value=" "
      declarations: Declaration[386,397] name="opacity" name[386,393] value[395,396]
        value: Number[395,396] value=1 integer value[395,396]
  rules[3]: QualifiedRule[437,470] block[455,470]
    prelude[0]: Delim[437,438] value="."
    prelude[1]: Ident[438,441] value="t03"
    prelude[2]: Colon[441,442] value=":"
    prelude[3]: Colon[442,443] value=":"
    prelude[4]: Ident[443,454] value="placeholder"
    prelude[5]: Whitespace[454,455] value=" "
    declarations: Declaration[457,469] name="color" name[457,462] value[464,468]
      value: Hash[464,468] value="999" name[465,468]
```

## prints {"mode":"minify"}: code

```
/*! nothing is added for the old targets */.t01{user-select:none}/*! and a prefix the targets no longer need is not dropped */.t02{-webkit-border-radius:5px;border-radius:5px}/*! an at-rule keeps to itself */@keyframes spin{to{opacity:1}}/*! and so does a pseudo-element */.t03::placeholder{color:#999}
```

## prints {"print":"cssMinify","environment":{"browsers":["chrome 40","firefox 40","safari 17.0"],"vendorPrefixes":false},"svg":false,"extractComments":false,"vendorPrefixes":false}: code

```
/*! nothing is added for the old targets */.t01{user-select:none}/*! and a prefix the targets no longer need is not dropped */.t02{-webkit-border-radius:5px;border-radius:5px}/*! an at-rule keeps to itself */@keyframes spin{to{opacity:1}}/*! and so does a pseudo-element */.t03::placeholder{color:#999}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":["/* The same browserslist target as `minimize-vendor-prefixes`, with prefixing\n   turned off — every prefix is left exactly as authored. */\n\n/*! nothing is added for the old targets */\n.t01 { user-select: none }\n/*! and a prefix the targets no longer need is not dropped */\n.t02 { -webkit-border-radius: 5px; border-radius: 5px }\n/*! an at-rule keeps to itself */\n@keyframes spin { to { opacity: 1 } }\n/*! and so does a pseudo-element */\n.t03::placeholder { color: #999 }\n"],"names":[],"mappings":"2CAIA,mFAEA,kFAEA,iEAEA"}
```
