## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] dimension[18,23|18,21|21,23]integer right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,30] comma[30,31] delim[31,32] ident[32,37] left-curly-bracket[37,38] ident[38,43] colon[43,44] ident[44,47] semicolon[47,48] ident[48,56] colon[56,57] whitespace[57,58] ident[58,63] whitespace[63,66] ident[66,72] semicolon[72,73] ident[73,80] colon[80,81] string[81,96|82,95] semicolon[96,97] delim[97,98] colon[98,99] ident[99,104] left-curly-bracket[104,105] ident[105,111] colon[111,112] number[112,113]integer right-curly-bracket[113,114] right-curly-bracket[114,115] right-curly-bracket[115,116] whitespace[116,117] end=117
```

## parses: tree

```
Stylesheet[0,117]
  rules: AtRule[0,116] name="media" name[1,6] block[24,116]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,24] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Dimension[18,23] name="px" value=600 integer name[21,23] value[18,21]
    rules: QualifiedRule[25,115] block[37,115]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,30] value="card"
      prelude[2]: Comma[30,31] value=","
      prelude[3]: Delim[31,32] value="."
      prelude[4]: Ident[32,37] value="panel"
      declarations[0]: Declaration[38,47] name="color" name[38,43] value[44,47]
        value: Ident[44,47] value="red"
      declarations[1]: Declaration[48,72] name="--tokens" name[48,56] value[58,72]
        value[0]: Ident[58,63] value="first"
        value[1]: Whitespace[63,66] value="\n  "
        value[2]: Ident[66,72] value="second"
      declarations[2]: Declaration[73,96] name="content" name[73,80] value[81,96]
        value: String[81,96] value="firstsecond" value[82,95]
      rules: QualifiedRule[97,114] block[104,114]
        prelude[0]: Delim[97,98] value="&"
        prelude[1]: Colon[98,99] value=":"
        prelude[2]: Ident[99,104] value="hover"
        declarations: Declaration[105,113] name="margin" name[105,111] value[112,113]
          value: Number[112,113] value=0 integer value[112,113]
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 600px) {
  .card,
  .panel {
    color: red;
    --tokens: first
  second;
    content: "first\
second";
    &:hover {
      margin: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=600px){.card,.panel{color:red;--tokens:first second;content:"first\
second";&:hover{margin:0}}}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
@media (min-width: 600px) {
    .card,
    .panel {
        color: red;
        --tokens: first
  second;
        content: "first\
second";
        &:hover {
            margin: 0;
        }
    }
}

```

## prints {"mode":"minify","printWidth":10,"tabWidth":8}: code

```
@media (width>=600px){.card,.panel{color:red;--tokens:first second;content:"first\
second";&:hover{margin:0}}}
```

## prints {"mode":"copy"}: code

```
@media (min-width:600px){.card,.panel{color:red;--tokens: first
  second;content:"first\
second";&:hover{margin:0}}}

```

## prints {"mode":"beautify","as":"block-contents"}: code

```
@media (min-width: 600px) {
  .card,
  .panel {
    color: red;
    --tokens: first
  second;
    content: "first\
second";
    &:hover {
      margin: 0;
    }
  }
}
```
