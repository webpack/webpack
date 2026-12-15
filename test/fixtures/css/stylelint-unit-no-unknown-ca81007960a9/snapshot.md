## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] whitespace[8,9] ident[9,19] colon[19,20] whitespace[20,22] dimension[22,24|22,23|23,24]integer right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="media" name[1,6] block[26,28]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,25] value="("
      value[0]: Whitespace[8,9] value=" "
      value[1]: Ident[9,19] value="resOLution"
      value[2]: Colon[19,20] value=":"
      value[3]: Whitespace[20,22] value="  "
      value[4]: Dimension[22,24] name="x" value=2 integer name[23,24] value[22,23]
    prelude[2]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (resolution: 2x) {
}

```

## prints {"mode":"copy"}: code

```
@media ( resOLution:  2x) {}
```
