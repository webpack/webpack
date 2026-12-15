## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,18] colon[18,19] whitespace[19,20] dimension[20,26|20,24|24,26]integer right-parenthesis[26,27] whitespace[27,28] left-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="media" name[1,6] block[28,30]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,27] value="("
      value[0]: Ident[8,18] value="max-height"
      value[1]: Colon[18,19] value=":"
      value[2]: Whitespace[19,20] value=" "
      value[3]: Dimension[20,26] name="px" value=1000 integer name[24,26] value[20,24]
    prelude[2]: Whitespace[27,28] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (max-height: 1000px) {
}

```

## prints {"mode":"copy"}: code

```
@media (max-height: 1000px) {}
```
