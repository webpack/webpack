## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,18] colon[18,19] whitespace[19,20] dimension[20,22|20,21|21,22]integer right-parenthesis[22,23] whitespace[23,24] ident[24,27] whitespace[27,28] left-parenthesis[28,29] ident[29,38] colon[38,39] whitespace[39,40] dimension[40,44|40,43|43,44]integer right-parenthesis[44,45] whitespace[45,46] left-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: AtRule[0,48] name="media" name[1,6] block[46,48]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,23] value="("
      value[0]: Ident[8,18] value="resolution"
      value[1]: Colon[18,19] value=":"
      value[2]: Whitespace[19,20] value=" "
      value[3]: Dimension[20,22] name="x" value=2 integer name[21,22] value[20,21]
    prelude[2]: Whitespace[23,24] value=" "
    prelude[3]: Ident[24,27] value="and"
    prelude[4]: Whitespace[27,28] value=" "
    prelude[5]: SimpleBlock[28,45] value="("
      value[0]: Ident[29,38] value="min-width"
      value[1]: Colon[38,39] value=":"
      value[2]: Whitespace[39,40] value=" "
      value[3]: Dimension[40,44] name="x" value=200 integer name[43,44] value[40,43]
    prelude[6]: Whitespace[45,46] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (resolution: 2x) and (min-width: 200x) {
}

```

## prints {"mode":"copy"}: code

```
@media (resolution: 2x) and (min-width: 200x) {}
```
