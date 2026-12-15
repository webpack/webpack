## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,16] colon[16,17] number[17,18]integer semicolon[18,19] ident[19,23] colon[23,24] number[24,25]integer semicolon[25,26] ident[26,33] colon[33,34] ident[34,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,18] name="-moz-box-flex" name[3,16] value[17,18]
      value: Number[17,18] value=1 integer value[17,18]
    declarations[1]: Declaration[19,25] name="flex" name[19,23] value[24,25]
      value: Number[24,25] value=1 integer value[24,25]
    declarations[2]: Declaration[26,42] name="display" name[26,33] value[34,42]
      value: Ident[34,42] value="-moz-box"
```

## prints {"mode":"beautify"}: code

```
.a {
  -moz-box-flex: 1;
  flex: 1;
  display: -moz-box;
}

```

## prints {"mode":"minify"}: code

```
.a{-moz-box-flex:1;flex:1;display:-moz-box}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
.a{-moz-box-flex:1;flex:1;display:-moz-box}
```

## prints {"mode":"copy"}: code

```
.a{-moz-box-flex:1;flex:1;display:-moz-box}
```
