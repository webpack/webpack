## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,19] colon[19,20] ident[20,26] semicolon[26,27] ident[27,42] colon[42,43] ident[43,49] semicolon[49,50] ident[50,57] colon[57,58] ident[58,69] delim[69,70] ident[70,79] semicolon[79,80] ident[80,87] colon[87,88] ident[88,92] right-curly-bracket[92,93] end=93
```

## parses: tree

```
Stylesheet[0,93]
  rules: QualifiedRule[0,93] block[2,93]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,26] name="-webkit-box-pack" name[3,19] value[20,26]
      value: Ident[20,26] value="center"
    declarations[1]: Declaration[27,49] name="justify-content" name[27,42] value[43,49]
      value: Ident[43,49] value="center"
    declarations[2]: Declaration[50,79] name="display" important name[50,57] value[58,69]
      value: Ident[58,69] value="-webkit-box"
    declarations[3]: Declaration[80,92] name="display" name[80,87] value[88,92]
      value: Ident[88,92] value="flex"
```

## prints {"mode":"beautify"}: code

```
.a {
  -webkit-box-pack: center;
  justify-content: center;
  display: -webkit-box !important;
  display: flex;
}

```

## prints {"mode":"minify"}: code

```
.a{-webkit-box-pack:center;justify-content:center;display:-webkit-box!important;display:flex}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
.a{-webkit-box-pack:center;justify-content:center;display:-webkit-box!important;display:flex}
```

## prints {"mode":"copy"}: code

```
.a{-webkit-box-pack:center;justify-content:center;display:-webkit-box!important;display:flex}
```
