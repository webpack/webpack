## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] dimension[25,28|25,26|26,28]integer whitespace[28,29] ident[29,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="-webkit-text-stroke" name[4,23] value[25,32]
      value[0]: Dimension[25,28] name="px" value=2 integer name[26,28] value[25,26]
      value[1]: Whitespace[28,29] value=" "
      value[2]: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-text-stroke: 2px red;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-text-stroke:2px red}
```

## prints {"mode":"copy"}: code

```
a { -webkit-text-stroke: 2px red; }
```
