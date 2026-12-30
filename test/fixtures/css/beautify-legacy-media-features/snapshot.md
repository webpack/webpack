## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,35] colon[35,36] whitespace[36,37] number[37,38]integer whitespace[38,46] right-parenthesis[46,47] whitespace[47,48] left-curly-bracket[48,49] right-curly-bracket[49,50] whitespace[50,51] at-keyword[51,57|52,57] whitespace[57,58] left-parenthesis[58,59] ident[59,86] colon[86,87] whitespace[87,88] number[88,89]integer whitespace[89,97] right-parenthesis[97,98] whitespace[98,99] left-curly-bracket[99,100] right-curly-bracket[100,101] whitespace[101,102] at-keyword[102,108|103,108] whitespace[108,109] left-parenthesis[109,110] ident[110,133] colon[133,134] whitespace[134,135] number[135,136]integer whitespace[136,144] right-parenthesis[144,145] whitespace[145,146] left-curly-bracket[146,147] right-curly-bracket[147,148] whitespace[148,149] at-keyword[149,155|150,155] whitespace[155,156] left-parenthesis[156,157] ident[157,184] colon[184,185] number[185,186]integer right-parenthesis[186,187] whitespace[187,188] left-curly-bracket[188,189] right-curly-bracket[189,190] whitespace[190,191] at-keyword[191,198|192,198] whitespace[198,199] string[199,206|200,205] whitespace[206,207] left-parenthesis[207,208] ident[208,235] colon[235,236] whitespace[236,237] number[237,238]integer whitespace[238,246] right-parenthesis[246,247] semicolon[247,248] whitespace[248,249] at-keyword[249,255|250,255] whitespace[255,256] left-parenthesis[256,257] ident[257,277] colon[277,278] whitespace[278,279] number[279,280]integer whitespace[280,288] right-parenthesis[288,289] whitespace[289,290] left-curly-bracket[290,291] right-curly-bracket[291,292] whitespace[292,293] end=293
```

## parses: tree

```
Stylesheet[0,293]
  rules[0]: AtRule[0,50] name="media" name[1,6] block[48,50]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,47] value="("
      value[0]: Ident[8,35] value="min--moz-device-pixel-ratio"
      value[1]: Colon[35,36] value=":"
      value[2]: Whitespace[36,37] value=" "
      value[3]: Number[37,38] value=2 integer value[37,38]
      value[4]: Whitespace[38,46] value="        "
    prelude[2]: Whitespace[47,48] value=" "
  rules[1]: AtRule[51,101] name="media" name[52,57] block[99,101]
    prelude[0]: Whitespace[57,58] value=" "
    prelude[1]: SimpleBlock[58,98] value="("
      value[0]: Ident[59,86] value="max--moz-device-pixel-ratio"
      value[1]: Colon[86,87] value=":"
      value[2]: Whitespace[87,88] value=" "
      value[3]: Number[88,89] value=2 integer value[88,89]
      value[4]: Whitespace[89,97] value="        "
    prelude[2]: Whitespace[98,99] value=" "
  rules[2]: AtRule[102,148] name="media" name[103,108] block[146,148]
    prelude[0]: Whitespace[108,109] value=" "
    prelude[1]: SimpleBlock[109,145] value="("
      value[0]: Ident[110,133] value="-moz-device-pixel-ratio"
      value[1]: Colon[133,134] value=":"
      value[2]: Whitespace[134,135] value=" "
      value[3]: Number[135,136] value=2 integer value[135,136]
      value[4]: Whitespace[136,144] value="        "
    prelude[2]: Whitespace[145,146] value=" "
  rules[3]: AtRule[149,190] name="media" name[150,155] block[188,190]
    prelude[0]: Whitespace[155,156] value=" "
    prelude[1]: SimpleBlock[156,187] value="("
      value[0]: Ident[157,184] value="MIN--MOZ-DEVICE-PIXEL-RATIO"
      value[1]: Colon[184,185] value=":"
      value[2]: Number[185,186] value=2 integer value[185,186]
    prelude[2]: Whitespace[187,188] value=" "
  rules[4]: AtRule[191,247] name="import" name[192,198]
    prelude[0]: Whitespace[198,199] value=" "
    prelude[1]: String[199,206] value="a.css" value[200,205]
    prelude[2]: Whitespace[206,207] value=" "
    prelude[3]: SimpleBlock[207,247] value="("
      value[0]: Ident[208,235] value="min--moz-device-pixel-ratio"
      value[1]: Colon[235,236] value=":"
      value[2]: Whitespace[236,237] value=" "
      value[3]: Number[237,238] value=2 integer value[237,238]
      value[4]: Whitespace[238,246] value="        "
  rules[5]: AtRule[249,292] name="media" name[250,255] block[290,292]
    prelude[0]: Whitespace[255,256] value=" "
    prelude[1]: SimpleBlock[256,289] value="("
      value[0]: Ident[257,277] value="min--unknown-feature"
      value[1]: Colon[277,278] value=":"
      value[2]: Whitespace[278,279] value=" "
      value[3]: Number[279,280] value=2 integer value[279,280]
      value[4]: Whitespace[280,288] value="        "
    prelude[2]: Whitespace[289,290] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min--moz-device-pixel-ratio: 2) {
}
@media (max--moz-device-pixel-ratio: 2) {
}
@media (-moz-device-pixel-ratio: 2) {
}
@media (min--moz-device-pixel-ratio: 2) {
}
@import "a.css" (min--moz-device-pixel-ratio: 2);
@media (min--unknown-feature: 2) {
}

