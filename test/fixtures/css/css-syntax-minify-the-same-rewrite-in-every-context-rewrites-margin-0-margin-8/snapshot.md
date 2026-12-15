## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,25] colon[25,26] number[26,27]integer semicolon[27,28] ident[28,47] colon[47,48] dimension[48,51|48,49|49,51]integer semicolon[51,52] ident[52,63] colon[63,64] dimension[64,67|64,65|65,67]integer right-curly-bracket[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules: AtRule[0,69] name="starting-style" name[1,15] block[15,69]
    rules: QualifiedRule[16,68] block[18,68]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations[0]: Declaration[19,27] name="margin" name[19,25] value[26,27]
        value: Number[26,27] value=0 integer value[26,27]
      declarations[1]: Declaration[28,51] name="margin-inline-start" name[28,47] value[48,51]
        value: Dimension[48,51] name="px" value=2 integer name[49,51] value[48,49]
      declarations[2]: Declaration[52,67] name="margin-left" name[52,63] value[64,67]
        value: Dimension[64,67] name="px" value=3 integer name[65,67] value[64,65]
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    margin: 0;
    margin-inline-start: 2px;
    margin-left: 3px;
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{margin:0;margin-inline-start:2px;margin-left:3px}}
```
