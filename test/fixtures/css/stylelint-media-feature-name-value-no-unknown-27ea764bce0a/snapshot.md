## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,22] colon[22,23] whitespace[23,24] ident[24,28] right-parenthesis[28,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="media" name[1,6] block[30,32]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,29] value="("
      value[0]: Ident[8,22] value="overflow-block"
      value[1]: Colon[22,23] value=":"
      value[2]: Whitespace[23,24] value=" "
      value[3]: Ident[24,28] value="none"
    prelude[2]: Whitespace[29,30] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (overflow-block: none) {
}

```

## prints {"mode":"copy"}: code

```
@media (overflow-block: none) {}
```
