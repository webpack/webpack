## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] dimension[9,12|9,10|10,12]integer whitespace[12,13] delim[13,14] ident[14,23] semicolon[23,24] ident[24,34] colon[34,35] dimension[35,38|35,36|36,38]integer whitespace[38,39] delim[39,40] ident[40,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,23] name="margin" important name[2,8] value[9,12]
      value: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
    declarations[1]: Declaration[24,49] name="margin-top" important name[24,34] value[35,38]
      value: Dimension[35,38] name="px" value=2 integer name[36,38] value[35,36]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1px !important;
  margin-top: 2px !important;
}

```

## prints {"mode":"minify"}: code

```
a{margin:2px 1px 1px!important}
```

## prints {"mode":"copy"}: code

```
a{margin:1px !important;margin-top:2px !important}
```
