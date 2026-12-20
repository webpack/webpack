## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] dimension[25,29|25,27|27,29]integer semicolon[29,30] whitespace[30,31] ident[31,51] colon[51,52] whitespace[52,53] dimension[53,57|53,55|55,57]integer semicolon[57,58] whitespace[58,59] ident[59,77] colon[77,78] whitespace[78,79] dimension[79,83|79,81|81,83]integer semicolon[83,84] whitespace[84,85] ident[85,106] colon[106,107] whitespace[107,108] dimension[108,112|108,110|110,112]integer semicolon[112,113] whitespace[113,114] right-curly-bracket[114,115] end=115
```

## parses: tree

```
Stylesheet[0,115]
  rules: QualifiedRule[0,115] block[2,115]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,29] name="scroll-padding-left" name[4,23] value[25,29]
      value: Dimension[25,29] name="px" value=40 integer name[27,29] value[25,27]
    declarations[1]: Declaration[31,57] name="scroll-padding-right" name[31,51] value[53,57]
      value: Dimension[53,57] name="px" value=10 integer name[55,57] value[53,55]
    declarations[2]: Declaration[59,83] name="scroll-padding-top" name[59,77] value[79,83]
      value: Dimension[79,83] name="px" value=20 integer name[81,83] value[79,81]
    declarations[3]: Declaration[85,112] name="scroll-padding-bottom" name[85,106] value[108,112]
      value: Dimension[108,112] name="px" value=30 integer name[110,112] value[108,110]
```

## prints {"mode":"beautify"}: code

```
a {
  scroll-padding-left: 40px;
  scroll-padding-right: 10px;
  scroll-padding-top: 20px;
  scroll-padding-bottom: 30px;
}

```

## prints {"mode":"minify"}: code

```
a{scroll-padding:20px 10px 30px 40px}
```

## prints {"mode":"copy"}: code

```
a { scroll-padding-left: 40px; scroll-padding-right: 10px; scroll-padding-top: 20px; scroll-padding-bottom: 30px; }
```
