## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,10] colon[10,11] ident[11,22] semicolon[22,23] ident[23,30] colon[30,31] ident[31,35] semicolon[35,36] ident[36,52] colon[52,53] ident[53,59] semicolon[59,60] ident[60,75] colon[75,76] ident[76,82] right-curly-bracket[82,83] end=83
```

## parses: tree

```
Stylesheet[0,83]
  rules: QualifiedRule[0,83] block[2,83]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,22] name="display" name[3,10] value[11,22]
      value: Ident[11,22] value="-webkit-box"
    declarations[1]: Declaration[23,35] name="display" name[23,30] value[31,35]
      value: Ident[31,35] value="flex"
    declarations[2]: Declaration[36,59] name="-webkit-box-pack" name[36,52] value[53,59]
      value: Ident[53,59] value="center"
    declarations[3]: Declaration[60,82] name="justify-content" name[60,75] value[76,82]
      value: Ident[76,82] value="center"
```

## prints {"mode":"beautify"}: code

```
.a {
  display: -webkit-box;
  display: flex;
  -webkit-box-pack: center;
  justify-content: center;
}

```

## prints {"mode":"minify"}: code

```
.a{-webkit-box-pack:center;justify-content:center;display:-webkit-box;display:flex}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
.a{justify-content:center;display:flex}
```

## prints {"mode":"copy"}: code

```
.a{display:-webkit-box;display:flex;-webkit-box-pack:center;justify-content:center}
```
