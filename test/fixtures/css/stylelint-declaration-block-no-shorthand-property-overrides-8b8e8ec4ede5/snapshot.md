## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,27] colon[27,28] whitespace[28,29] dimension[29,34|29,32|32,34]integer semicolon[34,35] whitespace[35,36] ident[36,58] colon[58,59] whitespace[59,60] ident[60,64] whitespace[64,65] dimension[65,70|65,68|68,70]integer semicolon[70,71] whitespace[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules: QualifiedRule[0,73] block[2,73]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,34] name="contain-intrinsic-width" name[4,27] value[29,34]
      value: Dimension[29,34] name="px" value=100 integer name[32,34] value[29,32]
    declarations[1]: Declaration[36,70] name="contain-intrinsic-size" name[36,58] value[60,70]
      value[0]: Ident[60,64] value="auto"
      value[1]: Whitespace[64,65] value=" "
      value[2]: Dimension[65,70] name="px" value=200 integer name[68,70] value[65,68]
```

## prints {"mode":"beautify"}: code

```
a {
  contain-intrinsic-width: 100px;
  contain-intrinsic-size: auto 200px;
}

```

## prints {"mode":"minify"}: code

```
a{contain-intrinsic-width:100px;contain-intrinsic-size:auto 200px}
```

## prints {"mode":"copy"}: code

```
a { contain-intrinsic-width: 100px; contain-intrinsic-size: auto 200px; }
```
