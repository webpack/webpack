## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,20] colon[20,21] whitespace[21,22] ident[22,32] right-parenthesis[32,33] whitespace[33,34] left-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="media" name[1,6] block[34,36]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,33] value="("
      value[0]: Ident[8,20] value="display-mode"
      value[1]: Colon[20,21] value=":"
      value[2]: Whitespace[21,22] value=" "
      value[3]: Ident[22,32] value="standalone"
    prelude[2]: Whitespace[33,34] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (display-mode: standalone) {
}

```

## prints {"mode":"copy"}: code

```
@media (display-mode: standalone) {}
```
