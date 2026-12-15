## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] at-keyword[22,31|23,31] whitespace[31,32] left-parenthesis[32,33] ident[33,34] colon[34,35] ident[35,36] right-parenthesis[36,37] left-curly-bracket[37,38] delim[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,46] colon[46,47] ident[47,51] right-curly-bracket[51,52] right-curly-bracket[52,53] delim[53,54] ident[54,55] left-curly-bracket[55,56] ident[56,61] colon[61,62] ident[62,65] right-curly-bracket[65,66] delim[66,67] ident[67,68] left-curly-bracket[68,69] ident[69,76] colon[76,77] number[77,79]number right-curly-bracket[79,80] right-curly-bracket[80,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
  rules: AtRule[0,81] name="layer" name[1,6] block[8,81]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules[0]: QualifiedRule[9,22] block[11,22]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="s"
      declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
        value: Ident[18,21] value="red"
    rules[1]: AtRule[22,53] name="supports" name[23,31] block[37,53]
      prelude[0]: Whitespace[31,32] value=" "
      prelude[1]: SimpleBlock[32,37] value="("
        value[0]: Ident[33,34] value="x"
        value[1]: Colon[34,35] value=":"
        value[2]: Ident[35,36] value="y"
      rules: QualifiedRule[38,52] block[40,52]
        prelude[0]: Delim[38,39] value="."
        prelude[1]: Ident[39,40] value="s"
        declarations: Declaration[41,51] name="color" name[41,46] value[47,51]
          value: Ident[47,51] value="blue"
    rules[2]: QualifiedRule[53,66] block[55,66]
      prelude[0]: Delim[53,54] value="."
      prelude[1]: Ident[54,55] value="s"
      declarations: Declaration[56,65] name="color" name[56,61] value[62,65]
        value: Ident[62,65] value="red"
    rules[3]: QualifiedRule[66,80] block[68,80]
      prelude[0]: Delim[66,67] value="."
      prelude[1]: Ident[67,68] value="s"
      declarations: Declaration[69,79] name="opacity" name[69,76] value[77,79]
        value: Number[77,79] value=0.8 value[77,79]
```

## prints {"mode":"beautify"}: code

```
@layer x {
  .s {
    color: red;
  }
  @supports (x: y) {
    .s {
      color: blue;
    }
  }
  .s {
    color: red;
  }
  .s {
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
@layer x{.s{color:red}@supports (x:y){.s{color:blue}}.s{color:red}.s{opacity:.8}}
```
