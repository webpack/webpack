## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,12] colon[12,13] whitespace[13,14] ident[14,18] whitespace[18,19] right-curly-bracket[19,20] whitespace[20,21] delim[21,22] ident[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,33] colon[33,34] whitespace[34,35] ident[35,42] whitespace[42,43] right-curly-bracket[43,44] whitespace[44,45] delim[45,46] ident[46,47] whitespace[47,48] left-curly-bracket[48,49] whitespace[49,50] ident[50,57] colon[57,58] whitespace[58,59] number[59,60]integer semicolon[60,61] whitespace[61,62] ident[62,72] colon[72,73] whitespace[73,74] ident[74,79] whitespace[79,80] dimension[80,82|80,81|81,82]integer comma[82,83] whitespace[83,84] comma[84,85] whitespace[85,86] ident[86,89] whitespace[89,90] dimension[90,92|90,91|91,92]integer whitespace[92,93] right-curly-bracket[93,94] whitespace[94,95] end=95
```

## parses: tree

```
Stylesheet[0,95]
  rules[0]: QualifiedRule[0,20] block[3,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations: Declaration[5,19] name="z-index" name[5,12] value[14,18]
      value: Ident[14,18] value="auto"
  rules[1]: QualifiedRule[21,44] block[24,44]
    prelude[0]: Delim[21,22] value="."
    prelude[1]: Ident[22,23] value="c"
    prelude[2]: Whitespace[23,24] value=" "
    declarations: Declaration[26,43] name="z-index" name[26,33] value[35,42]
      value: Ident[35,42] value="inherit"
  rules[2]: QualifiedRule[45,94] block[48,94]
    prelude[0]: Delim[45,46] value="."
    prelude[1]: Ident[46,47] value="b"
    prelude[2]: Whitespace[47,48] value=" "
    declarations[0]: Declaration[50,60] name="z-index" name[50,57] value[59,60]
      value: Number[59,60] value=9 integer value[59,60]
    declarations[1]: Declaration[62,93] name="transition" name[62,72] value[74,92]
      value[0]: Ident[74,79] value="color"
      value[1]: Whitespace[79,80] value=" "
      value[2]: Dimension[80,82] name="s" value=1 integer name[81,82] value[80,81]
      value[3]: Comma[82,83] value=","
      value[4]: Whitespace[83,84] value=" "
      value[5]: Comma[84,85] value=","
      value[6]: Whitespace[85,86] value=" "
      value[7]: Ident[86,89] value="top"
      value[8]: Whitespace[89,90] value=" "
      value[9]: Dimension[90,92] name="s" value=1 integer name[91,92] value[90,91]
```

## prints {"mode":"beautify"}: code

```
.a {
  z-index: auto;
}
.c {
  z-index: inherit;
}
.b {
  z-index: 9;
  transition: color 1s, , top 1s;
}

```

## prints {"mode":"minify"}: code

```
.a{z-index:auto}.c{z-index:inherit}.b{z-index:9;transition:color 1s,,top 1s}
```

## prints {"mode":"minify","transforms":{"renameKeyframes":true,"rebaseZIndex":true}}: code

```
.a{z-index:auto}.c{z-index:inherit}.b{z-index:9;transition:color 1s,,top 1s}
```

## prints {"mode":"copy"}: code

```
.a { z-index: auto } .c { z-index: inherit } .b { z-index: 9; transition: color 1s, , top 1s }

```
