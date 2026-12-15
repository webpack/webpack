## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer whitespace[16,17] dimension[17,20|17,18|18,20]integer whitespace[20,21] dimension[21,24|21,22|22,24]integer whitespace[24,25] dimension[25,28|25,26|26,28]integer whitespace[28,29] ident[29,32] whitespace[32,33] ident[33,38] comma[38,39] dimension[39,42|39,40|40,42]integer whitespace[42,43] dimension[43,46|43,44|44,46]integer whitespace[46,47] dimension[47,50|47,48|48,50]integer whitespace[50,51] dimension[51,54|51,52|52,54]integer whitespace[54,55] ident[55,59] whitespace[59,60] ident[60,65] right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: QualifiedRule[0,66] block[1,66]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,65] name="box-shadow" name[2,12] value[13,65]
      value[0]: Dimension[13,16] name="px" value=0 integer name[14,16] value[13,14]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,20] name="px" value=0 integer name[18,20] value[17,18]
      value[3]: Whitespace[20,21] value=" "
      value[4]: Dimension[21,24] name="px" value=0 integer name[22,24] value[21,22]
      value[5]: Whitespace[24,25] value=" "
      value[6]: Dimension[25,28] name="px" value=1 integer name[26,28] value[25,26]
      value[7]: Whitespace[28,29] value=" "
      value[8]: Ident[29,32] value="red"
      value[9]: Whitespace[32,33] value=" "
      value[10]: Ident[33,38] value="inset"
      value[11]: Comma[38,39] value=","
      value[12]: Dimension[39,42] name="px" value=0 integer name[40,42] value[39,40]
      value[13]: Whitespace[42,43] value=" "
      value[14]: Dimension[43,46] name="em" value=0 integer name[44,46] value[43,44]
      value[15]: Whitespace[46,47] value=" "
      value[16]: Dimension[47,50] name="px" value=0 integer name[48,50] value[47,48]
      value[17]: Whitespace[50,51] value=" "
      value[18]: Dimension[51,54] name="px" value=0 integer name[52,54] value[51,52]
      value[19]: Whitespace[54,55] value=" "
      value[20]: Ident[55,59] value="blue"
      value[21]: Whitespace[59,60] value=" "
      value[22]: Ident[60,65] value="inset"
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow:
    0px 0px 0px 1px red inset,
    0px 0em 0px 0px blue inset;
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:inset 0 0 0 1px red,inset 0 0 blue}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:0px 0px 0px 1px red inset,0px 0em 0px 0px blue inset}
```
