## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] dimension[21,23|21,22|22,23]integer comma[23,24] ident[24,29] whitespace[29,30] dimension[30,32|30,31|31,32]integer semicolon[32,33] ident[33,43] colon[43,44] ident[44,51] whitespace[51,52] dimension[52,54|52,53|53,54]integer comma[54,55] ident[55,70] whitespace[70,71] dimension[71,73|71,72|72,73]integer right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules: QualifiedRule[0,74] block[1,74]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,32] name="transition" name[2,12] value[13,32]
      value[0]: Ident[13,20] value="opacity"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,23] name="s" value=1 integer name[22,23] value[21,22]
      value[3]: Comma[23,24] value=","
      value[4]: Ident[24,29] value="width"
      value[5]: Whitespace[29,30] value=" "
      value[6]: Dimension[30,32] name="s" value=1 integer name[31,32] value[30,31]
    declarations[1]: Declaration[33,73] name="transition" name[33,43] value[44,73]
      value[0]: Ident[44,51] value="opacity"
      value[1]: Whitespace[51,52] value=" "
      value[2]: Dimension[52,54] name="s" value=1 integer name[53,54] value[52,53]
      value[3]: Comma[54,55] value=","
      value[4]: Ident[55,70] value="-webkit-opacity"
      value[5]: Whitespace[70,71] value=" "
      value[6]: Dimension[71,73] name="s" value=1 integer name[72,73] value[71,72]
```

## prints {"mode":"beautify"}: code

```
a {
  transition:
    opacity 1s,
    width 1s;
  transition:
    opacity 1s,
    -webkit-opacity 1s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity 1s,width 1s;transition:opacity 1s,-webkit-opacity 1s}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity 1s,width 1s;transition:opacity 1s,-webkit-opacity 1s}
```
