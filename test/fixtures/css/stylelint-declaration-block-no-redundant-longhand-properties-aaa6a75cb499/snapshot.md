## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] dimension[22,27|22,25|25,27]integer comma[27,28] whitespace[28,32] dimension[32,34|32,33|33,34]integer semicolon[34,35] whitespace[35,36] ident[36,55] colon[55,56] whitespace[56,57] dimension[57,62|57,60|60,62]integer comma[62,63] dimension[63,65|63,64|64,65]integer semicolon[65,66] whitespace[66,67] ident[67,93] colon[93,94] whitespace[94,95] ident[95,106] semicolon[106,107] whitespace[107,108] ident[108,127] colon[127,128] whitespace[128,129] ident[129,138] comma[138,139] whitespace[139,140] ident[140,150] semicolon[150,151] whitespace[151,152] right-curly-bracket[152,153] end=153
```

## parses: tree

```
Stylesheet[0,153]
  rules: QualifiedRule[0,153] block[2,153]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,34] name="transition-delay" name[4,20] value[22,34]
      value[0]: Dimension[22,27] name="ms" value=500 integer name[25,27] value[22,25]
      value[1]: Comma[27,28] value=","
      value[2]: Whitespace[28,32] value="    "
      value[3]: Dimension[32,34] name="s" value=1 integer name[33,34] value[32,33]
    declarations[1]: Declaration[36,65] name="transition-duration" name[36,55] value[57,65]
      value[0]: Dimension[57,62] name="ms" value=250 integer name[60,62] value[57,60]
      value[1]: Comma[62,63] value=","
      value[2]: Dimension[63,65] name="s" value=2 integer name[64,65] value[63,64]
    declarations[2]: Declaration[67,106] name="transition-timing-function" name[67,93] value[95,106]
      value: Ident[95,106] value="ease-in-out"
    declarations[3]: Declaration[108,150] name="transition-property" name[108,127] value[129,150]
      value[0]: Ident[129,138] value="transform"
      value[1]: Comma[138,139] value=","
      value[2]: Whitespace[139,140] value=" "
      value[3]: Ident[140,150] value="visibility"
```

## prints {"mode":"beautify"}: code

```
a {
  transition-delay: 500ms, 1s;
  transition-duration: 250ms, 2s;
  transition-timing-function: ease-in-out;
  transition-property: transform, visibility;
}

```

## prints {"mode":"minify"}: code

```
a{transition-delay:.5s,1s;transition-duration:.25s,2s;transition-timing-function:ease-in-out;transition-property:transform,visibility}
```

## prints {"mode":"copy"}: code

```
a { transition-delay: 500ms,    1s; transition-duration: 250ms,2s; transition-timing-function: ease-in-out; transition-property: transform, visibility; }
```
