## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,10] colon[10,11] ident[11,15] delim[15,16] ident[16,25] semicolon[25,26] ident[26,33] colon[33,34] ident[34,45] semicolon[45,46] ident[46,62] colon[62,63] ident[63,69] semicolon[69,70] ident[70,85] colon[85,86] ident[86,92] right-curly-bracket[92,93] end=93
```

## parses: tree

```
Stylesheet[0,93]
  rules: QualifiedRule[0,93] block[2,93]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,25] name="display" important name[3,10] value[11,15]
      value: Ident[11,15] value="flex"
    declarations[1]: Declaration[26,45] name="display" name[26,33] value[34,45]
      value: Ident[34,45] value="-webkit-box"
    declarations[2]: Declaration[46,69] name="-webkit-box-pack" name[46,62] value[63,69]
      value: Ident[63,69] value="center"
    declarations[3]: Declaration[70,92] name="justify-content" name[70,85] value[86,92]
      value: Ident[86,92] value="center"
```

## prints {"mode":"beautify"}: code

```
.a {
  display: flex !important;
  display: -webkit-box;
  -webkit-box-pack: center;
  justify-content: center;
}

```

## prints {"mode":"minify"}: code

```
.a{-webkit-box-pack:center;justify-content:center;display:flex!important;display:-webkit-box}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
.a{justify-content:center;display:flex!important}
```

## prints {"mode":"copy"}: code

```
.a{display:flex!important;display:-webkit-box;-webkit-box-pack:center;justify-content:center}
```
