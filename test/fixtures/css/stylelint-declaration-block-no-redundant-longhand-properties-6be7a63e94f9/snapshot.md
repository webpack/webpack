## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] dimension[22,27|22,25|25,27]integer comma[27,28] whitespace[28,29] dimension[29,31|29,30|30,31]integer semicolon[31,32] whitespace[32,33] ident[33,52] colon[52,53] whitespace[53,54] dimension[54,59|54,57|57,59]integer comma[59,60] dimension[60,62|60,61|61,62]integer semicolon[62,63] whitespace[63,64] ident[64,90] colon[90,91] whitespace[91,92] ident[92,103] semicolon[103,104] whitespace[104,105] ident[105,124] colon[124,125] whitespace[125,126] ident[126,133] semicolon[133,134] whitespace[134,135] right-curly-bracket[135,136] end=136
```

## parses: tree

```
Stylesheet[0,136]
  rules: QualifiedRule[0,136] block[2,136]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,31] name="transition-delay" name[4,20] value[22,31]
      value[0]: Dimension[22,27] name="ms" value=500 integer name[25,27] value[22,25]
      value[1]: Comma[27,28] value=","
      value[2]: Whitespace[28,29] value=" "
      value[3]: Dimension[29,31] name="s" value=1 integer name[30,31] value[29,30]
    declarations[1]: Declaration[33,62] name="transition-duration" name[33,52] value[54,62]
      value[0]: Dimension[54,59] name="ms" value=250 integer name[57,59] value[54,57]
      value[1]: Comma[59,60] value=","
      value[2]: Dimension[60,62] name="s" value=2 integer name[61,62] value[60,61]
    declarations[2]: Declaration[64,103] name="transition-timing-function" name[64,90] value[92,103]
      value: Ident[92,103] value="ease-in-out"
    declarations[3]: Declaration[105,133] name="transition-property" name[105,124] value[126,133]
      value: Ident[126,133] value="inherit"
```

## prints {"mode":"beautify"}: code

```
a {
  transition-delay: 500ms, 1s;
  transition-duration: 250ms, 2s;
  transition-timing-function: ease-in-out;
  transition-property: inherit;
}

```

## prints {"mode":"minify"}: code

```
a{transition-delay:.5s,1s;transition-duration:.25s,2s;transition-timing-function:ease-in-out;transition-property:inherit}
```

## prints {"mode":"copy"}: code

```
a { transition-delay: 500ms, 1s; transition-duration: 250ms,2s; transition-timing-function: ease-in-out; transition-property: inherit; }
```
