## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] dimension[21,23|21,22|22,23]integer delim[23,24] ident[24,33] semicolon[33,34] ident[34,44] colon[44,45] ident[45,52] whitespace[52,53] dimension[53,55|53,54|54,55]integer comma[55,56] ident[56,71] whitespace[71,72] dimension[72,74|72,73|73,74]integer right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: QualifiedRule[0,75] block[1,75]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,33] name="transition" important name[2,12] value[13,23]
      value[0]: Ident[13,20] value="opacity"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,23] name="s" value=1 integer name[22,23] value[21,22]
    declarations[1]: Declaration[34,74] name="transition" name[34,44] value[45,74]
      value[0]: Ident[45,52] value="opacity"
      value[1]: Whitespace[52,53] value=" "
      value[2]: Dimension[53,55] name="s" value=1 integer name[54,55] value[53,54]
      value[3]: Comma[55,56] value=","
      value[4]: Ident[56,71] value="-webkit-opacity"
      value[5]: Whitespace[71,72] value=" "
      value[6]: Dimension[72,74] name="s" value=1 integer name[73,74] value[72,73]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: opacity 1s !important;
  transition:
    opacity 1s,
    -webkit-opacity 1s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity 1s!important;transition:opacity 1s,-webkit-opacity 1s}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity 1s!important;transition:opacity 1s,-webkit-opacity 1s}
```
