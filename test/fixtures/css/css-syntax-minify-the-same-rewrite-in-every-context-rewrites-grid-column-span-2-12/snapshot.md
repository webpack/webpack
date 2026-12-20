## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,30] colon[30,31] ident[31,35] whitespace[35,36] number[36,37]integer delim[37,38] number[38,39]integer semicolon[39,40] ident[40,57] colon[57,58] number[58,59]integer right-curly-bracket[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: AtRule[0,61] name="starting-style" name[1,15] block[15,61]
    rules: QualifiedRule[16,60] block[18,60]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations[0]: Declaration[19,39] name="grid-column" name[19,30] value[31,39]
        value[0]: Ident[31,35] value="span"
        value[1]: Whitespace[35,36] value=" "
        value[2]: Number[36,37] value=2 integer value[36,37]
        value[3]: Delim[37,38] value="/"
        value[4]: Number[38,39] value=3 integer value[38,39]
      declarations[1]: Declaration[40,59] name="grid-column-start" name[40,57] value[58,59]
        value: Number[58,59] value=1 integer value[58,59]
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    grid-column: span 2/3;
    grid-column-start: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{grid-column:1/3}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{grid-column:1/3}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{grid-column:span 2/3;grid-column-start:1}}
```
