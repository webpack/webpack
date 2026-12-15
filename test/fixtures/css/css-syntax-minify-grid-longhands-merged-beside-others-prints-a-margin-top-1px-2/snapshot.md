## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer semicolon[16,17] ident[17,29] colon[29,30] dimension[30,33|30,31|31,33]integer semicolon[33,34] ident[34,47] colon[47,48] dimension[48,51|48,49|49,51]integer semicolon[51,52] ident[52,63] colon[63,64] dimension[64,67|64,65|65,67]integer semicolon[67,68] ident[68,82] colon[82,83] number[83,84]integer semicolon[84,85] ident[85,97] colon[97,98] number[98,99]integer semicolon[99,100] ident[100,118] colon[118,119] dimension[119,122|119,120|120,122]integer semicolon[122,123] ident[123,144] colon[144,145] dimension[145,148|145,146|146,148]integer semicolon[148,149] ident[149,168] colon[168,169] string[169,172|170,171] right-curly-bracket[172,173] end=173
```

## parses: tree

```
Stylesheet[0,173]
  rules: QualifiedRule[0,173] block[1,173]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="margin-top" name[2,12] value[13,16]
      value: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
    declarations[1]: Declaration[17,33] name="margin-right" name[17,29] value[30,33]
      value: Dimension[30,33] name="px" value=1 integer name[31,33] value[30,31]
    declarations[2]: Declaration[34,51] name="margin-bottom" name[34,47] value[48,51]
      value: Dimension[48,51] name="px" value=1 integer name[49,51] value[48,49]
    declarations[3]: Declaration[52,67] name="margin-left" name[52,63] value[64,67]
      value: Dimension[64,67] name="px" value=1 integer name[65,67] value[64,65]
    declarations[4]: Declaration[68,84] name="grid-row-start" name[68,82] value[83,84]
      value: Number[83,84] value=1 integer value[83,84]
    declarations[5]: Declaration[85,99] name="grid-row-end" name[85,97] value[98,99]
      value: Number[98,99] value=2 integer value[98,99]
    declarations[6]: Declaration[100,122] name="grid-template-rows" name[100,118] value[119,122]
      value: Dimension[119,122] name="px" value=1 integer name[120,122] value[119,120]
    declarations[7]: Declaration[123,148] name="grid-template-columns" name[123,144] value[145,148]
      value: Dimension[145,148] name="px" value=2 integer name[146,148] value[145,146]
    declarations[8]: Declaration[149,172] name="grid-template-areas" name[149,168] value[169,172]
      value: String[169,172] value="a" value[170,171]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: 1px;
  margin-right: 1px;
  margin-bottom: 1px;
  margin-left: 1px;
  grid-row-start: 1;
  grid-row-end: 2;
  grid-template-rows: 1px;
  grid-template-columns: 2px;
  grid-template-areas: "a";
}

```

## prints {"mode":"minify"}: code

```
a{grid-row:1/2;grid-template:"a"1px/2px;margin:1px}
```

## prints {"mode":"copy"}: code

```
a{margin-top:1px;margin-right:1px;margin-bottom:1px;margin-left:1px;grid-row-start:1;grid-row-end:2;grid-template-rows:1px;grid-template-columns:2px;grid-template-areas:"a"}
```
