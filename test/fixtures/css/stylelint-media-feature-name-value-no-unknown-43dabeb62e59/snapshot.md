## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,15] colon[15,16] whitespace[16,17] ident[17,21] right-parenthesis[21,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="media" name[1,6] block[23,25]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,22] value="("
      value[0]: Ident[8,15] value="pointer"
      value[1]: Colon[15,16] value=":"
      value[2]: Whitespace[16,17] value=" "
      value[3]: Ident[17,21] value="none"
    prelude[2]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (pointer: none) {
}

```

## prints {"mode":"copy"}: code

```
@media (pointer: none) {}
```
