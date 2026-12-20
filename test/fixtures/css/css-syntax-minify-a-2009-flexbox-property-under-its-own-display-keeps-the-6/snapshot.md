## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,20] colon[20,21] ident[21,27] semicolon[27,28] ident[28,39] colon[39,40] ident[40,46] semicolon[46,47] ident[47,54] colon[54,55] ident[55,73] right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules: QualifiedRule[0,74] block[2,74]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,27] name="-webkit-box-align" name[3,20] value[21,27]
      value: Ident[21,27] value="center"
    declarations[1]: Declaration[28,46] name="align-items" name[28,39] value[40,46]
      value: Ident[40,46] value="center"
    declarations[2]: Declaration[47,73] name="display" name[47,54] value[55,73]
      value: Ident[55,73] value="-webkit-inline-box"
```

## prints {"mode":"beautify"}: code

```
.a {
  -webkit-box-align: center;
  align-items: center;
  display: -webkit-inline-box;
}

```

## prints {"mode":"minify"}: code

```
.a{-webkit-box-align:center;align-items:center;display:-webkit-inline-box}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
.a{-webkit-box-align:center;align-items:center;display:-webkit-inline-box}
```

## prints {"mode":"copy"}: code

```
.a{-webkit-box-align:center;align-items:center;display:-webkit-inline-box}
```
