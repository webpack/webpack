## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,20] colon[20,21] whitespace[21,22] dimension[22,26|22,24|24,26]integer right-parenthesis[26,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="media" name[1,6] block[28,31]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,27] value="("
      value[0]: Ident[8,20] value="my-max-width"
      value[1]: Colon[20,21] value=":"
      value[2]: Whitespace[21,22] value=" "
      value[3]: Dimension[22,26] name="em" value=50 integer name[24,26] value[22,24]
    prelude[2]: Whitespace[27,28] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (my-max-width: 50em) {
}

```

## prints {"mode":"copy"}: code

```
@media (my-max-width: 50em) { }
```
