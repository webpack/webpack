## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,28] colon[28,29] number[29,30]integer delim[30,31] number[31,32]integer semicolon[32,33] ident[33,38] colon[38,39] ident[39,42] semicolon[42,43] ident[43,57] colon[57,58] number[58,59]integer right-curly-bracket[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: AtRule[0,61] name="starting-style" name[1,15] block[15,61]
    rules: QualifiedRule[16,60] block[18,60]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations[0]: Declaration[19,32] name="grid-area" name[19,28] value[29,32]
        value[0]: Number[29,30] value=1 integer value[29,30]
        value[1]: Delim[30,31] value="/"
        value[2]: Number[31,32] value=1 integer value[31,32]
      declarations[1]: Declaration[33,42] name="color" name[33,38] value[39,42]
        value: Ident[39,42] value="red"
      declarations[2]: Declaration[43,59] name="grid-row-start" name[43,57] value[58,59]
        value: Number[58,59] value=2 integer value[58,59]
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    grid-area: 1/1;
    color: red;
    grid-row-start: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{color:red;grid-area:2/1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{color:red;grid-area:2/1}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{grid-area:1/1;color:red;grid-row-start:2}}
```
