## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] percentage[18,20|18,19]integer whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,26] colon[26,27] number[27,28]integer semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] whitespace[31,33] percentage[33,36|33,35]integer whitespace[36,37] left-curly-bracket[37,38] whitespace[38,39] ident[39,42] colon[42,43] dimension[43,47|43,45|45,47]integer semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] whitespace[50,51] right-curly-bracket[51,52] whitespace[52,53] at-keyword[53,59|54,59] whitespace[59,60] ident[60,66] whitespace[66,67] left-curly-bracket[67,68] whitespace[68,69] delim[69,70] ident[70,71] whitespace[71,72] left-curly-bracket[72,73] whitespace[73,74] ident[74,79] colon[79,80] ident[80,83] semicolon[83,84] whitespace[84,85] right-curly-bracket[85,86] whitespace[86,88] delim[88,89] ident[89,90] whitespace[90,91] left-curly-bracket[91,92] whitespace[92,93] ident[93,98] colon[98,99] ident[99,103] semicolon[103,104] whitespace[104,105] right-curly-bracket[105,106] whitespace[106,107] comment[107,121|109,119|107,109]/* whitespace[121,123] delim[123,124] ident[124,125] whitespace[125,126] left-curly-bracket[126,127] whitespace[127,128] ident[128,133] colon[133,134] ident[134,139] semicolon[139,140] whitespace[140,141] right-curly-bracket[141,142] whitespace[142,143] right-curly-bracket[143,144] whitespace[144,145] at-keyword[145,154|146,154] whitespace[154,155] left-parenthesis[155,156] ident[156,163] colon[163,164] ident[164,168] right-parenthesis[168,169] whitespace[169,170] left-curly-bracket[170,171] whitespace[171,172] ident[172,178] colon[178,179] ident[179,184] whitespace[184,185] left-curly-bracket[185,186] right-curly-bracket[186,187] whitespace[187,189] ident[189,195] colon[195,196] ident[196,209] whitespace[209,210] left-curly-bracket[210,211] right-curly-bracket[211,212] whitespace[212,213] right-curly-bracket[213,214] whitespace[214,215] end=215
```

## parses: tree

```
Stylesheet[0,215]
  rules[0]: AtRule[0,52] name="keyframes" name[1,10] block[16,52]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="move"
    prelude[2]: Whitespace[15,16] value=" "
    rules[0]: QualifiedRule[18,31] block[21,31]
      prelude[0]: Percentage[18,20] value=0 integer value[18,19]
      prelude[1]: Whitespace[20,21] value=" "
      declarations: Declaration[23,28] name="top" name[23,26] value[27,28]
        value: Number[27,28] value=0 integer value[27,28]
    rules[1]: QualifiedRule[33,50] block[37,50]
      prelude[0]: Percentage[33,36] value=30 integer value[33,35]
      prelude[1]: Whitespace[36,37] value=" "
      declarations: Declaration[39,47] name="top" name[39,42] value[43,47]
        value: Dimension[43,47] name="px" value=50 integer name[45,47] value[43,45]
  rules[1]: AtRule[53,144] name="media" name[54,59] block[67,144]
    prelude[0]: Whitespace[59,60] value=" "
    prelude[1]: Ident[60,66] value="screen"
    prelude[2]: Whitespace[66,67] value=" "
    rules[0]: QualifiedRule[69,86] block[72,86]
      prelude[0]: Delim[69,70] value="."
      prelude[1]: Ident[70,71] value="a"
      prelude[2]: Whitespace[71,72] value=" "
      declarations: Declaration[74,83] name="color" name[74,79] value[80,83]
        value: Ident[80,83] value="red"
    rules[1]: QualifiedRule[88,106] block[91,106]
      prelude[0]: Delim[88,89] value="."
      prelude[1]: Ident[89,90] value="b"
      prelude[2]: Whitespace[90,91] value=" "
      declarations: Declaration[93,103] name="color" name[93,98] value[99,103]
        value: Ident[99,103] value="blue"
    rules[2]: QualifiedRule[123,142] block[126,142]
      prelude[0]: Delim[123,124] value="."
      prelude[1]: Ident[124,125] value="c"
      prelude[2]: Whitespace[125,126] value=" "
      declarations: Declaration[128,139] name="color" name[128,133] value[134,139]
        value: Ident[134,139] value="green"
  rules[2]: AtRule[145,214] name="supports" name[146,154] block[170,214]
    prelude[0]: Whitespace[154,155] value=" "
    prelude[1]: SimpleBlock[155,169] value="("
      value[0]: Ident[156,163] value="display"
      value[1]: Colon[163,164] value=":"
      value[2]: Ident[164,168] value="grid"
    prelude[2]: Whitespace[169,170] value=" "
    rules[0]: QualifiedRule[172,187] block[185,187]
      prelude[0]: Ident[172,178] value="button"
      prelude[1]: Colon[178,179] value=":"
      prelude[2]: Ident[179,184] value="focus"
      prelude[3]: Whitespace[184,185] value=" "
    rules[1]: QualifiedRule[189,212] block[210,212]
      prelude[0]: Ident[189,195] value="button"
      prelude[1]: Colon[195,196] value=":"
      prelude[2]: Ident[196,209] value="focus-visible"
      prelude[3]: Whitespace[209,210] value=" "
```

## prints {"mode":"beautify"}: code

```
@keyframes move {
  0% {
    top: 0;
  }

  30% {
    top: 50px;
  }
}
@media screen {
  .a {
    color: red;
  }

  .b {
    color: blue;
  }
  /* in a row */

  .c {
    color: green;
  }
}
@supports (display: grid) {
  button:focus {
  }

  button:focus-visible {
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes move{0%{top:0}30%{top:50px}}@media screen{.a{color:red}.b{color:blue}.c{color:green}}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
@keyframes move {
    0% {
        top: 0;
    }

    30% {
        top: 50px;
    }
}
@media screen {
    .a {
        color: red;
    }

    .b {
        color: blue;
    }
    /* in a row */

    .c {
        color: green;
    }
}
@supports (display: grid) {
    button:focus {
    }

    button:focus-visible {
    }
}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
@keyframes move {
  0% {
    top: 0;
  }

  30% {
    top: 50px;
  }
}
@media screen {
  .a {
    color: red;
  }

  .b {
    color: blue;
  }
  .c {
    color: green;
  }
}
@supports (display: grid) {
  button:focus {
  }

  button:focus-visible {
  }
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
@keyframes move{0%{top:0}30%{top:50px}}@media screen{.a{color:red}.b{color:blue}.c{color:green}}
```

## prints {"mode":"copy"}: code

```
@keyframes move { 0% { top:0; }

30% { top:50px; } }
@media screen { .a { color:red; }

.b { color:blue; }
/* in a row */

.c { color:green; } }
@supports (display:grid) { button:focus {}

button:focus-visible {} }

```
