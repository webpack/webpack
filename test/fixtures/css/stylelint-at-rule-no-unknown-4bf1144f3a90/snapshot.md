## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] percentage[24,26|24,25]integer whitespace[26,27] left-curly-bracket[27,28] whitespace[28,29] ident[29,32] colon[32,33] whitespace[33,34] number[34,35]integer semicolon[35,36] whitespace[36,37] ident[37,41] colon[41,42] whitespace[42,43] number[43,44]integer semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] whitespace[47,48] percentage[48,51|48,50]integer whitespace[51,52] left-curly-bracket[52,53] whitespace[53,54] ident[54,57] colon[57,58] whitespace[58,59] dimension[59,63|59,61|61,63]integer semicolon[63,64] whitespace[64,65] right-curly-bracket[65,66] whitespace[66,67] percentage[67,70|67,69]integer comma[70,71] whitespace[71,72] percentage[72,76|72,75]integer whitespace[76,77] left-curly-bracket[77,78] whitespace[78,79] ident[79,82] colon[82,83] whitespace[83,84] dimension[84,89|84,87|87,89]integer semicolon[89,90] whitespace[90,91] ident[91,95] colon[95,96] whitespace[96,97] percentage[97,101|97,100]integer semicolon[101,102] whitespace[102,103] right-curly-bracket[103,104] whitespace[104,105] right-curly-bracket[105,106] end=106
```

## parses: tree

```
Stylesheet[0,106]
  rules: AtRule[0,106] name="keyframes" name[1,10] block[22,106]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,21] value="identifier"
    prelude[2]: Whitespace[21,22] value=" "
    rules[0]: QualifiedRule[24,47] block[27,47]
      prelude[0]: Percentage[24,26] value=0 integer value[24,25]
      prelude[1]: Whitespace[26,27] value=" "
      declarations[0]: Declaration[29,35] name="top" name[29,32] value[34,35]
        value: Number[34,35] value=0 integer value[34,35]
      declarations[1]: Declaration[37,44] name="left" name[37,41] value[43,44]
        value: Number[43,44] value=0 integer value[43,44]
    rules[1]: QualifiedRule[48,66] block[52,66]
      prelude[0]: Percentage[48,51] value=30 integer value[48,50]
      prelude[1]: Whitespace[51,52] value=" "
      declarations: Declaration[54,63] name="top" name[54,57] value[59,63]
        value: Dimension[59,63] name="px" value=50 integer name[61,63] value[59,61]
    rules[2]: QualifiedRule[67,104] block[77,104]
      prelude[0]: Percentage[67,70] value=68 integer value[67,69]
      prelude[1]: Comma[70,71] value=","
      prelude[2]: Whitespace[71,72] value=" "
      prelude[3]: Percentage[72,76] value=100 integer value[72,75]
      prelude[4]: Whitespace[76,77] value=" "
      declarations[0]: Declaration[79,89] name="top" name[79,82] value[84,89]
        value: Dimension[84,89] name="px" value=100 integer name[87,89] value[84,87]
      declarations[1]: Declaration[91,101] name="left" name[91,95] value[97,101]
        value: Percentage[97,101] value=100 integer value[97,100]
```

## prints {"mode":"beautify"}: code

```
@keyframes identifier {
  0% {
    top: 0;
    left: 0;
  }
  30% {
    top: 50px;
  }
  68%,
  100% {
    top: 100px;
    left: 100%;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes identifier{0%{top:0;left:0}30%{top:50px}68%,to{top:100px;left:100%}}
```

## prints {"mode":"copy"}: code

```
@keyframes identifier { 0% { top: 0; left: 0; } 30% { top: 50px; } 68%, 100% { top: 100px; left: 100%; } }
```