```

## prints {"mode":"minify"}: code

```
@media (-moz-device-pixel-ratio>=2){}@media (-moz-device-pixel-ratio<=2){}@media (-moz-device-pixel-ratio:2){}@media (-moz-device-pixel-ratio>=2){}@import "a.css" (-moz-device-pixel-ratio>=2);@media (-unknown-feature>=2){}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
@media (min--moz-device-pixel-ratio: 2) {
}
@media (max--moz-device-pixel-ratio: 2) {
}
@media (-moz-device-pixel-ratio: 2) {
}
@media (min--moz-device-pixel-ratio: 2) {
}
@import "a.css"
  (min--moz-device-pixel-ratio: 2);
@media (min--unknown-feature: 2) {
}

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
@media (min--moz-device-pixel-ratio: 2) {
}
@media (max--moz-device-pixel-ratio: 2) {
}
@media (-moz-device-pixel-ratio: 2) {
}
@media (min--moz-device-pixel-ratio: 2) {
}
@import "a.css"
    (min--moz-device-pixel-ratio: 2);
@media (min--unknown-feature: 2) {
}

```

## prints {"mode":"beautify","transforms":{"foldCase":false},"source":"input.css"}: code

```
@media (min--moz-device-pixel-ratio: 2) {
}
@media (max--moz-device-pixel-ratio: 2) {
}
@media (-moz-device-pixel-ratio: 2) {
}
@media (MIN--MOZ-DEVICE-PIXEL-RATIO: 2) {
}
@import "a.css" (min--moz-device-pixel-ratio: 2);
@media (min--unknown-feature: 2) {
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
@media (-moz-device-pixel-ratio>=2){}@media (-moz-device-pixel-ratio<=2){}@media (-moz-device-pixel-ratio:2){}@media (-moz-device-pixel-ratio>=2){}@import "a.css" (-moz-device-pixel-ratio>=2);@media (-unknown-feature>=2){}
```

## prints {"mode":"copy"}: code

```
@media (min--moz-device-pixel-ratio: 2        ) {}
@media (max--moz-device-pixel-ratio: 2        ) {}
@media (-moz-device-pixel-ratio: 2        ) {}
@media (MIN--MOZ-DEVICE-PIXEL-RATIO:2) {}
@import "a.css" (min--moz-device-pixel-ratio: 2        );
@media (min--unknown-feature: 2        ) {}

```
