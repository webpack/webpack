## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] colon[13,14] whitespace[14,15] function[15,19|15,18] dimension[19,24|19,21|21,24]integer right-parenthesis[24,25] right-parenthesis[25,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,29] name="media" name[1,6] block[27,29]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,26] value="("
      value[0]: Ident[8,13] value="hover"
      value[1]: Colon[13,14] value=":"
      value[2]: Whitespace[14,15] value=" "
      value[3]: Function[15,25] name="sin" name[15,18]
        value: Dimension[19,24] name="deg" value=90 integer name[21,24] value[19,21]
    prelude[2]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (hover: sin(90deg)) {
}

```

## prints {"mode":"copy"}: code

```
@media (hover: sin(90deg)) {}
```
