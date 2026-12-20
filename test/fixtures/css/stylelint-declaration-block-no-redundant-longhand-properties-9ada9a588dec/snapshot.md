## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,22] colon[22,23] whitespace[23,24] dimension[24,28|24,26|26,28]integer semicolon[28,29] whitespace[29,30] ident[30,49] colon[49,50] whitespace[50,51] dimension[51,55|51,53|53,55]integer semicolon[55,56] whitespace[56,57] ident[57,74] colon[74,75] whitespace[75,76] dimension[76,80|76,78|78,80]integer semicolon[80,81] whitespace[81,82] ident[82,102] colon[102,103] whitespace[103,104] dimension[104,108|104,106|106,108]integer semicolon[108,109] whitespace[109,110] right-curly-bracket[110,111] end=111
```

## parses: tree

```
Stylesheet[0,111]
  rules: QualifiedRule[0,111] block[2,111]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,28] name="scroll-margin-left" name[4,22] value[24,28]
      value: Dimension[24,28] name="px" value=40 integer name[26,28] value[24,26]
    declarations[1]: Declaration[30,55] name="scroll-margin-right" name[30,49] value[51,55]
      value: Dimension[51,55] name="px" value=10 integer name[53,55] value[51,53]
    declarations[2]: Declaration[57,80] name="scroll-margin-top" name[57,74] value[76,80]
      value: Dimension[76,80] name="px" value=20 integer name[78,80] value[76,78]
    declarations[3]: Declaration[82,108] name="scroll-margin-bottom" name[82,102] value[104,108]
      value: Dimension[104,108] name="px" value=30 integer name[106,108] value[104,106]
```

## prints {"mode":"beautify"}: code

```
a {
  scroll-margin-left: 40px;
  scroll-margin-right: 10px;
  scroll-margin-top: 20px;
  scroll-margin-bottom: 30px;
}

```

## prints {"mode":"minify"}: code

```
a{scroll-margin:20px 10px 30px 40px}
```

## prints {"mode":"copy"}: code

```
a { scroll-margin-left: 40px; scroll-margin-right: 10px; scroll-margin-top: 20px; scroll-margin-bottom: 30px; }
```
