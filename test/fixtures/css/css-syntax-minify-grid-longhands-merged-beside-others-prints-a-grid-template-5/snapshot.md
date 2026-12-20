## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] dimension[21,24|21,22|22,24]integer delim[24,25] ident[25,34] semicolon[34,35] ident[35,56] colon[56,57] dimension[57,60|57,58|58,60]integer delim[60,61] ident[61,70] semicolon[70,71] ident[71,90] colon[90,91] string[91,94|92,93] delim[94,95] ident[95,104] right-curly-bracket[104,105] end=105
```

## parses: tree

```
Stylesheet[0,105]
  rules: QualifiedRule[0,105] block[1,105]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,34] name="grid-template-rows" important name[2,20] value[21,24]
      value: Dimension[21,24] name="px" value=1 integer name[22,24] value[21,22]
    declarations[1]: Declaration[35,70] name="grid-template-columns" important name[35,56] value[57,60]
      value: Dimension[57,60] name="px" value=3 integer name[58,60] value[57,58]
    declarations[2]: Declaration[71,104] name="grid-template-areas" important name[71,90] value[91,94]
      value: String[91,94] value="a" value[92,93]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-rows: 1px !important;
  grid-template-columns: 3px !important;
  grid-template-areas: "a" !important;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template:"a"1px/3px!important}
```

## prints {"mode":"copy"}: code

```
a{grid-template-rows:1px!important;grid-template-columns:3px!important;grid-template-areas:"a"!important}
```
