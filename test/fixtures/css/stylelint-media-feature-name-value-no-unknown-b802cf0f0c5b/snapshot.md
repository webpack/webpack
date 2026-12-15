## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,19] colon[19,20] whitespace[20,21] ident[21,27] right-parenthesis[27,28] whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="media" name[1,6] block[29,31]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,28] value="("
      value[0]: Ident[8,19] value="any-pointer"
      value[1]: Colon[19,20] value=":"
      value[2]: Whitespace[20,21] value=" "
      value[3]: Ident[21,27] value="coarse"
    prelude[2]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (any-pointer: coarse) {
}

```

## prints {"mode":"copy"}: code

```
@media (any-pointer: coarse) {}
```
