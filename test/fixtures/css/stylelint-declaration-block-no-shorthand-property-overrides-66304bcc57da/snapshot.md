## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] dimension[22,25|22,23|23,25]integer semicolon[25,26] whitespace[26,27] ident[27,30] colon[30,31] whitespace[31,32] number[32,33]integer semicolon[33,34] whitespace[34,35] ident[35,41] colon[41,42] whitespace[42,43] dimension[43,46|43,44|44,46]integer semicolon[46,47] whitespace[47,48] ident[48,61] colon[61,62] whitespace[62,63] dimension[63,66|63,64|64,66]integer whitespace[66,67] ident[67,72] whitespace[72,73] ident[73,77] semicolon[77,78] whitespace[78,79] right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules: QualifiedRule[0,80] block[2,80]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,25] name="border-top-width" name[4,20] value[22,25]
      value: Dimension[22,25] name="px" value=1 integer name[23,25] value[22,23]
    declarations[1]: Declaration[27,33] name="top" name[27,30] value[32,33]
      value: Number[32,33] value=0 integer value[32,33]
    declarations[2]: Declaration[35,46] name="bottom" name[35,41] value[43,46]
      value: Dimension[43,46] name="px" value=3 integer name[44,46] value[43,44]
    declarations[3]: Declaration[48,77] name="border-bottom" name[48,61] value[63,77]
      value[0]: Dimension[63,66] name="px" value=2 integer name[64,66] value[63,64]
      value[1]: Whitespace[66,67] value=" "
      value[2]: Ident[67,72] value="solid"
      value[3]: Whitespace[72,73] value=" "
      value[4]: Ident[73,77] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  border-top-width: 1px;
  top: 0;
  bottom: 3px;
  border-bottom: 2px solid blue;
}

```

## prints {"mode":"minify"}: code

```
a{border-top-width:1px;border-bottom:2px solid blue;top:0;bottom:3px}
```

## prints {"mode":"copy"}: code

```
a { border-top-width: 1px; top: 0; bottom: 3px; border-bottom: 2px solid blue; }
```
