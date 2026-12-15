## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,21] percentage[21,23|21,22]integer comma[23,24] whitespace[24,27] percentage[27,31|27,30]integer whitespace[31,32] left-curly-bracket[32,33] whitespace[33,38] ident[38,45] colon[45,46] whitespace[46,47] number[47,51]number semicolon[51,52] whitespace[52,57] ident[57,66] colon[66,67] whitespace[67,68] function[68,74|68,73] number[74,78]number right-parenthesis[78,79] semicolon[79,80] whitespace[80,83] right-curly-bracket[83,84] whitespace[84,87] percentage[87,90|87,89]integer whitespace[90,91] left-curly-bracket[91,92] whitespace[92,97] ident[97,104] colon[104,105] whitespace[105,106] number[106,107]integer semicolon[107,108] whitespace[108,113] ident[113,122] colon[122,123] whitespace[123,124] function[124,130|124,129] number[130,131]integer right-parenthesis[131,132] semicolon[132,133] whitespace[133,136] right-curly-bracket[136,137] whitespace[137,138] right-curly-bracket[138,139] whitespace[139,141] delim[141,142] ident[142,147] whitespace[147,148] left-curly-bracket[148,149] whitespace[149,152] ident[152,161] colon[161,162] whitespace[162,163] ident[163,168] whitespace[168,169] dimension[169,173|169,172|172,173]number whitespace[173,174] ident[174,182] whitespace[182,183] ident[183,194] semicolon[194,195] whitespace[195,198] ident[198,210] colon[210,211] whitespace[211,212] function[212,222|212,221] ident[222,224] whitespace[224,225] ident[225,229] comma[229,230] whitespace[230,231] hash[231,235|232,235]# whitespace[235,236] percentage[236,239|236,238]integer comma[239,240] whitespace[240,241] hash[241,245|242,245] right-parenthesis[245,246] semicolon[246,247] whitespace[247,248] right-curly-bracket[248,249] whitespace[249,250] end=250
```

## parses: tree

```
Stylesheet[0,250]
  rules[0]: AtRule[0,139] name="keyframes" name[1,10] block[17,139]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,16] value="pulse"
    prelude[2]: Whitespace[16,17] value=" "
    rules[0]: QualifiedRule[21,84] block[32,84]
      prelude[0]: Percentage[21,23] value=0 integer value[21,22]
      prelude[1]: Comma[23,24] value=","
      prelude[2]: Whitespace[24,27] value="\n  "
      prelude[3]: Percentage[27,31] value=100 integer value[27,30]
      prelude[4]: Whitespace[31,32] value=" "
      declarations[0]: Declaration[38,51] name="opacity" name[38,45] value[47,51]
        value: Number[47,51] value=0.25 value[47,51]
      declarations[1]: Declaration[57,79] name="transform" name[57,66] value[68,79]
        value: Function[68,79] name="scale" name[68,73]
          value: Number[74,78] value=0.98 value[74,78]
    rules[1]: QualifiedRule[87,137] block[91,137]
      prelude[0]: Percentage[87,90] value=50 integer value[87,89]
      prelude[1]: Whitespace[90,91] value=" "
      declarations[0]: Declaration[97,107] name="opacity" name[97,104] value[106,107]
        value: Number[106,107] value=1 integer value[106,107]
      declarations[1]: Declaration[113,132] name="transform" name[113,122] value[124,132]
        value: Function[124,132] name="scale" name[124,129]
          value: Number[130,131] value=1 integer value[130,131]
  rules[1]: QualifiedRule[141,249] block[148,249]
    prelude[0]: Delim[141,142] value="."
    prelude[1]: Ident[142,147] value="badge"
    prelude[2]: Whitespace[147,148] value=" "
    declarations[0]: Declaration[152,194] name="animation" name[152,161] value[163,194]
      value[0]: Ident[163,168] value="pulse"
      value[1]: Whitespace[168,169] value=" "
      value[2]: Dimension[169,173] name="s" value=1.5 name[172,173] value[169,172]
      value[3]: Whitespace[173,174] value=" "
      value[4]: Ident[174,182] value="infinite"
      value[5]: Whitespace[182,183] value=" "
      value[6]: Ident[183,194] value="ease-in-out"
    declarations[1]: Declaration[198,246] name="border-color" name[198,210] value[212,246]
      value: Function[212,246] name="color-mix" name[212,221]
        value[0]: Ident[222,224] value="in"
        value[1]: Whitespace[224,225] value=" "
        value[2]: Ident[225,229] value="srgb"
        value[3]: Comma[229,230] value=","
        value[4]: Whitespace[230,231] value=" "
        value[5]: Hash[231,235] value="f00" id name[232,235]
        value[6]: Whitespace[235,236] value=" "
        value[7]: Percentage[236,239] value=30 integer value[236,238]
        value[8]: Comma[239,240] value=","
        value[9]: Whitespace[240,241] value=" "
        value[10]: Hash[241,245] value="00f" name[242,245]
```

## prints {"mode":"beautify"}: code

```
@keyframes pulse {
  0%, 100% {
    opacity: 0.25;
    transform: scale(0.98);
  }
  50% {
    opacity: 1;
    transform: scale(1);
  }
}
.badge {
  animation: pulse 1.5s infinite ease-in-out;
  border-color: color-mix(in srgb, #f00 30%, #00f);
}
```

## prints {"mode":"minify"}: code

```
@keyframes pulse{0%,to{opacity:.25;transform:scale(.98)}50%{opacity:1;transform:scale(1)}}.badge{border-color:color(srgb .3 0 .7);animation:pulse 1.5s infinite ease-in-out}
```

## prints {"mode":"copy"}: code

```
@keyframes pulse {
  0%,
  100% {
    opacity: 0.25;
    transform: scale(0.98);
  }
  50% {
    opacity: 1;
    transform: scale(1);
  }
}

.badge {
  animation: pulse 1.5s infinite ease-in-out;
  border-color: color-mix(in srgb, #f00 30%, #00f);
}

```
