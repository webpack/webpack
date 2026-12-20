## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,27] colon[27,28] number[28,29]integer delim[29,30] number[30,31]integer semicolon[31,32] ident[32,37] colon[37,38] ident[38,41] semicolon[41,42] ident[42,56] colon[56,57] number[57,58]integer right-curly-bracket[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: AtRule[0,60] name="scope" name[1,6] block[14,60]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,13] value="card"
    rules: QualifiedRule[15,59] block[17,59]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="a"
      declarations[0]: Declaration[18,31] name="grid-area" name[18,27] value[28,31]
        value[0]: Number[28,29] value=1 integer value[28,29]
        value[1]: Delim[29,30] value="/"
        value[2]: Number[30,31] value=1 integer value[30,31]
      declarations[1]: Declaration[32,41] name="color" name[32,37] value[38,41]
        value: Ident[38,41] value="red"
      declarations[2]: Declaration[42,58] name="grid-row-start" name[42,56] value[57,58]
        value: Number[57,58] value=2 integer value[57,58]
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    grid-area: 1/1;
    color: red;
    grid-row-start: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{color:red;grid-area:2/1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{color:red;grid-area:2/1}}
```

## prints {"mode":"copy"}: code

```
@scope (.card){.a{grid-area:1/1;color:red;grid-row-start:2}}
```
