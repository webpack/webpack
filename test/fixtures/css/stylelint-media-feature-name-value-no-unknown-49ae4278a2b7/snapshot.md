## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,23] colon[23,24] whitespace[24,25] ident[25,29] right-parenthesis[29,30] whitespace[30,31] left-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="media" name[1,6] block[31,33]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,30] value="("
      value[0]: Ident[8,23] value="overflow-inline"
      value[1]: Colon[23,24] value=":"
      value[2]: Whitespace[24,25] value=" "
      value[3]: Ident[25,29] value="none"
    prelude[2]: Whitespace[30,31] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (overflow-inline: none) {
}

```

## prints {"mode":"copy"}: code

```
@media (overflow-inline: none) {}
```
