## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,10] colon[10,11] ident[11,22] delim[22,23] ident[23,32] semicolon[32,33] ident[33,40] colon[40,41] ident[41,45] delim[45,46] ident[46,55] semicolon[55,56] ident[56,72] colon[72,73] ident[73,79] semicolon[79,80] ident[80,95] colon[95,96] ident[96,102] right-curly-bracket[102,103] end=103
```

## parses: tree

```
Stylesheet[0,103]
  rules: QualifiedRule[0,103] block[2,103]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,32] name="display" important name[3,10] value[11,22]
      value: Ident[11,22] value="-webkit-box"
    declarations[1]: Declaration[33,55] name="display" important name[33,40] value[41,45]
      value: Ident[41,45] value="flex"
    declarations[2]: Declaration[56,79] name="-webkit-box-pack" name[56,72] value[73,79]
      value: Ident[73,79] value="center"
    declarations[3]: Declaration[80,102] name="justify-content" name[80,95] value[96,102]
      value: Ident[96,102] value="center"
```

## prints {"mode":"beautify"}: code

```
.a {
  display: -webkit-box !important;
  display: flex !important;
  -webkit-box-pack: center;
  justify-content: center;
}

```

## prints {"mode":"minify"}: code

```
.a{-webkit-box-pack:center;justify-content:center;display:-webkit-box!important;display:flex!important}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
.a{justify-content:center;display:flex!important}
```

## prints {"mode":"copy"}: code

```
.a{display:-webkit-box!important;display:flex!important;-webkit-box-pack:center;justify-content:center}
```
