## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,20] colon[20,21] whitespace[21,22] ident[22,28] right-parenthesis[28,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="media" name[1,6] block[30,32]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,29] value="("
      value[0]: Ident[8,20] value="forced-color"
      value[1]: Colon[20,21] value=":"
      value[2]: Whitespace[21,22] value=" "
      value[3]: Ident[22,28] value="active"
    prelude[2]: Whitespace[29,30] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (forced-color: active) {
}

```

## prints {"mode":"copy"}: code

```
@media (forced-color: active) {}
```
