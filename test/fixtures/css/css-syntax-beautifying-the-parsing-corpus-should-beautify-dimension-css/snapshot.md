## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] dimension[10,14|10,12|12,14]integer semicolon[14,15] whitespace[15,16] ident[16,20] colon[20,21] whitespace[21,22] dimension[22,27|22,25|25,27]number semicolon[27,28] whitespace[28,29] ident[29,33] colon[33,34] whitespace[34,35] dimension[35,42|35,40|40,42]number semicolon[42,43] whitespace[43,44] ident[44,48] colon[48,49] whitespace[49,50] dimension[50,60|50,58|58,60]number semicolon[60,61] whitespace[61,62] ident[62,66] colon[66,67] whitespace[67,68] dimension[68,74|68,69|69,74]integer semicolon[74,75] whitespace[75,76] ident[76,80] colon[80,81] whitespace[81,82] dimension[82,84|82,83|83,84]integer semicolon[84,85] whitespace[85,86] ident[86,90] colon[90,91] whitespace[91,92] dimension[92,100|92,93|93,100]integer semicolon[100,101] whitespace[101,102] right-curly-bracket[102,103] end=103
```

## parses: tree

```
Stylesheet[0,103]
  rules: QualifiedRule[0,103] block[2,103]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,14] name="prop" name[4,8] value[10,14]
      value: Dimension[10,14] name="px" value=10 integer name[12,14] value[10,12]
    declarations[1]: Declaration[16,27] name="prop" name[16,20] value[22,27]
      value: Dimension[22,27] name="px" value=0.1 name[25,27] value[22,25]
    declarations[2]: Declaration[29,42] name="prop" name[29,33] value[35,42]
      value: Dimension[35,42] name="px" value=12.34 name[40,42] value[35,40]
    declarations[3]: Declaration[44,60] name="prop" name[44,48] value[50,60]
      value: Dimension[50,60] name="px" value=0 name[58,60] value[50,58]
    declarations[4]: Declaration[62,74] name="prop" name[62,66] value[68,74]
      value: Dimension[68,74] name="px\\9" value=1 integer name[69,74] value[68,69]
    declarations[5]: Declaration[76,84] name="prop" name[76,80] value[82,84]
      value: Dimension[82,84] name="e" value=1 integer name[83,84] value[82,83]
    declarations[6]: Declaration[86,100] name="prop" name[86,90] value[92,100]
      value: Dimension[92,100] name="unknown" value=1 integer name[93,100] value[92,93]
```

## prints {"mode":"beautify"}: code

```
a {
  prop: 10px;
  prop: .10px;
  prop: 12.34px;
  prop: 0000.000px;
  prop: 1px\\9;
  prop: 1e;
  prop: 1unknown;
}
```

## prints {"mode":"minify"}: code

```
a{prop:12.34px;prop:0;prop:1px\\9;prop:1e;prop:1unknown}
```

## prints {"mode":"copy"}: code

```
a {
prop: 10px;
prop: .10px;
prop: 12.34px;
prop: 0000.000px;
prop: 1px\\9;
prop: 1e;
prop: 1unknown;
}
```
