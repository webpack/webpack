## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,18|10,18] whitespace[18,19] left-parenthesis[19,20] ident[20,21] colon[21,22] ident[22,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,38] right-curly-bracket[38,39] right-curly-bracket[39,40] delim[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,48] colon[48,49] ident[49,52] semicolon[52,53] ident[53,60] colon[60,61] number[61,63]number right-curly-bracket[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: AtRule[0,65] name="layer" name[1,6] block[8,65]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules[0]: AtRule[9,40] name="supports" name[10,18] block[24,40]
      prelude[0]: Whitespace[18,19] value=" "
      prelude[1]: SimpleBlock[19,24] value="("
        value[0]: Ident[20,21] value="x"
        value[1]: Colon[21,22] value=":"
        value[2]: Ident[22,23] value="y"
      rules: QualifiedRule[25,39] block[27,39]
        prelude[0]: Delim[25,26] value="."
        prelude[1]: Ident[26,27] value="s"
        declarations: Declaration[28,38] name="color" name[28,33] value[34,38]
          value: Ident[34,38] value="blue"
    rules[1]: QualifiedRule[40,64] block[42,64]
      prelude[0]: Delim[40,41] value="."
      prelude[1]: Ident[41,42] value="s"
      declarations[0]: Declaration[43,52] name="color" name[43,48] value[49,52]
        value: Ident[49,52] value="red"
      declarations[1]: Declaration[53,63] name="opacity" name[53,60] value[61,63]
        value: Number[61,63] value=0.8 value[61,63]
```

## prints {"mode":"beautify"}: code

```
@layer x {
  @supports (x: y) {
    .s {
      color: blue;
    }
  }
  .s {
    color: red;
    opacity: 0.8;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer x{@supports(x:y){.s{color:blue}}.s{color:red;opacity:.8}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@layer x{@supports(x:y){.s{color:blue}}.s{color:red;opacity:.8}}
```

## prints {"mode":"copy"}: code

```
@layer x{@supports (x:y){.s{color:blue}}.s{color:red;opacity:.8}}
```
