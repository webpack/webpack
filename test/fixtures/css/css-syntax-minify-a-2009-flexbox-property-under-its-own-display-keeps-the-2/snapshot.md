## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,19] colon[19,20] ident[20,26] semicolon[26,27] ident[27,42] colon[42,43] ident[43,49] semicolon[49,50] ident[50,57] colon[57,58] ident[58,62] semicolon[62,63] ident[63,70] colon[70,71] ident[71,82] right-curly-bracket[82,83] end=83
```

## parses: tree

```
Stylesheet[0,83]
  rules: QualifiedRule[0,83] block[2,83]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,26] name="-webkit-box-pack" name[3,19] value[20,26]
      value: Ident[20,26] value="center"
    declarations[1]: Declaration[27,49] name="justify-content" name[27,42] value[43,49]
      value: Ident[43,49] value="center"
    declarations[2]: Declaration[50,62] name="display" name[50,57] value[58,62]
      value: Ident[58,62] value="flex"
    declarations[3]: Declaration[63,82] name="display" name[63,70] value[71,82]
      value: Ident[71,82] value="-webkit-box"
```

## prints {"mode":"beautify"}: code

```
.a {
  -webkit-box-pack: center;
  justify-content: center;
  display: flex;
  display: -webkit-box;
}

```

## prints {"mode":"minify"}: code

```
.a{-webkit-box-pack:center;justify-content:center;display:flex;display:-webkit-box}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
.a{-webkit-box-pack:center;justify-content:center;display:flex;display:-webkit-box}
```

## prints {"mode":"copy"}: code

```
.a{-webkit-box-pack:center;justify-content:center;display:flex;display:-webkit-box}
```
