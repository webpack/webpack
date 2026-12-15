## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer delim[16,17] ident[17,26] semicolon[26,27] ident[27,39] colon[39,40] dimension[40,43|40,41|41,43]integer delim[43,44] ident[44,53] semicolon[53,54] ident[54,67] colon[67,68] dimension[68,71|68,69|69,71]integer delim[71,72] ident[72,81] semicolon[81,82] ident[82,93] colon[93,94] dimension[94,97|94,95|95,97]integer delim[97,98] ident[98,107] right-curly-bracket[107,108] end=108
```

## parses: tree

```
Stylesheet[0,108]
  rules: QualifiedRule[0,108] block[1,108]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,26] name="margin-top" important name[2,12] value[13,16]
      value: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
    declarations[1]: Declaration[27,53] name="margin-right" important name[27,39] value[40,43]
      value: Dimension[40,43] name="px" value=1 integer name[41,43] value[40,41]
    declarations[2]: Declaration[54,81] name="margin-bottom" important name[54,67] value[68,71]
      value: Dimension[68,71] name="px" value=1 integer name[69,71] value[68,69]
    declarations[3]: Declaration[82,107] name="margin-left" important name[82,93] value[94,97]
      value: Dimension[94,97] name="px" value=1 integer name[95,97] value[94,95]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: 1px !important;
  margin-right: 1px !important;
  margin-bottom: 1px !important;
  margin-left: 1px !important;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1px!important}
```

## prints {"mode":"copy"}: code

```
a{margin-top:1px!important;margin-right:1px!important;margin-bottom:1px!important;margin-left:1px!important}
```
