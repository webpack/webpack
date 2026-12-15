## tokenizes: tokens

```
ident[0,7] left-square-bracket[7,8] ident[8,12] right-square-bracket[12,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] whitespace[16,17] at-keyword[17,23|18,23] whitespace[23,24] ident[24,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] whitespace[32,33] at-keyword[33,42|34,42] whitespace[42,43] left-parenthesis[43,44] ident[44,51] colon[51,52] ident[52,56] right-parenthesis[56,57] whitespace[57,58] left-curly-bracket[58,59] right-curly-bracket[59,60] whitespace[60,61] at-keyword[61,67|62,67] whitespace[67,68] ident[68,73] whitespace[73,74] left-curly-bracket[74,75] right-curly-bracket[75,76] whitespace[76,77] at-keyword[77,87|78,87] whitespace[87,88] ident[88,93] whitespace[93,94] left-curly-bracket[94,95] whitespace[95,96] ident[96,100] whitespace[100,101] left-curly-bracket[101,102] right-curly-bracket[102,103] whitespace[103,104] percentage[104,107|104,106]integer whitespace[107,108] left-curly-bracket[108,109] right-curly-bracket[109,110] whitespace[110,111] ident[111,113] whitespace[113,114] left-curly-bracket[114,115] right-curly-bracket[115,116] whitespace[116,117] right-curly-bracket[117,118] whitespace[118,119] delim[119,120] ident[120,126] whitespace[126,127] left-curly-bracket[127,128] whitespace[128,129] delim[129,130] whitespace[130,131] delim[131,132] whitespace[132,133] delim[133,134] ident[134,139] whitespace[139,140] left-curly-bracket[140,141] right-curly-bracket[141,142] whitespace[142,143] at-keyword[143,149|144,149] whitespace[149,150] ident[150,156] whitespace[156,157] left-curly-bracket[157,158] right-curly-bracket[158,159] whitespace[159,160] right-curly-bracket[160,161] whitespace[161,162] delim[162,163] ident[163,175] whitespace[175,176] left-curly-bracket[176,177] whitespace[177,178] comment[178,188|180,186|178,180]/* whitespace[188,189] right-curly-bracket[189,190] whitespace[190,191] end=191
```

## parses: tree

```
Stylesheet[0,191]
  rules[0]: QualifiedRule[0,16] block[14,16]
    prelude[0]: Ident[0,7] value="details"
    prelude[1]: SimpleBlock[7,13] value="["
      value: Ident[8,12] value="open"
    prelude[2]: Whitespace[13,14] value=" "
  rules[1]: AtRule[17,32] name="media" name[18,23] block[30,32]
    prelude[0]: Whitespace[23,24] value=" "
    prelude[1]: Ident[24,29] value="print"
    prelude[2]: Whitespace[29,30] value=" "
  rules[2]: AtRule[33,60] name="supports" name[34,42] block[58,60]
    prelude[0]: Whitespace[42,43] value=" "
    prelude[1]: SimpleBlock[43,57] value="("
      value[0]: Ident[44,51] value="display"
      value[1]: Colon[51,52] value=":"
      value[2]: Ident[52,56] value="grid"
    prelude[2]: Whitespace[57,58] value=" "
  rules[3]: AtRule[61,76] name="layer" name[62,67] block[74,76]
    prelude[0]: Whitespace[67,68] value=" "
    prelude[1]: Ident[68,73] value="empty"
    prelude[2]: Whitespace[73,74] value=" "
  rules[4]: AtRule[77,118] name="keyframes" name[78,87] block[94,118]
    prelude[0]: Whitespace[87,88] value=" "
    prelude[1]: Ident[88,93] value="pulse"
    prelude[2]: Whitespace[93,94] value=" "
    rules[0]: QualifiedRule[96,103] block[101,103]
      prelude[0]: Ident[96,100] value="from"
      prelude[1]: Whitespace[100,101] value=" "
    rules[1]: QualifiedRule[104,110] block[108,110]
      prelude[0]: Percentage[104,107] value=50 integer value[104,106]
      prelude[1]: Whitespace[107,108] value=" "
    rules[2]: QualifiedRule[111,116] block[114,116]
      prelude[0]: Ident[111,113] value="to"
      prelude[1]: Whitespace[113,114] value=" "
  rules[5]: QualifiedRule[119,161] block[127,161]
    prelude[0]: Delim[119,120] value="."
    prelude[1]: Ident[120,126] value="parent"
    prelude[2]: Whitespace[126,127] value=" "
    rules[0]: QualifiedRule[129,142] block[140,142]
      prelude[0]: Delim[129,130] value="&"
      prelude[1]: Whitespace[130,131] value=" "
      prelude[2]: Delim[131,132] value=">"
      prelude[3]: Whitespace[132,133] value=" "
      prelude[4]: Delim[133,134] value="."
      prelude[5]: Ident[134,139] value="child"
      prelude[6]: Whitespace[139,140] value=" "
    rules[1]: AtRule[143,159] name="media" name[144,149] block[157,159]
      prelude[0]: Whitespace[149,150] value=" "
      prelude[1]: Ident[150,156] value="screen"
      prelude[2]: Whitespace[156,157] value=" "
  rules[6]: QualifiedRule[162,190] block[176,190]
    prelude[0]: Delim[162,163] value="."
    prelude[1]: Ident[163,175] value="comment-only"
    prelude[2]: Whitespace[175,176] value=" "
```

## prints {"mode":"beautify"}: code

```
details[open] {
}
@media print {
}
@supports (display: grid) {
}
@layer empty {
}
@keyframes pulse {
  from {
  }
  50% {
  }
  to {
  }
}
.parent {
  & > .child {
  }
  @media screen {
  }
}
.comment-only {
  /* note */
}

```

## prints {"mode":"minify"}: code

```
@layer empty{}@keyframes pulse{}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
details[open] {
}
@media print {
}
@supports (display: grid) {
}
@layer empty {
}
@keyframes pulse {
    from {
    }
    50% {
    }
    to {
    }
}
.parent {
    & > .child {
    }
    @media screen {
    }
}
.comment-only {
    /* note */
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
@layer empty{}@keyframes pulse{}
```

## prints {"mode":"copy"}: code

```
details[open] {}
@media print {}
@supports (display:grid) {}
@layer empty {}
@keyframes pulse { from {} 50% {} to {} }
.parent { & > .child {} @media screen {} }
.comment-only { /* note */ }

```
