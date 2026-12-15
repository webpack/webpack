## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] dimension[18,21|18,19|19,21]integer whitespace[21,22] ident[22,27] semicolon[27,28] whitespace[28,29] ident[29,48] colon[48,49] whitespace[49,50] dimension[50,53|50,51|51,53]integer semicolon[53,54] whitespace[54,55] ident[55,61] colon[61,62] whitespace[62,63] dimension[63,66|63,64|64,66]integer whitespace[66,67] ident[67,72] semicolon[72,73] whitespace[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: QualifiedRule[0,75] block[2,75]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,27] name="border-block" name[4,16] value[18,27]
      value[0]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
      value[1]: Whitespace[21,22] value=" "
      value[2]: Ident[22,27] value="solid"
    declarations[1]: Declaration[29,53] name="border-inline-width" name[29,48] value[50,53]
      value: Dimension[50,53] name="px" value=2 integer name[51,53] value[50,51]
    declarations[2]: Declaration[55,72] name="border" name[55,61] value[63,72]
      value[0]: Dimension[63,66] name="px" value=1 integer name[64,66] value[63,64]
      value[1]: Whitespace[66,67] value=" "
      value[2]: Ident[67,72] value="solid"
```

## prints {"mode":"beautify"}: code

```
a {
  border-block: 1px solid;
  border-inline-width: 2px;
  border: 1px solid;
}

```

## prints {"mode":"minify"}: code

```
a{border-block:1px solid;border-inline-width:2px;border:1px solid}
```

## prints {"mode":"copy"}: code

```
a { border-block: 1px solid; border-inline-width: 2px; border: 1px solid; }
```
