## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,24] colon[24,25] dimension[25,28|25,26|26,28]integer whitespace[28,29] dimension[29,32|29,30|30,32]integer semicolon[32,33] ident[33,56] colon[56,57] dimension[57,60|57,58|58,60]integer whitespace[60,61] dimension[61,64|61,62|62,64]integer semicolon[64,65] ident[65,91] colon[91,92] dimension[92,95|92,93|93,95]integer whitespace[95,96] dimension[96,99|96,97|97,99]integer semicolon[99,100] ident[100,125] colon[125,126] dimension[126,129|126,127|127,129]integer whitespace[129,130] dimension[130,133|130,131|131,133]integer right-curly-bracket[133,134] end=134
```

## parses: tree

```
Stylesheet[0,134]
  rules: QualifiedRule[0,134] block[1,134]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,32] name="border-top-left-radius" name[2,24] value[25,32]
      value[0]: Dimension[25,28] name="px" value=1 integer name[26,28] value[25,26]
      value[1]: Whitespace[28,29] value=" "
      value[2]: Dimension[29,32] name="px" value=2 integer name[30,32] value[29,30]
    declarations[1]: Declaration[33,64] name="border-top-right-radius" name[33,56] value[57,64]
      value[0]: Dimension[57,60] name="px" value=1 integer name[58,60] value[57,58]
      value[1]: Whitespace[60,61] value=" "
      value[2]: Dimension[61,64] name="px" value=2 integer name[62,64] value[61,62]
    declarations[2]: Declaration[65,99] name="border-bottom-right-radius" name[65,91] value[92,99]
      value[0]: Dimension[92,95] name="px" value=1 integer name[93,95] value[92,93]
      value[1]: Whitespace[95,96] value=" "
      value[2]: Dimension[96,99] name="px" value=2 integer name[97,99] value[96,97]
    declarations[3]: Declaration[100,133] name="border-bottom-left-radius" name[100,125] value[126,133]
      value[0]: Dimension[126,129] name="px" value=1 integer name[127,129] value[126,127]
      value[1]: Whitespace[129,130] value=" "
      value[2]: Dimension[130,133] name="px" value=2 integer name[131,133] value[130,131]
```

## prints {"mode":"beautify"}: code

```
a {
  border-top-left-radius: 1px 2px;
  border-top-right-radius: 1px 2px;
  border-bottom-right-radius: 1px 2px;
  border-bottom-left-radius: 1px 2px;
}

```

## prints {"mode":"minify"}: code

```
a{border-top-left-radius:1px 2px;border-top-right-radius:1px 2px;border-bottom-right-radius:1px 2px;border-bottom-left-radius:1px 2px}
```

## prints {"mode":"copy"}: code

```
a{border-top-left-radius:1px 2px;border-top-right-radius:1px 2px;border-bottom-right-radius:1px 2px;border-bottom-left-radius:1px 2px}
```
