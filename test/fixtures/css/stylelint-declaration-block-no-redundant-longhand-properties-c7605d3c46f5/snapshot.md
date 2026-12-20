## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] dimension[22,25|22,23|23,25]integer semicolon[25,26] whitespace[26,27] ident[27,46] colon[46,47] whitespace[47,48] dimension[48,51|48,49|49,51]integer semicolon[51,52] whitespace[52,53] ident[53,70] colon[70,71] whitespace[71,72] dimension[72,75|72,73|73,75]integer semicolon[75,76] whitespace[76,77] ident[77,95] colon[95,96] whitespace[96,97] dimension[97,100|97,98|98,100]integer semicolon[100,101] whitespace[101,102] right-curly-bracket[102,103] end=103
```

## parses: tree

```
Stylesheet[0,103]
  rules: QualifiedRule[0,103] block[2,103]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,25] name="border-top-width" name[4,20] value[22,25]
      value: Dimension[22,25] name="px" value=1 integer name[23,25] value[22,23]
    declarations[1]: Declaration[27,51] name="border-bottom-width" name[27,46] value[48,51]
      value: Dimension[48,51] name="px" value=1 integer name[49,51] value[48,49]
    declarations[2]: Declaration[53,75] name="border-left-width" name[53,70] value[72,75]
      value: Dimension[72,75] name="px" value=1 integer name[73,75] value[72,73]
    declarations[3]: Declaration[77,100] name="border-right-width" name[77,95] value[97,100]
      value: Dimension[97,100] name="px" value=1 integer name[98,100] value[97,98]
```

## prints {"mode":"beautify"}: code

```
a {
  border-top-width: 1px;
  border-bottom-width: 1px;
  border-left-width: 1px;
  border-right-width: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{border-width:1px}
```

## prints {"mode":"copy"}: code

```
a { border-top-width: 1px; border-bottom-width: 1px; border-left-width: 1px; border-right-width: 1px; }
```
