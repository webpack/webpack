## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,15] colon[15,16] whitespace[16,17] ident[17,23] right-parenthesis[23,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="media" name[1,6] block[25,27]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,24] value="("
      value[0]: Ident[8,15] value="pointer"
      value[1]: Colon[15,16] value=":"
      value[2]: Whitespace[16,17] value=" "
      value[3]: Ident[17,23] value="coarse"
    prelude[2]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (pointer: coarse) {
}

```

## prints {"mode":"copy"}: code

```
@media (pointer: coarse) {}
```
