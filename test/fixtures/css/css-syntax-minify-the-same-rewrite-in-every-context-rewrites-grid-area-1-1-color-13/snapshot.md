## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] semicolon[28,29] ident[29,38] colon[38,39] number[39,40]integer delim[40,41] number[41,42]integer right-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: AtRule[0,44] name="starting-style" name[1,15] block[15,44]
    rules: QualifiedRule[16,43] block[18,43]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations[0]: Declaration[19,28] name="color" name[19,24] value[25,28]
        value: Ident[25,28] value="red"
      declarations[1]: Declaration[29,42] name="grid-area" name[29,38] value[39,42]
        value[0]: Number[39,40] value=2 integer value[39,40]
        value[1]: Delim[40,41] value="/"
        value[2]: Number[41,42] value=1 integer value[41,42]
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    color: red;
    grid-area: 2/1;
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
@starting-style{.a{color:red;grid-area:2/1}}
```
