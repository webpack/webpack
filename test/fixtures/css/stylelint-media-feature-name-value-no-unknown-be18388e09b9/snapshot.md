## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,12] colon[12,13] whitespace[13,14] ident[14,25] right-parenthesis[25,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,29] name="media" name[1,6] block[27,29]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,26] value="("
      value[0]: Ident[8,12] value="scan"
      value[1]: Colon[12,13] value=":"
      value[2]: Whitespace[13,14] value=" "
      value[3]: Ident[14,25] value="progressive"
    prelude[2]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (scan: progressive) {
}

```

## prints {"mode":"copy"}: code

```
@media (scan: progressive) {}
```
