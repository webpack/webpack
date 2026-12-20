## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,22|19,20|20,22]integer right-parenthesis[22,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: AtRule[0,26] name="media" name[1,6] block[24,26]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,23] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
    prelude[2]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 1px) {
}

```

## prints {"mode":"copy"}: code

```
@media (min-width: 1px) {}
```
