## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] dimension[9,12|9,10|10,12]integer whitespace[12,13] delim[13,14] ident[14,23] semicolon[23,24] ident[24,34] colon[34,35] comma[35,36] dimension[36,39|36,37|37,39]integer whitespace[39,40] delim[40,41] ident[41,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[1,51]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,23] name="margin" important name[2,8] value[9,12]
      value: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
    declarations[1]: Declaration[24,50] name="margin-top" important name[24,34] value[35,39]
      value[0]: Comma[35,36] value=","
      value[1]: Dimension[36,39] name="px" value=2 integer name[37,39] value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1px !important;
  margin-top: , 2px !important;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1px!important;margin-top:,2px!important}
```

## prints {"mode":"copy"}: code

```
a{margin:1px !important;margin-top:,2px !important}
```
