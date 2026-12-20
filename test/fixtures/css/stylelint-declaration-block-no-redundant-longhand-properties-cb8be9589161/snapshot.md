## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] dimension[9,12|9,10|10,12]integer whitespace[12,13] delim[13,14] ident[14,23] semicolon[23,24] whitespace[24,25] ident[25,30] colon[30,31] whitespace[31,32] dimension[32,35|32,33|33,35]integer whitespace[35,36] delim[36,37] ident[37,46] semicolon[46,47] whitespace[47,48] ident[48,54] colon[54,55] whitespace[55,56] dimension[56,59|56,57|57,59]integer whitespace[59,60] delim[60,61] ident[61,70] semicolon[70,71] whitespace[71,72] ident[72,76] colon[76,77] whitespace[77,78] dimension[78,81|78,79|79,81]integer whitespace[81,82] delim[82,83] ident[83,92] semicolon[92,93] whitespace[93,94] right-curly-bracket[94,95] end=95
```

## parses: tree

```
Stylesheet[0,95]
  rules: QualifiedRule[0,95] block[2,95]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,23] name="top" important name[4,7] value[9,12]
      value: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
    declarations[1]: Declaration[25,46] name="right" important name[25,30] value[32,35]
      value: Dimension[32,35] name="px" value=2 integer name[33,35] value[32,33]
    declarations[2]: Declaration[48,70] name="bottom" important name[48,54] value[56,59]
      value: Dimension[56,59] name="px" value=3 integer name[57,59] value[56,57]
    declarations[3]: Declaration[72,92] name="left" important name[72,76] value[78,81]
      value: Dimension[78,81] name="px" value=4 integer name[79,81] value[78,79]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 1px !important;
  right: 2px !important;
  bottom: 3px !important;
  left: 4px !important;
}

```

## prints {"mode":"minify"}: code

```
a{inset:1px 2px 3px 4px!important}
```

## prints {"mode":"copy"}: code

```
a { top: 1px !important; right: 2px !important; bottom: 3px !important; left: 4px !important; }
```
