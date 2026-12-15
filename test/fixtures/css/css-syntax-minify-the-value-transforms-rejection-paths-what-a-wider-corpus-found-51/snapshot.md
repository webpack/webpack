## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,14] colon[14,15] number[15,16]integer delim[16,17] ident[17,26] right-curly-bracket[26,27] delim[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,44] colon[44,45] dimension[45,48|45,46|46,48]integer delim[48,49] ident[49,58] semicolon[58,59] ident[59,71] colon[71,72] dimension[72,75|72,73|73,75]integer delim[75,76] ident[76,85] semicolon[85,86] ident[86,99] colon[99,100] dimension[100,103|100,101|101,103]integer delim[103,104] ident[104,113] right-curly-bracket[113,114] end=114
```

## parses: tree

```
Stylesheet[0,114]
  rules[0]: QualifiedRule[0,27] block[2,27]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,26] name="padding-top" important name[3,14] value[15,16]
      value: Number[15,16] value=0 integer value[15,16]
  rules[1]: QualifiedRule[27,114] block[29,114]
    prelude[0]: Delim[27,28] value="."
    prelude[1]: Ident[28,29] value="a"
    declarations[0]: Declaration[30,58] name="padding-bottom" important name[30,44] value[45,48]
      value: Dimension[45,48] name="px" value=2 integer name[46,48] value[45,46]
    declarations[1]: Declaration[59,85] name="padding-left" important name[59,71] value[72,75]
      value: Dimension[72,75] name="px" value=2 integer name[73,75] value[72,73]
    declarations[2]: Declaration[86,113] name="padding-right" important name[86,99] value[100,103]
      value: Dimension[100,103] name="px" value=2 integer name[101,103] value[100,101]
```

## prints {"mode":"beautify"}: code

```
.a {
  padding-top: 0 !important;
}
.a {
  padding-bottom: 2px !important;
  padding-left: 2px !important;
  padding-right: 2px !important;
}

```

## prints {"mode":"minify"}: code

```
.a{padding:0 2px 2px!important}
```

## prints {"mode":"copy"}: code

```
.a{padding-top:0!important}.a{padding-bottom:2px!important;padding-left:2px!important;padding-right:2px!important}
```
