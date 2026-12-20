## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,33] colon[33,34] whitespace[34,35] dimension[35,40|35,38|38,40]integer semicolon[40,41] whitespace[41,42] ident[42,64] colon[64,65] whitespace[65,66] ident[66,70] whitespace[70,71] dimension[71,76|71,74|74,76]integer semicolon[76,77] whitespace[77,78] right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules: QualifiedRule[0,79] block[2,79]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,40] name="contain-intrinsic-inline-size" name[4,33] value[35,40]
      value: Dimension[35,40] name="px" value=100 integer name[38,40] value[35,38]
    declarations[1]: Declaration[42,76] name="contain-intrinsic-size" name[42,64] value[66,76]
      value[0]: Ident[66,70] value="auto"
      value[1]: Whitespace[70,71] value=" "
      value[2]: Dimension[71,76] name="px" value=200 integer name[74,76] value[71,74]
```

## prints {"mode":"beautify"}: code

```
a {
  contain-intrinsic-inline-size: 100px;
  contain-intrinsic-size: auto 200px;
}

```

## prints {"mode":"minify"}: code

```
a{contain-intrinsic-inline-size:100px;contain-intrinsic-size:auto 200px}
```

## prints {"mode":"copy"}: code

```
a { contain-intrinsic-inline-size: 100px; contain-intrinsic-size: auto 200px; }
```
