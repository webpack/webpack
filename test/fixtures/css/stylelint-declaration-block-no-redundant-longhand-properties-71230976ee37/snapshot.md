## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] dimension[9,12|9,10|10,12]integer semicolon[12,13] whitespace[13,14] ident[14,19] colon[19,20] whitespace[20,21] dimension[21,24|21,22|22,24]integer semicolon[24,25] whitespace[25,26] ident[26,32] colon[32,33] whitespace[33,34] dimension[34,37|34,35|35,37]integer semicolon[37,38] whitespace[38,39] ident[39,43] colon[43,44] whitespace[44,45] dimension[45,48|45,46|46,48]integer semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,12] name="top" name[4,7] value[9,12]
      value: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
    declarations[1]: Declaration[14,24] name="right" name[14,19] value[21,24]
      value: Dimension[21,24] name="px" value=2 integer name[22,24] value[21,22]
    declarations[2]: Declaration[26,37] name="bottom" name[26,32] value[34,37]
      value: Dimension[34,37] name="px" value=3 integer name[35,37] value[34,35]
    declarations[3]: Declaration[39,48] name="left" name[39,43] value[45,48]
      value: Dimension[45,48] name="px" value=4 integer name[46,48] value[45,46]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 1px;
  right: 2px;
  bottom: 3px;
  left: 4px;
}

```

## prints {"mode":"minify"}: code

```
a{inset:1px 2px 3px 4px}
```

## prints {"mode":"copy"}: code

```
a { top: 1px; right: 2px; bottom: 3px; left: 4px; }
```
