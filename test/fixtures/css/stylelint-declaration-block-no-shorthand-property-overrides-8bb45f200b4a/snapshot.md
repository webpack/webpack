## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] dimension[22,25|22,23|23,25]integer semicolon[25,26] whitespace[26,27] ident[27,30] colon[30,31] whitespace[31,32] number[32,33]integer semicolon[33,34] whitespace[34,35] ident[35,41] colon[41,42] whitespace[42,43] dimension[43,46|43,44|44,46]integer semicolon[46,47] whitespace[47,48] ident[48,54] colon[54,55] whitespace[55,56] dimension[56,59|56,57|57,59]integer whitespace[59,60] ident[60,65] whitespace[65,66] ident[66,70] semicolon[70,71] whitespace[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules: QualifiedRule[0,73] block[2,73]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,25] name="border-top-width" name[4,20] value[22,25]
      value: Dimension[22,25] name="px" value=1 integer name[23,25] value[22,23]
    declarations[1]: Declaration[27,33] name="top" name[27,30] value[32,33]
      value: Number[32,33] value=0 integer value[32,33]
    declarations[2]: Declaration[35,46] name="bottom" name[35,41] value[43,46]
      value: Dimension[43,46] name="px" value=3 integer name[44,46] value[43,44]
    declarations[3]: Declaration[48,70] name="border" name[48,54] value[56,70]
      value[0]: Dimension[56,59] name="px" value=2 integer name[57,59] value[56,57]
      value[1]: Whitespace[59,60] value=" "
      value[2]: Ident[60,65] value="solid"
      value[3]: Whitespace[65,66] value=" "
      value[4]: Ident[66,70] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  border-top-width: 1px;
  top: 0;
  bottom: 3px;
  border: 2px solid blue;
}

```

## prints {"mode":"minify"}: code

```
a{border-top-width:1px;border:2px solid blue;top:0;bottom:3px}
```

## prints {"mode":"copy"}: code

```
a { border-top-width: 1px; top: 0; bottom: 3px; border: 2px solid blue; }
```
